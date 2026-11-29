(() => {
  const host = document.getElementById("widget-iva") || document.currentScript?.parentElement;
  if (!host) return;
  const root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  const dark = (host.dataset.theme || "dark") === "dark";
  root.innerHTML = `
    <style>
      .w{font-family:system-ui,sans-serif;background:${dark?"#0f172a":"#fff"};color:${dark?"#f1f5f9":"#0f172a"};border:1px solid ${dark?"#1e293b":"#cbd5e1"};border-radius:10px;padding:14px;max-width:420px}
      h4{margin:0 0 8px;color:#38bdf8;font-size:15px}
      label{display:block;font-size:11px;margin:6px 0 2px;opacity:.8}
      input,select{width:100%;box-sizing:border-box;padding:7px;border-radius:6px;border:1px solid #334155;background:${dark?"#020617":"#f8fafc"};color:inherit}
      .res{margin-top:10px;padding:8px;border-radius:6px;background:${dark?"#1e293b":"#f1f5f9"};font-size:12px;font-weight:700}
      .credit{margin-top:8px;font-size:10px;opacity:.65;text-align:right}
    </style>
    <div class="w">
      <h4>🧾 Calculadora rápida de IVA</h4>
      <label>Base Imponible (€)</label><input id="base" type="number" value="1000" />
      <label>Tipo IVA</label><select id="iva"><option value="21" selected>21% General</option><option value="10">10% Reducido</option><option value="4">4% Superreducido</option></select>
      <div class="res" id="out">—</div>
      <div class="credit">Widget por WidgetsES</div>
    </div>`;
  const calc = () => {
    const b = +root.getElementById("base").value || 0;
    const pct = +root.getElementById("iva").value || 21;
    const cuo = b * (pct / 100);
    root.getElementById("out").textContent = `IVA: ${cuo.toFixed(2)} € · Total: ${(b + cuo).toFixed(2)} €`;
  };
  root.querySelectorAll("input,select").forEach(i => i.addEventListener("input", calc));
  calc();
})();
