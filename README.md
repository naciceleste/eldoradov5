# Distribuidora El Dorado — sitio v5 (vista previa)

Quinta versión del sitio de Distribuidora El Dorado (Venecia de San Carlos). Parte de v4 (selector A, precio por presentación y pedido por WhatsApp). Vista previa en `https://biblioteca.naciceleste.dev/eldoradov5/`. **No es** el dominio de producción (`eldoradovenecia.com`) ni sustituye la vista previa de v4. Lleva `noindex`.

## Novedades de v5
- `v5.css` (portada clara y secciones de tienda) y `catalogo/catalogo-v5.css` (catálogo claro). Las clases del carrito no cambian; el carrito usa la clave `eldorado-v5-pedido` para no mezclarse con v4.
- Portada nueva en `index.html` (`.v5-shop`): portada tranquila con foto de la fachada y la mascota, barra de beneficios, «¿Qué está buscando?» (6 mosaicos, `assets/animales/`), tarjetas de alimento y franja «Venga a visitarnos». `hero.js` ya no se carga en la portada.
- Mosaicos: Perros y Gatos van al catálogo; Aves y gallinas, Peces, Conejos y Tilapias abren WhatsApp (aún no hay sección en el catálogo).
- Las fotos de `assets/animales/` son imágenes generadas (no son de AllPet ni de Melo).
- El catálogo se sincroniza igual que en v4; después de `sync_catalogo.py` y los parches de v4, correr `patch_catalogo_v5.py <carpeta>` (en la carpeta de herramientas, fuera del repo).

---

# Distribuidora El Dorado — sitio v4 (vista previa)

Cuarta versión del sitio de Distribuidora El Dorado (Venecia de San Carlos). Vista previa prevista en
`biblioteca.naciceleste.dev/eldoradov4/` (aún sin publicar). No es el dominio de producción (`eldoradovenecia.com`). Lleva `noindex`.

Sitio estático: `index.html`, `styles.css`, `script.js`, `hero.js`, `mascota.js`, `cielo.js`, `assets/` y `catalogo/` (copia propia del catálogo de v3).

## Portada
- 4 fotos con zoom lento y fundido: `assets/hero/{fachada,pagos,sacos,entrada}.{webp,jpg}`. Son **provisionales**; para cambiar una, reemplace su par `.webp` + `.jpg` (16:9 o 4:3, unos 1600–1920 px de ancho).
- Efecto de desenfoque con cuadros que se revelan (`hero.js`): va **apagado por defecto** (`data-fx="off"`), para que las fotos se vean nítidas. El anillo del cursor también queda apagado (va con ese efecto).
  - Encender: `data-fx="on"` en `<section id="inicio">` de `index.html`. Para probar sin editar: `?fx=on` en la dirección (`?fx=off` lo apaga; `?fx=static` apaga también el zoom).
  - Ajustes (tamaño del cuadro, duración del rastro, desenfoque, tiempos): objeto `CFG` al inicio de `hero.js`.
  - Con «reducir movimiento» no hay zoom, cuadros ni anillo: queda la primera foto fija (los puntos cambian de foto).
- Tarjetas con panel desplegable: lista `.hero-cards` en `index.html`.

## Mascota
`mascota.js`: los ojos siguen al mouse (SVG sobre la ilustración). Solo con mouse y sin «reducir movimiento»; si no, queda la ilustración original con el guiño. `data-wink="true"` conserva el guiño.
