# Distribuidora El Dorado — sitio v5 (vista previa, base del sitio oficial)

Vista previa en `https://biblioteca.naciceleste.dev/eldoradov5/`. Lleva `noindex` y **no** es `eldoradovenecia.com`. Prioridad del sitio: **Pagos → Western Union → Catálogo**.

## Páginas
| Página | Ruta | Título |
|---|---|---|
| Inicio | `/` | Pagos de servicios y remesas en Venecia de San Carlos |
| Pagos | `/pagos/` | Pago de servicios en Venecia de San Carlos |
| Western Union | `/western-union/` | Western Union en Venecia de San Carlos |
| Catálogo | `/catalogo/` | Catálogo de alimento para mascotas, incluso a granel |
| Nosotros | `/que-hacemos/` (historia en `#historia`) | Nosotros: qué hacemos y nuestra historia |
| (enlace antiguo) | `/como-pagar/` | redirige a `/pagos/` |

Cada una tiene su propio `<title>` y `meta description`. Todos los enlaces a «Western Union» o «Remesas» van a `/western-union/`.

## Mensajes iniciales de WhatsApp (para contar conversaciones por motivo)
- Pagos: `Hola, quisiera consultar si puedo pagar [servicio o empresa] con ustedes`
- Remesas (Western Union): `Hola, quisiera consultar un envío por Western Union`
- Catálogo: `Hola, quisiera consultar por alimento del catálogo` (las consultas por producto empiezan con `Hola, quisiera consultar por alimento: …`; el pedido y la cotización, con `Hola, quisiera hacer un pedido de alimento…` / `Hola, quisiera una cotización de alimento…`)

## Catálogo y actualización semanal
Fuente de precios y presentaciones: la hoja **Productos** (Estado = Listo), exportada a `productos.csv`. Una fila por presentación; las filas del mismo producto se agrupan en **una sola ficha** con selector de presentación (peso, precio, descripción, imagen, tabla nutricional y mensaje de WhatsApp cambian juntos).

```bash
# 1) exportar la pestaña Productos a /workspace/eldorado-catalogo/productos.csv
python3 /workspace/eldorado-catalogo/sync_catalogo.py --repo /workspace/eldoradov5
python3 /workspace/eldorado-v4-mockup/tools/patch_catalogo.py --repo /workspace/eldoradov5
python3 /workspace/eldorado-v5-mockup/tools/patch_catalogo_v5.py /workspace/eldoradov5   # cabecera, fichas únicas, alimento a granel, textos, portada
python3 /workspace/eldorado-v5-mockup/tools/build_v5_pages.py /workspace/eldoradov5      # solo si cambió algo de las páginas (usa el catálogo para las tarjetas de la portada)
```
- Nombres y pesos: el parche escribe «Cachorro» y «30 kg» en el sitio, sin tocar la hoja.
- Enlaces directos: `catalogo/#maxidog-adulto`, `catalogo/#maxidog-adulto/bolsa-4-kg`, `catalogo/#perros`, `#gatos`, `#granel` (el ancla antigua `#kilo` y las fichas `#…-por-kilo` siguen funcionando).
- **Alimento a granel y empaque original** (Super Perro y Maxicat a granel, con precio; Balance y NutriSource, a consultar): viven en `/workspace/eldorado-catalogo/pendientes_v5.json` mientras no estén en la hoja Productos. Al pasar un producto a la hoja (Estado = Listo), bórralo de ese archivo para no duplicarlo.
- **Disponibilidad:** el parche cambia «Disponible» por «Disponibilidad por confirmar» en todas las fichas.
- Subtotal estimado: solo aparece en «Mi pedido» cuando **todos** los productos de la lista tienen precio publicado. La lista siempre dice «Disponibilidad por confirmar».
- Pedido para retirar: «Una vez que confirmemos su pago, guardamos su pedido hasta por 72 horas para que lo retire en la tienda» (solo en esa opción). Cotización: sirve para consultar precios y presentaciones.

## Para publicar con la URL oficial (NO aplicado en la vista previa)
Cada página (Inicio, Pagos, Western Union, Catálogo) lleva un comentario «PARA PUBLICAR» en el `<head>`: quitar `noindex` y agregar `<link rel="canonical" href="https://[URL-OFICIAL]/ruta/">`. Convertir `/como-pagar/` en una redirección 301 del servidor. Esta URL sigue siendo de revisión: el noindex se mantiene. Cuando se defina el dominio oficial, la URL para el Perfil de Empresa de Google será la de inicio (`https://[URL-OFICIAL]/`). Dirección del perfil: «50 m sur de la Iglesia Católica, Venecia de San Carlos» (Alajuela, Costa Rica), tel. 2472-1752, WhatsApp 8566-0110, lunes a sábado 7:00 a. m.–6:00 p. m.

---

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
