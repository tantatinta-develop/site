// Selector de moneda para la tienda (USD por defecto, CLP, BRL)
(() => {
  const MONEDAS = {
    USD: { locale: "en-US", simbolo: "US$", decimales: 2 },
    CLP: { locale: "es-CL", simbolo: "CLP$", decimales: 0 },
    BRL: { locale: "pt-BR", simbolo: "R$", decimales: 2 },
  };
  const CLAVE = "tt-moneda";

  let actual = "USD";
  try {
    const guardada = localStorage.getItem(CLAVE);
    if (MONEDAS[guardada]) actual = guardada;
  } catch (e) {}

  const formato = (monto, moneda = actual) => {
    const m = MONEDAS[moneda];
    return `${m.simbolo} ${monto.toLocaleString(m.locale, {
      minimumFractionDigits: m.decimales,
      maximumFractionDigits: m.decimales,
    })}`;
  };

  // Precio de un elemento en la moneda elegida (para el carrito)
  const precio = (el) => Number(el.getAttribute(`data-${actual.toLowerCase()}`));

  const pintar = () => {
    document.querySelectorAll("[data-usd][data-clp][data-brl]").forEach((el) => {
      el.textContent = formato(precio(el));
    });
  };

  const crearSelector = () => {
    const caja = document.getElementById("selector-moneda");
    if (!caja) return;
    const select = document.createElement("select");
    select.setAttribute("aria-label", "Currency");
    select.style.cssText =
      "background:#f5f0e6;color:#1c1c1c;border:1px solid #d8d0c4;padding:6px 10px;font:inherit;cursor:pointer";
    Object.keys(MONEDAS).forEach((codigo) => select.add(new Option(codigo, codigo)));
    select.value = actual;
    select.addEventListener("change", () => {
      actual = select.value;
      try { localStorage.setItem(CLAVE, actual); } catch (e) {}
      pintar();
      document.dispatchEvent(new CustomEvent("cambiomoneda", { detail: actual }));
    });
    caja.appendChild(select);
  };

  window.TiendaMoneda = { formato, precio, pintar, get actual() { return actual; } };

  const iniciar = () => { crearSelector(); pintar(); };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
