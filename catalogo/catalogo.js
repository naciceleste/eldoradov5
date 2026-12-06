/* Catálogo El Dorado v5: filtros por categoría y enlaces directos.
   - catalogo/#perros, #gatos, #granel  -> filtra
   - catalogo/#kilo sigue funcionando (ancla antigua de «Alimento a granel»)
   - catalogo/#maxidog-adulto, #maxicat-a-granel/900-g -> abre la ficha
   Las presentaciones adicionales de un producto (.is-variante) son filas de datos ocultas;
   nunca se muestran como fichas aparte. */
(() => {
  const chips = [...document.querySelectorAll(".chip[data-filter]")];
  const cards = [...document.querySelectorAll(".product-card:not(.is-variante)")];
  const catalog = document.querySelector(".catalog");
  const empty = document.querySelector(".catalog-empty");
  if (!chips.length) return;

  const apply = (value) => {
    chips.forEach((c) => {
      const on = c.dataset.filter === value;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    let shown = 0;
    cards.forEach((card) => {
      const tags = (card.dataset.tags || "").split("|").filter(Boolean);
      const match = value === "todos" || card.dataset.categoria === value || tags.includes(value);
      card.hidden = !match;
      if (match) shown += 1;
    });
    catalog?.classList.toggle("is-empty", shown === 0);
    if (empty) empty.hidden = shown !== 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => apply(chip.dataset.filter));
  });

  const porHash = {
    "#perros": "Alimento para perros",
    "#gatos": "Alimento para gatos",
    "#granel": "Alimento a granel",
    "#kilo": "Alimento a granel", // ancla antigua
  };
  const desdeHash = () => {
    const h = location.hash.split("/")[0];
    if (porHash[h]) {
      apply(porHash[h]);
      const dest = document.querySelector("#granel, .v5-granel, .catalog-filters");
      dest?.scrollIntoView({ block: "start" });
    } else if (h.length > 1) {
      apply("todos"); // un enlace a una ficha: se ven todas, pedido.js abre la ficha
    }
  };
  window.addEventListener("hashchange", desdeHash);
  desdeHash();
})();
