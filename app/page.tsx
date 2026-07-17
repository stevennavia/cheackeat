"use client";

import { useState } from "react";

const modules = [
  { icon: "↗", title: "Ventas y atención", text: "Pedidos, comandas y pagos sincronizados en todos tus canales." },
  { icon: "◫", title: "Cocina y producción", text: "Pantalla KDS, tiempos por estación y recetas siempre bajo control." },
  { icon: "▦", title: "Inventario y costos", text: "Stock en tiempo real, mermas, compras y costo exacto de cada plato." },
  { icon: "♡", title: "Clientes y marketing", text: "Conoce a tus clientes y crea campañas que los hagan volver." },
  { icon: "⌗", title: "Mesas y QR", text: "Tus clientes escanean, piden, dividen la cuenta y pagan desde la mesa." },
  { icon: "◇", title: "Delivery e integraciones", text: "Centraliza pedidos propios y externos en una sola operación." },
  { icon: "✓", title: "Facturación Chile", text: "Boletas y facturas electrónicas integradas con el flujo del SII." },
  { icon: "⌁", title: "Reportes y administración", text: "Decisiones claras con ventas, márgenes y operación en una sola vista." },
];

const orders = [
  { id: "#1842", source: "Mesa 08", items: "2 hamburguesas · 2 bebidas", total: "$32.480", status: "En cocina", tone: "amber" },
  { id: "#1841", source: "Delivery", items: "1 salmón · 1 ensalada", total: "$24.990", status: "Listo", tone: "green" },
  { id: "#1840", source: "Mesa 03", items: "3 pizzas · 1 cerveza", total: "$41.600", status: "Pagado", tone: "dark" },
  { id: "#1839", source: "Retiro", items: "2 bowls mediterráneos", total: "$19.980", status: "Preparando", tone: "amber" },
];

function Mark({ light = false }: { light?: boolean }) {
  return (
    <span className={`mark ${light ? "mark-light" : ""}`} aria-label="Checkeat">
      <span className="mark-symbol">C</span>
      <span>Checkeat</span>
    </span>
  );
}

