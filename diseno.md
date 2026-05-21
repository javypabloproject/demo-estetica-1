# Dirección de diseño — Centro de Estética María Luís Gabalda
**Definida:** 2026-05-21 · **Estado:** aprobada

---

## Concepto

Spa de barrio de alto nivel, no franquicia. Centro de estética femenino en
pueblo mediterráneo. La sensación que busca es la de cruzar una puerta y
notar que el espacio está cuidado: luz suave, sin ruido visual, sin que nada
compita por tu atención. Elegante sin ser frío, acogedor sin ser descuidado.

**No es:** clínica, Instagram de lujo, cadena, ni catálogo de servicios.
**Sí es:** un sitio donde alguien lo ha pensado todo para que te sientas bien.

---

## Paleta de color

```css
:root {
  /* Fondos */
  --color-fondo:        #FAF7F4;   /* blanco roto cálido, base de página */
  --color-fondo-alt:    #F3EBE5;   /* crema, para secciones alternas */
  --color-nude:         #E8D5CC;   /* rosa muy desaturado, bloques suaves */

  /* Acento */
  --color-dorado:       #C4A882;   /* dorado muy apagado, solo para detalles finos */
  --color-dorado-claro: #E8D9C0;   /* dorado casi crema, bordes y separadores */

  /* Texto */
  --color-texto:        #2E2220;   /* marrón muy oscuro, no negro frío */
  --color-texto-suave:  #7A6259;   /* subtítulos, metadatos, precios */

  /* UI */
  --color-cta:          #C4A882;   /* botón principal en dorado apagado */
  --color-cta-hover:    #A8906A;   /* hover del botón, más oscuro */
  --color-borde:        #E0D0C7;   /* bordes de tarjetas y separadores */
}
```

**Regla de uso del dorado:** solo en el nombre del negocio, el CTA principal,
separadores finos (1px), y detalles de icono. Nunca en fondos grandes.

---

## Tipografía

```css
:root {
  --fuente-nombre:   'Cormorant Garamond', Georgia, serif;  /* nombre del negocio */
  --fuente-titulos:  'Playfair Display', Georgia, serif;    /* H2, H3 */
  --fuente-cuerpo:   'Jost', 'DM Sans', sans-serif;        /* cuerpo y UI */

  --peso-fino:       300;   /* Cormorant para el nombre */
  --peso-normal:     400;
  --peso-medio:      500;   /* botones, etiquetas */
  --peso-titulo:     600;   /* H2, H3 en Playfair */

  --tamanyo-nombre:  clamp(2rem, 5vw, 3.5rem);
  --tamanyo-h1:      clamp(1.75rem, 4vw, 2.75rem);
  --tamanyo-h2:      clamp(1.25rem, 3vw, 1.875rem);
  --tamanyo-cuerpo:  1rem;
  --tamanyo-small:   0.875rem;
  --interlineado:    1.7;
  --tracking-nombre: 0.12em;
}
```

Google Fonts a cargar:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400&family=Playfair+Display:wght@400;600&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
```

---

## Espaciado y ritmo

```css
:root {
  --espacio-xs:   0.5rem;
  --espacio-s:    1rem;
  --espacio-m:    2rem;
  --espacio-l:    4rem;
  --espacio-xl:   7rem;

  --radio-tarjeta: 4px;    /* casi nada — no quiere esquinas de app */
  --max-contenido: 1100px;
  --max-texto:      680px;
}
```

---

## Componentes clave

### Nombre del negocio (header / hero)
```
font-family: Cormorant Garamond, weight 300
letter-spacing: 0.12em
color: var(--color-dorado)
Título case — no mayúsculas
```

### CTA principal "Reserva tu cita"
```
background: var(--color-dorado)
color: #FAF7F4
padding: 0.875rem 2rem
border-radius: 2px
font-family: Jost, weight 500
letter-spacing: 0.06em
Sin sombra — color plano + hover oscuro
```

### Separadores de sección
```css
width: 40px;
height: 1px;
background: var(--color-dorado-claro);
margin: 2rem auto;
```

### Tarjetas de servicio
```
background: var(--color-fondo-alt)
border: 1px solid var(--color-borde)
border-radius: 4px
padding: 1.75rem
Sin sombra
```

---

## Estructura de página

```
┌─────────────────────────────────────────┐
│ HEADER FIJO: nombre (Cormorant) · CTA  │  64px
├─────────────────────────────────────────┤
│ HERO: texto izq. + foto dcha. (desktop)│
│   Headline serif                        │
│   ★★★★★ 7 reseñas en Google            │
│   [Reserva tu cita]                     │
├─────────────────────────────────────────┤
│ PROPUESTAS DE VALOR  (fondo: nude)      │  3 col desktop / 1 col móvil
├─────────────────────────────────────────┤
│ SERVICIOS  (fondo: blanco roto)         │  grid 2 col desktop / 1 col móvil
│   + aviso "Todos con cita previa"       │
├─────────────────────────────────────────┤
│ SOBRE MARÍA LUÍS  (fondo: crema)        │  foto izq. + texto dcha. desktop
├─────────────────────────────────────────┤
│ POR QUÉ ELEGIRNOS  (fondo: nude)        │  lista limpia, sin iconos genéricos
├─────────────────────────────────────────┤
│ MAPA + CONTACTO  (fondo: blanco roto)   │
├─────────────────────────────────────────┤
│ PIE  (fondo: #2E2220, texto: crema)     │
└─────────────────────────────────────────┘
```

---

## Lo que NO va en este diseño

- Gradientes de cualquier color
- Sombras grandes o flotantes
- Esquinas muy redondeadas (border-radius > 6px)
- Iconos de spa (pétalos, velas, flores decorativas)
- Slider o carousel de fotos
- Testimonios con avatar de stock
- Badges de "oferta" o "más popular"
- Animaciones de entrada en scroll — solo transición en hover del CTA

---

## Checks antes de entregar

- [ ] El nombre del negocio se ve en Cormorant Garamond 300 en cualquier pantalla
- [ ] El dorado no aparece en más de 4 elementos distintos de la página
- [ ] Contraste texto/fondo pasa WCAG AA en todas las combinaciones
- [ ] En móvil (375px) no hay overflow horizontal
- [ ] Las fuentes cargan con display=swap — sin FOIT visible
- [ ] El rating de Google aparece antes del primer scroll en móvil
