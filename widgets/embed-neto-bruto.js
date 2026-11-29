(() => {
  const host = document.getElementById("widget-neto-bruto") || document.currentScript?.parentElement;
  if (!host) return;
  const root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  const dark = (host.dataset.theme || "dark") === "dark";
  root.innerHTML = `
    <style>
      .w{font-family:system-ui,sans-serif;background:${dark?"#0f172a":"#fff"};color:${dark?"#f1f5f9":"#0f172a"};border:1px solid ${dark?"#1e293b":"#cbd5e1"};border-radius:10px;padding:14px;max-width:420px}
      h4{margin:0 0 8px;color:#f59e0b;font-size:15px}
      label{display:block;font-size:11px;margin:6px 0 2px;opacity:.8}
      input,select{width:100%;box-sizing:border-box;padding:7px;border-radius:6px;border:1px solid #334155;background:${dark?"#020617":"#f8fafc"};color:inherit}
      .res{margin-top:10px;padding:8px;border-radius:6px;background:${dark?"#1e293b":"#f1f5f9"};font-size:12px;font-weight:700}
      .credit{margin-top:8px;font-size:10px;opacity:.65;text-align:right}
    </style>
    <div class="w">
      <h4>💶 Sueldo Neto España</h4>
      <label>Salario Bruto Anual (€)</label><input id="bruto" type="number" value="32000" />
      <label>Pagas</label><select id="pagas"><option value="12" selected>12 pagas</option><option value="14">14 pagas</option></select>
      <div class="res" id="out">—</div>
      <div class="credit">Widget por WidgetsES</div>
    </div>`;
  const calc = () => {
    const b = +root.getElementById("bruto").value || 0;
    const pagas = +root.getElementById("pagas").value || 12;
    const ss = Math.min(b, 56646) * 0.0647;
    const irpfPct = b <= 18000 ? 0.10 : b <= 30000 ? 0.15 : b <= 45000 ? 0.19 : 0.24;
    const neto = Math.max(0, b - ss - b * irpfPct);
    root.getElementById("out").textContent = `Neto anual: ${neto.toFixed(0)} € · ${(neto / pagas).toFixed(0)} €/mes (${pagas} pagas)`;
  };
  root.querySelectorAll("input,select").forEach(i => i.addEventListener("input", calc));
  calc();
})();
