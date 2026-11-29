(() => {
  const host = document.getElementById("widget-hipoteca") || document.currentScript?.parentElement;
  if (!host) return;
  const root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  const dark = (host.dataset.theme || "dark") === "dark";
  root.innerHTML = `
    <style>
      .w{font-family:system-ui,sans-serif;background:${dark?"#0f172a":"#fff"};color:${dark?"#f1f5f9":"#0f172a"};border:1px solid ${dark?"#1e293b":"#cbd5e1"};border-radius:10px;padding:14px;max-width:420px}
      h4{margin:0 0 8px;color:#22d3ee;font-size:15px}
      label{display:block;font-size:11px;margin:6px 0 2px;opacity:.8}
      input{width:100%;box-sizing:border-box;padding:7px;border-radius:6px;border:1px solid #334155;background:${dark?"#020617":"#f8fafc"};color:inherit}
      .res{margin-top:10px;padding:8px;border-radius:6px;background:${dark?"#1e293b":"#f1f5f9"};font-size:13px;font-weight:700}
      .credit{margin-top:8px;font-size:10px;opacity:.65;text-align:right}
    </style>
    <div class="w">
      <h4>🏠 Calculadora de Hipoteca</h4>
      <label>Importe (€)</label><input id="p" type="number" value="180000" />
      <label>Interés anual (%)</label><input id="r" type="number" step="0.1" value="3.2" />
      <label>Plazo (años)</label><input id="y" type="number" value="25" />
      <div class="res" id="out">Cuota: —</div>
      <div class="credit">Widget por WidgetsES</div>
    </div>`;
  const calc = () => {
    const P = +root.getElementById("p").value || 0;
    const rm = ((+root.getElementById("r").value || 0) / 100) / 12;
    const n = (+root.getElementById("y").value || 1) * 12;
    const m = rm > 0 ? (P * rm * Math.pow(1 + rm, n)) / (Math.pow(1 + rm, n) - 1) : P / n;
    const tot = m * n;
    root.getElementById("out").textContent = `Cuota: ${m.toFixed(2)} €/mes · Intereses: ${(tot - P).toFixed(0)} €`;
  };
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", calc));
  calc();
})();
