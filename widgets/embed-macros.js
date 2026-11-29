(() => {
  const host = document.getElementById("widget-macros") || document.currentScript?.parentElement;
  if (!host) return;
  const root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  const dark = (host.dataset.theme || "dark") === "dark";
  root.innerHTML = `
    <style>
      .w{font-family:system-ui,sans-serif;background:${dark?"#0f172a":"#fff"};color:${dark?"#f1f5f9":"#0f172a"};border:1px solid ${dark?"#1e293b":"#cbd5e1"};border-radius:10px;padding:14px;max-width:420px}
      h4{margin:0 0 8px;color:#10b981;font-size:15px}
      label{display:block;font-size:11px;margin:6px 0 2px;opacity:.8}
      input,select{width:100%;box-sizing:border-box;padding:7px;border-radius:6px;border:1px solid #334155;background:${dark?"#020617":"#f8fafc"};color:inherit}
      .res{margin-top:10px;padding:8px;border-radius:6px;background:${dark?"#1e293b":"#f1f5f9"};font-size:12px;font-weight:700}
      .credit{margin-top:8px;font-size:10px;opacity:.65;text-align:right}
    </style>
    <div class="w">
      <h4>🥗 Calculadora TDEE & Macros</h4>
      <label>Peso (kg)</label><input id="kg" type="number" value="75" />
      <label>Altura (cm)</label><input id="cm" type="number" value="178" />
      <label>Edad</label><input id="age" type="number" value="30" />
      <label>Actividad</label>
      <select id="act"><option value="1.2">Sedentario</option><option value="1.55" selected>Moderado</option><option value="1.725">Intenso</option></select>
      <div class="res" id="out">—</div>
      <div class="credit">Widget por WidgetsES</div>
    </div>`;
  const calc = () => {
    const kg = +root.getElementById("kg").value || 70;
    const cm = +root.getElementById("cm").value || 175;
    const age = +root.getElementById("age").value || 30;
    const act = +root.getElementById("act").value || 1.55;
    const tmb = 10 * kg + 6.25 * cm - 5 * age + 5;
    const tdee = Math.round(tmb * act);
    const prot = Math.round(kg * 2);
    const fat = Math.round(kg * 0.9);
    const carb = Math.max(0, Math.round((tdee - prot * 4 - fat * 9) / 4));
    root.getElementById("out").textContent = `TDEE: ${tdee} kcal · P: ${prot}g · G: ${fat}g · C: ${carb}g`;
  };
  root.querySelectorAll("input,select").forEach(i => i.addEventListener("input", calc));
  calc();
})();