function Landing({ openApp }: { openApp: () => void }) {
  return (
    <main className="landing">
      <nav className="site-nav">
        <Mark />
        <div className="nav-links" aria-label="Navegación principal">
          <a href="#solucion">Solución</a>
          <a href="#qr">Experiencia QR</a>
          <a href="#modulos">Módulos</a>
        </div>
        <button className="button button-dark button-small" onClick={openApp}>Ver plataforma <span>↗</span></button>
      </nav>

      <section className="hero" id="solucion">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> Hecho para restaurantes que quieren crecer</div>
          <h1>Tu restaurante,<br /><em>en perfecto orden.</em></h1>
          <p>Checkeat conecta ventas, cocina, inventario y clientes en una plataforma simple. Menos caos operativo. Más tiempo para crear experiencias memorables.</p>
          <div className="hero-actions">
            <button className="button button-coral" onClick={openApp}>Explorar Checkeat <span>→</span></button>
            <a className="text-link" href="#qr"><span className="play">▶</span> Ver cómo funciona</a>
          </div>
          <div className="hero-proof">
            <span className="avatar-stack"><i>MC</i><i>FB</i><i>PL</i></span>
            <span><strong>+250 restaurantes</strong><br />operan mejor con Checkeat</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Vista previa del software Checkeat">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="dashboard-preview">
            <div className="preview-sidebar">
              <Mark light />
              {["⌂", "↗", "▦", "◫", "♡", "⌁"].map((item, i) => <span key={item} className={i === 0 ? "active" : ""}>{item}</span>)}
            </div>
            <div className="preview-main">
              <div className="preview-head"><div><small>Viernes, 17 de julio</small><h3>Buenas tardes, Martina</h3></div><span className="preview-user">MG</span></div>
              <div className="preview-kpis">
                <div><span>Ventas de hoy</span><strong>$1.284.600</strong><small>↑ 12,4%</small></div>
                <div><span>Pedidos</span><strong>184</strong><small>↑ 8,2%</small></div>
                <div><span>Ticket promedio</span><strong>$18.420</strong><small>↑ 4,1%</small></div>
              </div>
              <div className="preview-grid">
                <div className="mini-chart">
                  <div className="mini-title"><strong>Ventas por hora</strong><span>Hoy</span></div>
                  <div className="bars">{[28,42,34,58,49,75,65,88,76,94].map((h,i)=><i key={i} style={{height:`${h}%`}} />)}</div>
                </div>
                <div className="mini-orders">
                  <div className="mini-title"><strong>En curso</strong><b>12</b></div>
                  <p><i className="order-dot amber" /> Mesa 08 <span>8 min</span></p>
                  <p><i className="order-dot green" /> Delivery <span>Listo</span></p>
                  <p><i className="order-dot amber" /> Mesa 03 <span>4 min</span></p>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-card floating-order"><span className="float-icon">✓</span><div><strong>Pedido pagado</strong><small>Mesa 12 · $28.450</small></div></div>
          <div className="floating-card floating-stock"><span>Stock crítico</span><strong>Palta Hass</strong><small>Quedan 2,4 kg</small></div>
        </div>
      </section>

      <section className="logo-strip" aria-label="Tipos de restaurantes">
        <span>RESTAURANTES</span><span>CAFETERÍAS</span><span>DARK KITCHENS</span><span>BARES</span><span>FOOD TRUCKS</span>
      </section>

      <section className="modules-section" id="modulos">
        <div className="section-heading">
          <div><span className="kicker">TODO CONECTADO</span><h2>Una plataforma.<br /><em>Todo tu restaurante.</em></h2></div>
          <p>Desde la primera venta del día hasta el cierre de caja. Checkeat mantiene cada área hablando el mismo idioma.</p>
        </div>
        <div className="module-grid">
          {modules.map((module, i) => (
            <article className={`module-card ${i === 4 ? "featured" : ""}`} key={module.title}>
              <span className="module-icon">{module.icon}</span>
              <span className="module-index">0{i + 1}</span>
              <h3>{module.title}</h3>
              <p>{module.text}</p>
              <span className="module-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="qr-section" id="qr">
        <div className="qr-phone-wrap">
          <div className="phone">
            <div className="phone-top"><span>9:41</span><i /></div>
            <div className="restaurant-photo"><span>La Mesa · Providencia</span></div>
            <div className="phone-content">
              <small>MESA 08</small><h3>¿Qué se te antoja?</h3>
              <div className="phone-tabs"><b>Favoritos</b><span>Fondos</span><span>Para compartir</span></div>
              <div className="food-item"><div className="food-pic food-one" /><p><strong>Risotto de setas</strong><small>Parmesano, portobello, aceite de trufa</small><b>$12.990</b></p><button>+</button></div>
              <div className="food-item"><div className="food-pic food-two" /><p><strong>Salmón a la brasa</strong><small>Puré rústico y vegetales</small><b>$15.490</b></p><button>+</button></div>
              <button className="cart-button">Ver pedido · 2 productos <strong>$28.480</strong></button>
            </div>
          </div>
          <span className="scan-pill">⌗ Escanea el QR de tu mesa</span>
        </div>
        <div className="qr-copy">
          <span className="kicker kicker-light">CHECKEAT QR</span>
          <h2>Una mesa más ágil.<br /><em>Una experiencia mejor.</em></h2>
          <p>Sin descargar nada. Tus clientes escanean, exploran el menú, piden a su ritmo y pagan como quieran.</p>
          <ol className="steps">
            <li><span>01</span><div><strong>Escanea</strong><small>El QR identifica automáticamente la mesa.</small></div></li>
            <li><span>02</span><div><strong>Pide</strong><small>El pedido llega directo a cocina y caja.</small></div></li>
            <li><span>03</span><div><strong>Paga</strong><small>Cuenta completa o dividida, sin esperar.</small></div></li>
          </ol>
        </div>
      </section>

      <section className="closing-cta">
        <span className="kicker">EL PRÓXIMO TURNO EMPIEZA HOY</span>
        <h2>Haz que tu restaurante<br /><em>funcione como debería.</em></h2>
        <p>Descubre cómo Checkeat puede ordenar tu operación y ayudarte a crecer.</p>
        <button className="button button-coral" onClick={openApp}>Ver la plataforma <span>→</span></button>
      </section>

      <footer><Mark /><span>Software gastronómico hecho en Chile.</span><span>© 2026 Checkeat</span></footer>
    </main>
  );
}

function Product({ closeApp }: { closeApp: () => void }) {
  const [section, setSection] = useState("Resumen");
  const nav = ["Resumen", "Ventas", "Cocina", "Mesas y QR", "Inventario", "Clientes", "Delivery", "Facturación", "Reportes"];
  return (
    <main className="product-shell">
      <aside className="app-sidebar">
        <Mark light />
        <div className="restaurant-switcher"><span className="restaurant-logo">LM</span><div><strong>La Mesa</strong><small>Providencia</small></div><b>⌄</b></div>
        <nav aria-label="Módulos de Checkeat">
          {nav.map((item, i) => <button key={item} onClick={()=>setSection(item)} className={section === item ? "active" : ""}><span>{["⌂","↗","◫","⌗","▦","♡","◇","✓","⌁"][i]}</span>{item}{item === "Cocina" && <b className="nav-badge">7</b>}</button>)}
        </nav>
        <div className="sidebar-bottom"><button><span>⚙</span> Configuración</button><button onClick={closeApp}><span>←</span> Volver al sitio</button></div>
      </aside>
      <section className="app-content">
        <header className="app-topbar">
          <div><span className="mobile-mark"><Mark /></span><small>OPERACIÓN EN VIVO</small><h1>{section}</h1></div>
          <div className="top-actions"><button className="icon-button" aria-label="Buscar">⌕</button><button className="icon-button notification" aria-label="Notificaciones">♢</button><span className="user-chip"><i>MG</i><span><strong>Martina González</strong><small>Administradora</small></span></span></div>
        </header>

        <div className="app-toolbar"><div><span className="live-pill"><i /> Local abierto</span><span className="muted-date">Viernes, 17 de julio · 18:42</span></div><button className="button button-dark button-small">+ Nueva venta</button></div>

        <div className="app-kpis">
          <article><div className="kpi-label"><span>Ventas de hoy</span><i>↗</i></div><strong>$1.284.600</strong><small className="positive">↑ 12,4% <span>vs. viernes anterior</span></small></article>
          <article><div className="kpi-label"><span>Pedidos</span><i>◫</i></div><strong>184</strong><small className="positive">↑ 8,2% <span>vs. viernes anterior</span></small></article>
          <article><div className="kpi-label"><span>Ticket promedio</span><i>⌁</i></div><strong>$18.420</strong><small className="positive">↑ 4,1% <span>vs. viernes anterior</span></small></article>
          <article><div className="kpi-label"><span>Ocupación</span><i>⌗</i></div><strong>78%</strong><small><span>18 de 23 mesas</span></small></article>
        </div>

        <div className="app-main-grid">
          <article className="panel sales-panel">
            <div className="panel-head"><div><h2>Ventas por hora</h2><p>Comparación del desempeño de hoy</p></div><select aria-label="Rango de ventas"><option>Hoy</option><option>Esta semana</option></select></div>
            <div className="chart-wrap"><div className="y-labels"><span>$240k</span><span>$180k</span><span>$120k</span><span>$60k</span><span>$0</span></div><div className="line-chart"><div className="chart-area"/><svg aria-hidden="true" viewBox="0 0 700 210" preserveAspectRatio="none"><path d="M0 175 C55 168 70 145 120 150 S190 125 235 132 S290 96 340 106 S410 60 460 72 S530 85 570 44 S645 58 700 20" /></svg><div className="x-labels"><span>12h</span><span>13h</span><span>14h</span><span>15h</span><span>16h</span><span>17h</span><span>18h</span></div></div></div>
          </article>
          <article className="panel service-panel">
            <div className="panel-head"><div><h2>Estado del servicio</h2><p>Pedidos activos en este momento</p></div><button>Ver cocina →</button></div>
            <div className="service-ring"><div className="ring"><strong>24</strong><small>activos</small></div><div className="ring-legend"><p><i className="legend-dot coral"/><span>Por preparar</span><strong>7</strong></p><p><i className="legend-dot amber"/><span>En preparación</span><strong>12</strong></p><p><i className="legend-dot green"/><span>Listos</span><strong>5</strong></p></div></div>
            <div className="time-row"><span>Tiempo medio en cocina</span><strong>14 min <small>↓ 2 min</small></strong></div>
          </article>
        </div>

        <article className="panel orders-panel">
          <div className="panel-head"><div><h2>Últimos pedidos</h2><p>Actividad reciente de todos tus canales</p></div><button>Ver todos →</button></div>
          <div className="table" role="table" aria-label="Últimos pedidos">
            <div className="table-row table-header" role="row"><span>Pedido</span><span>Origen</span><span>Detalle</span><span>Total</span><span>Estado</span><span /></div>
            {orders.map(order => <div className="table-row" role="row" key={order.id}><strong>{order.id}</strong><span>{order.source}</span><span>{order.items}</span><strong>{order.total}</strong><span><i className={`status ${order.tone}`}>{order.status}</i></span><button aria-label={`Ver pedido ${order.id}`}>•••</button></div>)}
          </div>
        </article>
      </section>
    </main>
  );
}

export default function Home() {
  const [view, setView] = useState<"landing" | "product">("landing");
  return view === "landing" ? <Landing openApp={() => { setView("product"); window.scrollTo(0,0); }} /> : <Product closeApp={() => { setView("landing"); window.scrollTo(0,0); }} />;
}
