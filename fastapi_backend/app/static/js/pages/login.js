import { authStore } from "../api.js";
import { escapeHtml } from "../ui.js";

export default async function loginPage(target, api) {
  target.innerHTML = `<div class="login-wrap">
    <div class="login-layout">
      <section class="login-story" aria-label="Retail IMS platform">
        <div class="login-brand">
          <span class="login-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none"><path d="M5 11.5 16 5l11 6.5v13L16 31 5 24.5v-13Z" stroke="currentColor" stroke-width="1.7"/><path d="m5.5 11.8 10.5 6.3 10.5-6.3M16 18v12M10.5 8.3l11 6.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <span><strong>Retail IMS</strong><small>Inventory &amp; Sales Intelligence</small></span>
        </div>
        <div class="login-story-copy">
          <span class="login-eyebrow"><i></i> RETAIL OPERATIONS, IN FOCUS</span>
          <h1>Every moving part.<br><em>In clear view.</em></h1>
          <p>Bring your products, stores and sales into one connected workspace. Make confident decisions with a clearer view of your operation.</p>
        </div>
        <div class="login-art" aria-hidden="true">
          <div class="login-art-orbit"></div>
          <div class="login-art-grid"></div>
          <svg class="login-art-chart" viewBox="0 0 460 230" fill="none">
            <path d="M28 192H432M28 146H432M28 100H432M28 54H432" stroke="white" stroke-opacity=".12"/>
            <path d="m38 164 57-31 54 15 62-64 57 21 58-53 54 13 42-31" stroke="#90B8FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M38 164c20-11 38-21 57-31 18 5 36 10 54 15 21-21 41-43 62-64 19 7 38 14 57 21 19-18 39-35 58-53 18 4 36 9 54 13 14-10 28-21 42-31v158H38V164Z" fill="url(#chart-fill)"/>
            <circle cx="211" cy="84" r="5" fill="#D9E7FF" stroke="#315FA8" stroke-width="3"/>
            <circle cx="326" cy="52" r="5" fill="#D9E7FF" stroke="#315FA8" stroke-width="3"/>
            <defs><linearGradient id="chart-fill" x1="230" y1="30" x2="230" y2="192" gradientUnits="userSpaceOnUse"><stop stop-color="#83AFFF" stop-opacity=".27"/><stop offset="1" stop-color="#83AFFF" stop-opacity="0"/></linearGradient></defs>
          </svg>
          <div class="login-art-card login-art-card-top"><span class="login-art-icon"><svg viewBox="0 0 20 20" fill="none"><path d="M5 14 14 5M6 5h8v8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>Sales<br><b>Performance</b></span></div>
          <div class="login-art-card login-art-card-bottom"><span class="login-art-icon inventory-icon"><svg viewBox="0 0 20 20" fill="none"><path d="M3.5 4.5h5v5h-5zM11.5 4.5h5v5h-5zM3.5 12.5h5v3h-5zM11.5 12.5h5v3h-5z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg></span><span>Inventory<br><b>At a glance</b></span></div>
          <span class="login-art-dot login-art-dot-one"></span><span class="login-art-dot login-art-dot-two"></span>
        </div>
        <div class="login-story-footer"><span>One workspace for your retail business</span><span class="login-footer-line"></span></div>
      </section>
      <section class="login-main">\n        <a class="login-home-link" href="#home">← Back to welcome page</a>
        <form class="login-card" aria-label="Sign in to Retail IMS">
          <span class="login-form-eyebrow">YOUR WORKSPACE</span>
          <h2>Welcome back</h2>
          <p class="login-intro">Sign in to continue to your retail operations.</p>
          <label class="field">Username<input name="username" autocomplete="username" placeholder="Enter your username" required></label>
          <label class="field">Password<input name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required></label>
          <button class="btn" type="submit">Sign in <span aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>
          <div class="form-error" role="alert"></div>
          <div class="login-demo">
            <div class="login-demo-heading"><span>DEMO ACCESS</span><span>Choose a role</span></div>
            <div class="login-demo-list">
              <div><span class="login-demo-role"><i class="demo-dot demo-admin"></i>Admin</span><code>admin / Admin@123</code></div>
              <div><span class="login-demo-role"><i class="demo-dot demo-manager"></i>Manager</span><code>manager / Manager@123</code></div>
              <div><span class="login-demo-role"><i class="demo-dot demo-cashier"></i>Cashier</span><code>cashier / Cashier@123</code></div>
            </div>
          </div>
          <p class="login-secure"><span aria-hidden="true"></span> Secure sign-in to your workspace</p>
        </form>
      </section>
    </div>
  </div>`;
  const form = target.querySelector("form");
  form.onsubmit = async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const error = form.querySelector(".form-error");
    error.textContent = "";
    try {
      const result = await api.form("/auth/login", data);
      authStore.save(result.access_token, result.user);
      location.hash = "#dashboard";
      location.reload();
    } catch (cause) {
      error.textContent = escapeHtml(cause.message || "Sign-in failed.");
    }
  };
}
