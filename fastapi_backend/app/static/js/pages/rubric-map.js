import { pageHeading } from "../ui.js";

const criteria = [
  {
    name: "Problem definition & business rules",
    marks: 5,
    status: "Documented",
    evidence: "Retail stock-outs and dead stock are addressed through store-level inventory, reorder thresholds, sales and purchasing rules.",
    route: "dashboard",
    label: "Dashboard"
  },
  {
    name: "ER model & relationships",
    marks: 10,
    status: "Documented",
    evidence: "Entities, attributes, primary relationships and cardinalities are described in the database design documentation.",
    route: "database-design",
    label: "Database Design"
  },
  {
    name: "Relational schema, keys & constraints",
    marks: 10,
    status: "Implemented",
    evidence: "PostgreSQL tables use primary/foreign keys, composite inventory identity, uniqueness and data-integrity constraints.",
    route: "database-design",
    label: "Database Design"
  },
  {
    name: "Normalization & dependency concepts",
    marks: 10,
    status: "Documented",
    evidence: "The design notes explain functional dependencies and normalization; the inventory table demonstrates a composite-key relationship.",
    route: "database-design",
    label: "Database Design"
  },
  {
    name: "SQL & relational algebra",
    marks: 15,
    status: "Demonstrated",
    evidence: "The Reports page presents relational-algebra operations alongside SQL queries, results and query plans.",
    route: "reports",
    label: "Reports & SQL"
  },
  {
    name: "CRUD & application integration",
    marks: 10,
    status: "Implemented",
    evidence: "The web application manages products, categories, suppliers, stores, customers, employees, inventory, sales and purchase orders through the API.",
    route: "products",
    label: "Products"
  },
  {
    name: "Transactions & ACID behaviour",
    marks: 10,
    status: "Demonstrated",
    evidence: "The isolated transactions lab demonstrates commit, rollback, savepoints, isolation, locks and constraint errors. Sales also update stock within a transaction.",
    route: "transactions-lab",
    label: "Transactions Lab"
  },
  {
    name: "Authentication & role-based access",
    marks: 10,
    status: "Implemented",
    evidence: "Authenticated access is provided for Admin, Manager and Cashier roles, with role-specific navigation and permissions.",
    route: "dashboard",
    label: "Role-based Dashboard"
  },
  {
    name: "Indexing & query performance",
    marks: 10,
    status: "Demonstrated",
    evidence: "The optimization lab compares query plans and execution times before and after a B-tree index.",
    route: "optimization-lab",
    label: "Optimization Lab"
  },
  {
    name: "Reports, validation & documentation",
    marks: 10,
    status: "Demonstrated",
    evidence: "Business reports, database documentation and automated tests support the project; this map connects the assessment areas to existing evidence.",
    route: "reports",
    label: "Reports"
  }
];

function statusClass(status) {
  if (status === "Implemented") return "rubric-status implemented";
  if (status === "Demonstrated") return "rubric-status demonstrated";
  return "rubric-status documented";
}

export default async function rubricMapPage(target) {
  const total = criteria.reduce((sum, item) => sum + item.marks, 0);
  target.innerHTML = `
    <div class="public-rubric-page"><header class="public-nav"><a class="public-brand" href="#home"><span class="public-brand-mark">R</span><span><strong>Retail IMS</strong><small>Inventory &amp; Sales Intelligence</small></span></a><nav><a class="public-nav-link" href="#home">Welcome</a><a class="public-signin" href="#login">Sign in <span aria-hidden="true">→</span></a></nav></header><main class="public-rubric-content">
    ${pageHeading("DBMS rubric map")}
    <section class="panel rubric-intro">
      <div class="rubric-eyebrow">PROJECT ASSESSMENT GUIDE</div>
      <h3>One project. Clear evidence for each DBMS concept.</h3>
      <p class="muted">This map connects the existing Retail Inventory &amp; Sales Intelligence System to key DBMS assessment areas. Use each evidence link to open the relevant page or documentation.</p>
      <div class="rubric-summary">
        <div><span class="rubric-total">${total}</span><span class="rubric-summary-label">proposed marks</span></div>
        <div><span class="rubric-total">${criteria.length}</span><span class="rubric-summary-label">assessment areas</span></div>
        <div><span class="rubric-total">1</span><span class="rubric-summary-label">integrated project</span></div>
      </div>
      <p class="rubric-note">Weightings are a suggested combined guide, not an official course marking scheme. If your instructor provides an official rubric, its criteria and marks should take priority.</p>
    </section>
    <section class="rubric-grid" aria-label="DBMS assessment criteria">
      ${criteria.map((item, index) => `
        <article class="panel rubric-card">
          <div class="rubric-card-top">
            <span class="rubric-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="${statusClass(item.status)}">${item.status}</span>
          </div>
          <h3>${item.name}</h3>
          <p class="rubric-evidence">${item.evidence}</p>
          <div class="rubric-card-bottom">
            <span class="rubric-marks">${item.marks} <small>marks</small></span>
            <a class="rubric-link" href="#login">Sign in to explore <span aria-hidden="true">→</span></a>
          </div>
        </article>
      `).join("")}
    </section>
    <section class="panel rubric-legend">
      <h3>How to read this map</h3>
      <div class="rubric-legend-items">
        <span><i class="rubric-dot implemented"></i> Implemented in the application/database</span>
        <span><i class="rubric-dot demonstrated"></i> Demonstrated through a working lab or report</span>
        <span><i class="rubric-dot documented"></i> Explained in project documentation</span>
      </div>
      <p class="muted">The status describes where evidence currently exists; it is not a claim that marks have been awarded.</p>
    </section>

    </main><footer class="public-footer"><span>Retail Inventory &amp; Sales Intelligence System</span><span>Database Management Systems Project</span></footer></div>
  `;
}
