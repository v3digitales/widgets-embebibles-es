(() => {
  const host = document.getElementById("widget-interes-compuesto") || document.currentScript?.parentElement;
  if (!host) return;
  const root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  const dark = (host.dataset.theme || "dark") === "dark";
  root.innerHTML = `
    <style>
      .w{font-family:system-ui,sans-serif;background:${dark?"#0f172a":"#fff"};color:${dark?"#f1f5f9":"#0f172a"};border:1px solid ${dark?"#1e293b":"#cbd5e1"};border-radius:10px;padding:14px;max-width:420px}
      h4{margin:0 0 8px;color:#a78bfa;font-size:15px}
      label{display:block;font-size:11px;margin:6px 0 2px;opacity:.8}
      input{width:100%;box-sizing:border-box;padding:7px;border-radius:6px;border:1px solid #334155;background:${dark?"#020617":"#f8fafc"};color:inherit}
      .res{margin-top:10px;padding:8px;border-radius:6px;background:${dark?"#1e293b":"#f1f5f9"};font-size:12px;font-weight:700}
      .credit{margin-top:8px;font-size:10px;opacity:.65;text-align:right}
    </style>
    <div class="w">
      <h4>📈 Interés Compuesto</h4>
      <label>Capital inicial (€)</label><input id="c0" type="number" value="5000" />
      <label>Aportación mensual (€)</label><input id="pm" type="number" value="250" />
      <label>Rentabilidad anual (%) / Años</label>
      <div style="display:flex;gap:6px"><input id="rate" type="number" value="7" /><input id="yrs" type="number" value="15" /></div>
      <div class="res" id="out">—</div>
      <div class="credit">Widget por WidgetsES</div>
    </div>`;
  const calc = () => {
    let tot = +root.getElementById("c0").value || 0;
    const pm = +root.getElementById("pm").value || 0;
    const rm = ((+root.getElementById("rate").value || 0) / 100) / 12;
    const yrs = Math.max(1, Math.min(40, +root.getElementById("yrs").value || 10));
    for (let i = 0; i < yrs * 12; i++) tot = (tot + pm) * (1 + rm);
    root.getElementById("out").textContent = `Capital final (${yrs} años): ${tot.toFixed(0)} €`;
  };
  root.querySelectorAll("input").forEach(i => i.addEventListener("input", calc));
  calc();
})();
