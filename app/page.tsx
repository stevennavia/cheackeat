"use client";

import { useEffect, useState } from "react";

const modules = [
  { icon: "↗", title: "Ventas y atención", text: "Pedidos, comandas y pagos sincronizados en todos tus canales.", art: "waiter", alt: "Mesero mostrando el menú QR" },
  { icon: "◫", title: "Cocina y producción", text: "Pantalla KDS, tiempos por estación y recetas siempre bajo control.", art: "chef", alt: "Chef revisando una orden" },
  { icon: "▦", title: "Inventario y costos", text: "Stock en tiempo real, mermas, compras y costo exacto de cada plato.", art: "manager", alt: "Administrador revisando analítica" },
  { icon: "♡", title: "Clientes y marketing", text: "Conoce a tus clientes y crea campañas que los hagan volver.", art: "barista", alt: "Barista preparando una experiencia para clientes" },
  { icon: "⌗", title: "Mesas y QR", text: "Tus clientes escanean, piden, dividen la cuenta y pagan desde la mesa.", art: "diner", alt: "Comensal pagando desde su teléfono" },
  { icon: "◇", title: "Delivery e integraciones", text: "Centraliza pedidos propios y externos en una sola operación.", art: "runner", alt: "Repartidor llevando un pedido" },
  { icon: "✓", title: "Facturación Chile", text: "Boletas y facturas electrónicas integradas con el flujo del SII.", art: "checky", alt: "Checky, asistente de pagos QR" },
  { icon: "⌁", title: "Reportes y administración", text: "Decisiones claras con ventas, márgenes y operación en una sola vista.", art: "admin", alt: "Administradora revisando el dashboard" },
];

const orders = [
  { id: "#1842", source: "Mesa 08", items: "2 hamburguesas · 2 bebidas", total: "$32.480", status: "En cocina", tone: "amber" },
  { id: "#1841", source: "Delivery", items: "1 salmón · 1 ensalada", total: "$24.990", status: "Listo", tone: "green" },
  { id: "#1840", source: "Mesa 03", items: "3 pizzas · 1 cerveza", total: "$41.600", status: "Pagado", tone: "dark" },
  { id: "#1839", source: "Retiro", items: "2 bowls mediterráneos", total: "$19.980", status: "Preparando", tone: "amber" },
];

const heroActivityFeed = [
  { id: "sale", icon: "$", title: "Mesa 14", text: "cerró una venta por $86.400", time: "Hace 1 min" },
  { id: "shift", icon: "✓", title: "Turno cena", text: "llegó a 73% de ocupación", time: "Hace 4 min" },
  { id: "cost", icon: "↘", title: "Costo de cocina", text: "bajó 2,1 pts esta semana", time: "Actualizado hoy" },
  { id: "team", icon: "8", title: "8 personas", text: "activas en el equipo", time: "Turno actual" },
  { id: "qr", icon: "⌗", title: "Mesa 06", text: "recibió un pedido por QR", time: "Hace 30 seg" },
  { id: "delivery", icon: "↗", title: "Delivery #1841", text: "está listo para despacho", time: "Hace 2 min" },
];

const controlTables = [
  { table: "T1", status: "Pagando", tone: "pay", detail: "4 cubiertos · $86.400" },
  { table: "T2", status: "Libre", tone: "free", detail: "Disponible ahora" },
  { table: "T3", status: "Por pedir", tone: "waiting", detail: "2 cubiertos · QR activo" },
  { table: "T4", status: "Ocupada", tone: "busy", detail: "6 cubiertos · 18 min" },
  { table: "T5", status: "Ocupada", tone: "busy", detail: "2 cubiertos · 32 min" },
  { table: "T6", status: "Libre", tone: "free", detail: "Disponible ahora" },
  { table: "T7", status: "Cuenta", tone: "pay", detail: "3 cubiertos · $52.900" },
  { table: "T8", status: "Libre", tone: "free", detail: "Disponible ahora" },
  { table: "T9", status: "Ocupada", tone: "busy", detail: "4 cubiertos · 41 min" },
  { table: "T10", status: "Libre", tone: "free", detail: "Disponible ahora" },
] as const;

