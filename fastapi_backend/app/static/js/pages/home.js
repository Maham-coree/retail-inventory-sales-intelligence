export default async function homePage(target) {
  target.innerHTML = `
    <div class="public-home">
      <header class="public-nav">
        <a class="public-brand" href="#home" aria-label="Retail IMS home"><span class="public-brand-mark" aria-hidden="true">R</span><span><strong>Retail IMS</strong><small>Inventory &amp; Sales Intelligence</small></span></a>
        <nav aria-label="Main navigation"><a class="public-nav-link" href="#rubric-map">DBMS Rubric Map</a><a class="public-signin" href="#login">Sign in <span aria-hidden="true">→</span></a></nav>
      </header>
      <main>
        <section class="public-hero">
          <div class="public-hero-copy">
            <div class="public-kicker"><i></i> RETAIL MANAGEMENT, CONNECTED</div>
            <h1>Run your retail operations.<br><em>Understand every detail.</em></h1>
            <p class="public-lead">A database-driven inventory and sales platform that brings products, stores, stock movements and business insights into one clear workspace.</p>
            <div class="public-actions"><a class="public-primary" href="#login">Sign in to workspace <span aria-hidden="true">→</span></a><a class="public-secondary" href="#rubric-map">Explore DBMS Rubric Map</a></div>
            <div class="public-proof"><span>PostgreSQL database</span><i></i><span>FastAPI backend</span><i></i><span>Role-based access</span></div>
          </div>
          <div class="public-visual" aria-label="Illustration of retail analytics dashboard">
            <div class="public-visual-glow"></div><div class="public-window">
              <div class="public-window-head"><span class="public-window-dots"><i></i><i></i><i></i></span><span>OPERATIONS OVERVIEW</span><b>LIVE VIEW</b></div>
              <div class="public-window-body"><div class="public-mini-label">Sales performance <span>↗</span></div><div class="public-mini-value">Business insights</div>
                <div class="public-bars"><i style="height:35%"></i><i style="height:52%"></i><i style="height:43%"></i><i style="height:68%"></i><i style="height:57%"></i><i style="height:83%"></i><i style="height:72%"></i><i style="height:96%"></i></div>
                <div class="public-mini-stats"><div><small>INVENTORY</small><strong>Store-wise stock</strong></div><div><small>REORDER</small><strong>Smart alerts</strong></div></div>
              </div>
            </div>
            <div class="public-float-card public-float-top"><span class="public-float-icon">↗</span><span><small>SALES</small><strong>Track performance</strong></span></div>
            <div class="public-float-card public-float-bottom"><span class="public-float-icon public-float-icon-gold">▦</span><span><small>INVENTORY</small><strong>Monitor every store</strong></span></div>
          </div>
        </section>
        <section class="public-capabilities">
          <div class="public-section-heading"><span>BUILT AROUND REAL RETAIL WORKFLOWS</span><h2>From daily operations to informed decisions.</h2></div>
          <div class="public-feature-grid">
            <article><span class="public-feature-icon">▤</span><h3>Inventory control</h3><p>Monitor stock by store, follow stock movements and identify items that need replenishment.</p></article>
            <article><span class="public-feature-icon">↗</span><h3>Sales &amp; purchasing</h3><p>Record sales, update inventory through transactions and manage purchase orders.</p></article>
            <article><span class="public-feature-icon">⌁</span><h3>Reports &amp; intelligence</h3><p>Turn relational data into sales summaries, stock valuation and actionable reports.</p></article>
          </div>
        </section>
        <section class="public-rubric-callout"><div><span class="public-kicker">DBMS PROJECT TRANSPARENCY</span><h2>See the database concepts behind the system.</h2><p>Explore how the project connects ER modelling, relational design, normalization, SQL, transactions, security and query optimization to a working retail application.</p></div><a class="public-primary" href="#rubric-map">View Rubric Map <span aria-hidden="true">→</span></a></section>
      </main>
      <footer class="public-footer"><span>Retail Inventory &amp; Sales Intelligence System</span><span>Database Management Systems Project</span></footer>
    </div>`;
}
