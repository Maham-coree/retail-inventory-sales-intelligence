# Retail Assistant

The authenticated Retail Assistant is a deterministic, role-aware knowledge-base
and database assistant. It needs no paid AI service by default. It understands
English and common Roman Urdu shop words, explains the real application workflow,
and reads only approved retail views and records for the signed-in user's role.

## Architecture

- The right-side browser panel is `fastapi_backend/app/static/js/chatbot.js`,
  styled by `static/css/styles.css` and mounted by the existing SPA shell.
- The panel uses the existing `api` wrapper, so bearer authentication,
  same-origin/proxy paths, 401 handling, and API error handling are shared.
- `app/routers/chatbot.py` authenticates and validates HTTP requests;
  `app/services/chatbot_service.py` classifies intents, checks roles and builds
  responses; `app/repositories/chatbot.py` contains bound-parameter queries.
- `app/chatbot/nlp.py` normalizes text, scores intents, matches product/store
  names, and redacts common credential-shaped text. The guide library is
  `app/chatbot/knowledge_base.json`.
- `retail.chat_messages`, created by Alembic revision `0006_chatbot`, stores
  user-owned message history and optional feedback. It does not store tokens,
  password hashes, user lists, or database credentials.

The entity catalog is cached in memory for about 60 seconds. User text is never
used to construct SQL. Result payloads are capped at 10 rows. History and
feedback operations always filter by the authenticated `user_id`; attempting to
rate another user's message returns 404.

## Endpoints

All endpoints require the existing bearer login.

| Method and path | Purpose |
|---|---|
| `POST /chatbot/message` | Answer a question; accepts `{ "message": "...", "context": {} }`. |
| `GET /chatbot/suggestions` | Return role-appropriate starter questions. |
| `POST /chatbot/feedback` | Rate one of the current user's messages with `{ "message_id": 1, "helpful": true }`. |
| `GET /chatbot/history?limit=20` | Return only the current user's recent messages. |
| `GET /chatbot/stats` | Admin-only message, intent, unanswered-share, and helpful-rate counts. |

Messages are trimmed, limited by `CHATBOT_MAX_MESSAGE_LENGTH` (1–500; default
500), and context is validated with bounded entity fields. `data` is a table or
list, and contains at most 10 rows.

## Intents and roles

| Intent | Available to | Data or behavior |
|---|---|---|
| Greeting, help, capabilities | All roles | Explains supported topics and suggests a next question. |
| Product availability | All roles | Matches product names/SKUs and reports per-store quantity and stock status. |
| Product price | All roles | Returns price, category, and barcode when present. |
| Out-of-stock, low-stock, reorder list | All roles | Uses `retail.v_reorder_list`; cashier results omit supplier, suggested quantity, and cost. |
| Sales summary | Admin, manager | Uses existing daily/monthly/product views and approved store revenue totals. |
| Supplier information | Admin, manager | Returns the product's supplier and lead time. |
| Purchase-order status | Admin, manager | Lists open Draft and Ordered purchase orders. |
| How-to guides and troubleshooting | Role-filtered | Uses real sidebar labels and controls from the existing SPA. |
| Role permissions | All roles | Explains capabilities for the authenticated role. |
| Fallback | All roles | States that the question was not understood, offers suggestions, and directs out-of-scope requests to an admin. |

Role-denied requests receive a polite response and suggestions allowed for that
role. Context can carry the last intent, product, store, or a short candidate
list to resolve follow-up questions.

## Adding a guide

Add one object to `app/chatbot/knowledge_base.json` with the fields `id`,
`title`, `keywords`, `roles`, `answer`, and `follow_ups`. Use only the actual
page and button labels in `app/static/js/main.js` and the page modules. Keep
answers short, use simple English, and test that the guide is filtered for the
intended roles. The message classifier and database query behavior live in
`app/chatbot/nlp.py` and `app/services/chatbot_service.py`, respectively.

## Optional LLM fallback

The LLM fallback is off by default. To enable an OpenAI-compatible chat
completion service, configure all of:

```text
CHATBOT_LLM_ENABLED=true
CHATBOT_LLM_BASE_URL=https://your-approved-service/v1
CHATBOT_LLM_API_KEY=
CHATBOT_LLM_MODEL=your-model
```

`CHATBOT_LLM_API_KEY` may be left blank for a trusted local service. The fallback
is used only when no intent matches and a role-visible guide is available. The
request contains only the redacted user question and that guide's answer; it
never includes database rows, conversation history, account records, passwords,
or other app secrets. Network, response, and parsing errors are logged without message or
credential contents and fall back to local suggestions. Review the external
provider's privacy policy before enabling it.

## Configuration and security

- `CHATBOT_ENABLED=true` turns the endpoints on; setting it to false returns
  503 after authentication.
- `CHATBOT_MAX_MESSAGE_LENGTH=500` bounds message length (maximum supported: 500).
- `CHATBOT_LLM_ENABLED=false` keeps all answers local unless explicitly enabled.
- `.env` values are private and ignored by Git; only empty/default chatbot
  settings are listed in `.env.example`.
- SQL values use bound parameters. Role checks are enforced on the server, not
  trusted from browser state. The browser renders server text with `textContent`
  and builds result tables with DOM APIs.

The migration is additive and follows `0005_add_barcode`. Deployments should run
`python -m alembic upgrade head` before starting Uvicorn; the Render command is
documented in `DEPLOYMENT.md`.

## Testing

From the repository root, activate the project virtual environment and run:

```powershell
.\.venv\Scripts\Activate.ps1
python -m pytest -q
```

Unit tests do not require PostgreSQL. Integration tests exercise authenticated
access, role filtering, product availability, history ownership, and feedback
ownership; they skip when PostgreSQL cannot be reached.