type ControlFilter = "all" | "active" | "free";

function useCountUp(target: number, duration = 5000, startDelay = 300) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const finalFrame = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(finalFrame);
    }

    let frame: number | undefined;
    const startTimer = window.setTimeout(() => {
      const startedAt = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(target * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, startDelay);

    return () => {
      window.clearTimeout(startTimer);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [duration, startDelay, target]);

  return value;
}

function formatSales(value: number) {
  if (value < 1_000_000) return `$${Math.round(value).toLocaleString("es-CL")}`;
  return `$${(value / 1_000_000).toFixed(2).replace(".", ",")}M`;
}

function Mark({ light = false }: { light?: boolean }) {
  return (
    <span className={`mark ${light ? "mark-light" : ""}`} aria-label="Checkeat">
      <img className="mark-logo" src="/brand/iconocheck.png" alt="" />
      <span className="brand-wordmark"><span className="brand-check">Check</span><span className="brand-eat">eat</span></span>
    </span>
  );
}

function Landing({ openApp }: { openApp: () => void }) {
  const salesToday = useCountUp(4_280_000, 9000);
  const covers = useCountUp(184, 8000);
  const [activityOffset, setActivityOffset] = useState(0);
  const [activeBar, setActiveBar] = useState(0);
  const [controlFilter, setControlFilter] = useState<ControlFilter>("all");
  const [selectedControlTable, setSelectedControlTable] = useState("T1");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const activityTimer = window.setInterval(() => {
      setActivityOffset((current) => (current + 1) % heroActivityFeed.length);
    }, 3200);
    const barTimer = window.setInterval(() => {
      setActiveBar((current) => (current + 1) % 11);
    }, 1200);
    return () => {
      window.clearInterval(activityTimer);
      window.clearInterval(barTimer);
    };
  }, []);

  const visibleActivities = Array.from({ length: 4 }, (_, index) => {
    return heroActivityFeed[(activityOffset + index) % heroActivityFeed.length];
  });
  const visibleControlTables = controlTables.filter((item) => {
    if (controlFilter === "free") return item.tone === "free";
    if (controlFilter === "active") return item.tone !== "free";
    return true;
  });
  const selectedTable = controlTables.find((item) => item.table === selectedControlTable) ?? controlTables[0];

  return (
    <main className="landing">
      <section id="checkeat-hero-a">
        <div className="ambient-ring" aria-hidden="true" />
        <header className="reference-header" aria-label="Navegación principal">
          <a className="reference-brand" href="#checkeat-hero-a" aria-label="Checkeat, inicio">
            <img className="reference-logo-image" src="/brand/iconocheck.png" alt="" />
            <span className="brand-wordmark"><span className="brand-check">Check</span><span className="brand-eat">eat</span></span>
          </a>
          <nav className="reference-nav" aria-label="Secciones">
            <a href="#modulos">Producto</a>
            <a href="#qr">Soluciones</a>
            <a href="#control">Recursos</a>
            <a href="#precios">Precios</a>
          </nav>
          <div className="reference-header-actions">
            <button className="reference-login" onClick={openApp}>Iniciar sesión</button>
            <button className="reference-btn reference-btn-primary" onClick={openApp}>Solicita una demo <span>↗</span></button>
          </div>
        </header>

        <div className="reference-hero" id="solucion">
          <section className="reference-copy" aria-labelledby="reference-hero-title">
            <p className="reference-eyebrow">GESTIÓN GASTRONÓMICA EN TIEMPO REAL</p>
            <h1 id="reference-hero-title">Todo tu restaurante,<br /><em>en un solo lugar.</em></h1>
            <p className="reference-support">Controla tus ventas, inventario, costos y equipo conectados para que gestiones toda tu operación con claridad y en tiempo real.</p>
            <div className="reference-actions">
              <button className="reference-btn reference-btn-primary" onClick={openApp}>Solicita una demo <span>↗</span></button>
              <a className="reference-btn reference-btn-secondary" href="#control">Ver cómo funciona <span>→</span></a>
            </div>
            <p className="reference-trust">Configuración guiada · Soporte humano · Datos en tiempo real</p>
          </section>

          <section className="reference-product" aria-label="Vista de operaciones en vivo del restaurante">
            <div className="mint-disc" aria-hidden="true" />
            <div className="leaf-shape" aria-hidden="true" />
            <div className="reference-dashboard">
              <div className="reference-dashboard-bar">
                <div className="dash-location"><span className="location-icon"><img src="/brand/iconocheck.png" alt="" /></span><span className="brand-wordmark dash-location-wordmark"><span className="brand-check">Check</span><span className="brand-eat">eat</span></span></div>
                <span className="dash-status">Operación saludable</span>
              </div>
              <div className="reference-dashboard-body">
                <div className="reference-dashboard-left">
                  <article className="reference-card reference-metric accent">
                    <p className="metric-label">Ventas hoy</p><p className="metric-value">{formatSales(salesToday)}</p><p className="metric-foot">↑ 12,4% vs. jueves pasado</p>
                  </article>
                  <article className="reference-card reference-metric">
                    <p className="metric-label">Cubiertos</p><p className="metric-value">{covers}</p><p className="metric-foot">73% de ocupación</p>
                  </article>
                  <article className="reference-card reference-sales">
                    <div className="sales-head"><div><p className="sales-title">Ritmo de ventas</p><p className="sales-total">$4.280.540</p></div><span className="sales-delta">▲ 8,2%</span></div>
                    <div className="reference-chart">{[20,29,38,53,48,71,64,82,94,76,60].map((height, index)=><span key={index} className={`reference-bar ${index === activeBar ? "hot" : ""}`} style={{height:`${height}%`}} />)}</div>
                    <div className="chart-axis"><span>12:00</span><span>15:00</span><span>18:00</span><span>21:00</span></div>
                  </article>
                </div>
                <aside className="reference-card activity-card">
                  <div className="activity-head"><h2>Ahora en el local</h2><span className="activity-live">En vivo</span></div>
                  <ol className="activity-list" aria-live="polite">
                    {visibleActivities.map((activity, index) => <li className="activity-list-item" key={`${activity.id}-${activityOffset}-${index}`}><span className="activity-icon">{activity.icon}</span><div><p><strong>{activity.title}</strong> {activity.text}</p><small>{activity.time}</small></div></li>)}
                  </ol>
                </aside>
              </div>
            </div>
            <div className="reference-floating-order"><span className="order-check">✓</span><p>Nueva orden ingresada <strong>#1084</strong><small>Cocina · hace unos segundos</small></p></div>
            <div className="hero-chef-card" aria-hidden="true">
              <span className="hero-chef-silhouette" />
              <img src="/brand/hero-chef.png" alt="" />
            </div>
          </section>
        </div>
      </section>

      <section className="logo-strip" aria-label="Tipos de restaurantes">
        <div className="logo-strip-track" aria-hidden="true">
          <div className="logo-strip-group">
            <span>RESTAURANTES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>CAFETERÍAS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>DARK KITCHENS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>BARES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>FOOD TRUCKS</span><i className="logo-strip-dot" aria-hidden="true">•</i>
          </div>
          <div className="logo-strip-group">
            <span>RESTAURANTES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>CAFETERÍAS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>DARK KITCHENS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>BARES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>FOOD TRUCKS</span><i className="logo-strip-dot" aria-hidden="true">•</i>
          </div>
          <div className="logo-strip-group">
            <span>RESTAURANTES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>CAFETERÍAS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>DARK KITCHENS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>BARES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>FOOD TRUCKS</span><i className="logo-strip-dot" aria-hidden="true">•</i>
          </div>
          <div className="logo-strip-group">
            <span>RESTAURANTES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>CAFETERÍAS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>DARK KITCHENS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>BARES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>FOOD TRUCKS</span><i className="logo-strip-dot" aria-hidden="true">•</i>
          </div>
          <div className="logo-strip-group">
            <span>RESTAURANTES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>CAFETERÍAS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>DARK KITCHENS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>BARES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>FOOD TRUCKS</span><i className="logo-strip-dot" aria-hidden="true">•</i>
          </div>
          <div className="logo-strip-group">
            <span>RESTAURANTES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>CAFETERÍAS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>DARK KITCHENS</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>BARES</span><i className="logo-strip-dot" aria-hidden="true">•</i><span>FOOD TRUCKS</span><i className="logo-strip-dot" aria-hidden="true">•</i>
          </div>
        </div>
      </section>

      <section className="modules-section" id="modulos">
        <div className="section-heading">
          <div className="section-heading-copy">
            <span className="kicker">Gestión Integrada</span>
            <h2>Una plataforma.<br /><em>Todo conectado.</em></h2>
            <p>Desde la primera venta del día hasta el cierre de caja. Checkeat mantiene cada área hablando el mismo idioma.</p>
          </div>
        </div>
        <div className="module-grid">
            {modules.map((module, i) => (
              <article className={`module-card ${i === 4 ? "featured" : ""}`} key={module.title}>
              <div className="module-art" aria-hidden="true"><img src={`/brand/characters/${module.art}.png`} alt={module.alt} /></div>
              <span className="module-icon">{module.icon}</span>
              <span className="module-index">0{i + 1}</span>
              <h3>{module.title}</h3>
              <p>{module.text}</p>
              <span className="module-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="control-section" id="control">
        <div className="control-heading">
          <div className="section-character section-character-admin" aria-hidden="true"><img src="/brand/characters/control-manager.png" alt="" /></div>
          <span className="kicker kicker-light">OPERACIÓN EN TIEMPO REAL</span>
          <h2>Tu centro de control.<br /><em>Todo ocurre aquí.</em></h2>
          <p className="control-lede">Ventas, mesas y cocina sincronizadas en una sola pantalla para que cada turno fluya sin fricciones.</p>
        </div>
        <div className="control-window">
          <div className="window-bar">
            <span className="window-dots"><i /><i /><i /></span>
            <span>checkeat.app · La Mesa, Providencia</span>
            <b>En vivo</b>
          </div>
          <div className="control-content">
            <div className="control-metrics">
              <article><small>VENTAS HOY (CLP)</small><strong>$1.284.600</strong><span>+12,4% vs ayer</span></article>
              <article><small>PEDIDOS ABIERTOS</small><strong>24</strong><span>Promedio 14 min</span></article>
              <article><small>TICKET PROMEDIO</small><strong>$18.420</strong><span>Estable</span></article>
              <article><small>OCUPACIÓN</small><strong>78%</strong><span>18 de 23 mesas</span></article>
            </div>
            <div className="control-columns">
              <div className="tables-board">
                <div className="control-label control-label-with-action"><span>MAPA DE MESAS</span><span>Salón principal</span></div>
                <div className="control-toolbar" aria-label="Filtrar mesas">
                  <div className="control-filters">
                    {([["all", "Todas"], ["active", "En servicio"], ["free", "Libres"]] as const).map(([filter, label]) => (
                      <button type="button" key={filter} className={`control-filter ${controlFilter === filter ? "active" : ""}`} onClick={() => setControlFilter(filter)} aria-pressed={controlFilter === filter}>{label}</button>
                    ))}
                  </div>
                  <div className="control-selection" aria-live="polite"><small>{selectedTable.table} · {selectedTable.status}</small><strong>{selectedTable.detail}</strong></div>
                </div>
                <div className="tables-map">
                  {visibleControlTables.map(({ table, status, tone }) => <button type="button" className={`table-seat ${tone} ${selectedControlTable === table ? "selected" : ""}`} key={table} onClick={() => setSelectedControlTable(table)} aria-label={`${table}, ${status}`} aria-pressed={selectedControlTable === table}><strong>{table}</strong><small>{status}</small></button>)}
                </div>
              </div>
              <div className="kitchen-board">
                <div className="control-label">COCINA ACTIVA <span>7 pedidos</span></div>
                {[
                  ["Mesa 08 · #1842", "2× Hamburguesa · 2× Papas", "08:14"],
                  ["Delivery · #1841", "1× Salmón · 1× Ensalada", "11:02"],
                  ["Mesa 03 · #1840", "3× Pizza · 1× Cerveza", "14:48"],
                ].map(([title, detail, time], i) => <article className={`kitchen-ticket ticket-${i + 1}`} key={title}><div><strong>{title}</strong><small>{detail}</small></div><span>{time}</span></article>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="qr-section" id="qr">
        <div className="qr-phone-wrap">
          <img className="qr-checky-character" src="/brand/characters/checky-qr.png" alt="" aria-hidden="true" />
          <div className="phone">
            <div className="phone-top"><span>9:41</span><i /></div>
            <div className="restaurant-photo"><img src="/brand/qr/qr-restaurant.png" alt="" /><span>La Mesa · Providencia</span></div>
            <div className="phone-content">
              <small>MESA 08</small><h3>¿Qué se te antoja?</h3>
              <div className="phone-tabs"><b>Favoritos</b><span>Fondos</span><span>Para compartir</span></div>
              <div className="food-item"><img className="food-pic food-one" src="/brand/qr/qr-risotto.png" alt="" /><p><strong>Risotto de setas</strong><small>Parmesano, portobello, aceite de trufa</small><b>$12.990</b></p><button>+</button></div>
              <div className="food-item"><img className="food-pic food-two" src="/brand/qr/qr-salmon.png" alt="" /><p><strong>Salmón a la brasa</strong><small>Puré rústico y vegetales</small><b>$15.490</b></p><button>+</button></div>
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

      <section className="pricing-section" id="precios">
        <div className="pricing-heading">
          <span className="kicker">PRECIOS</span>
          <h2>Simple, sin sorpresas.</h2>
          <p>Sin costo por transacción. Cancela cuando quieras.</p>
        </div>
        <div className="pricing-grid">
          <article className="price-card">
            <div><h3>Base</h3><p>Para pequeños locales y foodtrucks</p></div>
            <div className="price"><strong>$29.900</strong><span>/mes</span></div>
            <ul><li>Hasta 5 mesas</li><li>POS + pantalla de cocina</li><li>Facturación SII básica</li><li>Soporte por email</li></ul>
            <button className="button button-dark" onClick={openApp}>Empezar con Base</button>
          </article>
          <article className="price-card price-featured">
            <span className="popular-pill">MÁS ELEGIDO</span>
            <div><h3>Pro</h3><p>El motor de los restaurantes en crecimiento</p></div>
            <div className="price"><strong>$59.900</strong><span>/mes</span></div>
            <ul><li>Mesas ilimitadas</li><li>QR pide y paga</li><li>Inventario y recetarios</li><li>SII automático</li><li>Integración delivery</li><li>Soporte prioritario</li></ul>
            <button className="button button-coral" onClick={openApp}>Empezar con Pro</button>
          </article>
          <article className="price-card">
            <div><h3>Multi-local</h3><p>Para cadenas y múltiples sucursales</p></div>
            <div className="price"><strong>$99.900</strong><span>/mes</span></div>
            <ul><li>Todo lo del plan Pro</li><li>Dashboard multi-local</li><li>API e integraciones custom</li><li>Onboarding dedicado</li><li>Soporte 24/7 VIP</li></ul>
            <button className="button button-dark" onClick={openApp}>Hablar con ventas</button>
          </article>
        </div>
      </section>

      <section className="closing-cta">
        <div className="closing-character" aria-hidden="true"><img src="/brand/characters/checky-qr.png" alt="" /></div>
        <span className="kicker">EL PRÓXIMO TURNO EMPIEZA HOY</span>
        <h2>Haz que tu restaurante<br /><em>funcione como debería.</em></h2>
        <p>Descubre cómo Checkeat puede ordenar tu operación y ayudarte a crecer.</p>
        <button className="button button-coral" onClick={openApp}>Hablemos hoy <span>→</span></button>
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
