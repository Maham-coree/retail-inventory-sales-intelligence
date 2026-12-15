import { pageHeading } from "../ui.js";

const criteria = [
  {
    name: "Business workflows & rules",
    status: "Implemented",
    evidence: "Store-level stock tracking, reorder thresholds, sales and purchasing workflows help retailers manage day-to-day operations.",
    route: "dashboard",
    label: "Dashboard"
  },
  {
    name: "Data model & relationships",
    status: "Documented",
    evidence: "The data model connects products, stores, inventory, suppliers, customers, sales and purchasing records through defined relationships.",
    route: "database-design",
    label: "Database Design"
  },
  {
    name: "Data integrity & constraints",
    status: "Implemented",
    evidence: "Primary keys, foreign keys, uniqueness rules and validation constraints help keep business records consistent.",
    route: "database-design",
    label: "Database Design"
  },
  {
    name: "Structured database design",
    status: "Documented",
    evidence: "The database design documentation explains functional dependencies, normalization and the reasoning behind key relationships.",
    route: "database-design",
    label: "Database Design"
  },
  {
    name: "SQL insights & reporting",
    status: "Demonstrated",
    evidence: "Business reports pair relational operations with SQL queries, returned results and query execution plans.",
    route: "reports",
    label: "Reports & SQL"
  },
  {
    name: "Operational record management",
    status: "Implemented",
    evidence: "The application supports product, category, supplier, store, customer, employee, inventory, sales and purchase-order records.",
    route: "products",
    label: "Products"
  },
  {
    name: "Reliable transaction processing",
    status: "Demonstrated",
    evidence: "Transaction workflows demonstrate commit, rollback, savepoints, isolation and locking. Sales update stock within a transaction.",
    route: "transactions-lab",
    label: "Transactions Lab"
  },
  {
    name: "Secure access & user roles",
    status: "Implemented",
    evidence: "Admin, Manager and Cashier accounts have authenticated access with role-specific permissions and navigation.",
    route: "dashboard",
    label: "Role-based Access"
  },
  {
    name: "Query optimization",
    status: "Demonstrated",
    evidence: "The optimization lab compares query plans and execution performance before and after indexing.",
    route: "optimization-lab",
    label: "Optimization Lab"
  },
  {
    name: "Business visibility & documentation",
    status: "Demonstrated",
    evidence: "Dashboards, reports, technical documentation and validation tests provide visibility into system behaviour and data.",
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
  target.innerHTML = `
    <div class="public-rubric-page"><header class="public-nav"><a class="public-brand" href="#home"><span class="public-brand-mark">R</span><span><strong>Retail IMS</strong><small>Inventory &amp; Sales Intelligence</small></span></a><nav><a class="public-nav-link" href="#home">Welcome</a><a class="public-signin" href="#login">Sign in <span aria-hidden="true">→</span></a></nav></header><main class="public-rubric-content">
    ${pageHeading("Retail IMS capability map")}
    <section class="panel rubric-intro">
      <div class="rubric-eyebrow">PLATFORM OVERVIEW</div>
      <h3>Connected retail operations, supported by a reliable data foundation.</h3>
      <p class="muted">Explore how the platform brings inventory, sales, purchasing, reporting and secure access together in one connected system. Each area links to related product functionality.</p>
      <div class="rubric-summary">
        <div><span class="rubric-total">${criteria.length}</span><span class="rubric-summary-label">capability areas</span></div>
        <div><span class="rubric-total">1</span><span class="rubric-summary-label">connected platform</span></div>
        <div><span class="rubric-total">360°</span><span class="rubric-summary-label">operational visibility</span></div>
      </div>
    </section>
    <section class="rubric-grid" aria-label="Platform capabilities">
      ${criteria.map((item) => `
        <article class="panel rubric-card">
          <div class="rubric-card-top">
            <span class="rubric-card-kicker">PLATFORM CAPABILITY</span>
            <span class="${statusClass(item.status)}">${item.status}</span>
          </div>
          <h3>${item.name}</h3>
          <p class="rubric-evidence">${item.evidence}</p>
          <div class="rubric-card-bottom">
            <span class="rubric-area-label">${item.label}</span>
            <a class="rubric-link" href="#login">Explore platform <span aria-hidden="true">→</span></a>
          </div>
        </article>
      `).join("")}
    </section>
    <section class="panel rubric-legend">
      <h3>Capability status</h3>
      <div class="rubric-legend-items">
        <span><i class="rubric-dot implemented"></i> Available in the application or database</span>
        <span><i class="rubric-dot demonstrated"></i> Available through a report or interactive lab</span>
        <span><i class="rubric-dot documented"></i> Explained in the technical documentation</span>
      </div>
    </section>
    </main><footer class="public-footer"><span>Retail Inventory &amp; Sales Intelligence System</span><span>Connected retail operations</span></footer></div>
  `;
}
