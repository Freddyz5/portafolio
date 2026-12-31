# DESIGN_SYSTEM · HLCS (Hardcode Labs Computer Systems)

> **Fuente de verdad** de la identidad visual del portafolio de Freddy Tacuri. Las secciones 00–09 son del portafolio; Services tiene la suya en la 10.
> Cualquier página o componente nuevo se construye siguiendo estas reglas.
> Estética: terminal de película de los 80 (referencia: Alien), CRT de fósforo.
>
> **Marca:** sistema = **HLCS** (Hardcode Labs Computer Systems). Voz de la computadora (boot/terminal) = **FR-3D**. No usar "Nostromo" ni "MU-TH-UR" como nombres de marca (IP de terceros); sirven solo como referencia estética.
>
> Mantener este archivo sincronizado con el CSS de tokens del sitio. Si cambia un color en el código, se actualiza aquí.

---

## 00 · Principio rector

Una idea gobierna todo: **casi todo está apagado; muy pocas cosas encienden.** El fondo es negro-casi; la mayoría del contenido es tenue. Los colores con glow son escasos — por eso pegan. **La escasez es potencia.**

Regla de significado que ordena la paleta sola:
- **Cálido = identidad / acción / alerta** (rojo, ámbar)
- **Frío = sistema / datos / calma** (cian)

Asigna los colores por lo que *significan* y no tendrás que adivinar.

---

## 01 · Color — 3 registros

### Rojo · identidad / alerta — ESCASO
| Token | Hex | Uso |
|---|---|---|
| `--red-glow` | `#FF2D0F` | Nombre, headings, prompt `>`, CTA principal, alertas |
| `--red-text` | `#C4736D` | Texto secundario rojo: subtítulos, cargos, fechas, códigos (5:1 o más sobre los tres fondos) |
| `--red-accent` | `#BF0600` | Bordes, estados intermedios. **Nunca texto** (2,9:1) |
| `--red-muted` | `#893F3B` | Bordes y rejillas. **Nunca texto** (2,4–2,8:1) |
| `--red-core` | `#FFE3DE` | Texto sobre fondo rojo / fill claro |

**Regla:** máximo **1–2 elementos en rojo brillante por pantalla**. Todo el demás rojo es `--red-text` si se lee y `--red-muted` si es borde.

### Cian · datos / nominal — el que más trabaja
| Token | Hex | Uso |
|---|---|---|
| `--cyan-glow` | `#00F7FF` | Links, acentos de datos, estados OK, hover |
| `--cyan-accent` | `#00B8BF` | Etiquetas de tecnologías, enlaces en reposo, bordes secundarios |
| `--cyan-muted` | `#1F4345` | Bordes tenues, divisores |
| `--cyan-core` | `#E4FBFB` | Texto de lectura de volumen |

Es el color de trabajo: más luminancia, cansa menos la vista. Aquí va el grueso del texto.

### Ámbar · señal — dosis mínimas
| Token | Hex | Uso |
|---|---|---|
| `--amber-glow` | `#FFB000` | Cursor, boot, timestamps, un warning puntual |
| `--amber-core` | `#FFE9C2` | Texto ámbar puntual |

**Nunca en bloques de texto.** Es la firma del sistema — pierde efecto si se reparte.

### Proporción por pantalla
`~74% campo oscuro · ~15% cian · ~8% rojo · ~3% ámbar`
Nunca tercios iguales. Siempre uno lidera (cian), uno puntúa (rojo), uno es chispa (ámbar).

---

## 02 · Fondo — rampa cálida

El fondo **no es un color, es una rampa de 3 pasos** (da profundidad de CRT). **Nunca negro puro `#000`** — el glow de fósforo necesita un negro apenas levantado para leerse.

| Token | Hex | Uso |
|---|---|---|
| `--bg-field` | `#080404` | Fondo general |
| `--bg-band` | `#0B0707` | Banda alterna para separar secciones (Acerca de mí) |
| `--bg-base` | `#151111` | Paneles / cards |
| `--bg-raised` | `#1F1616` | Elementos elevados |

Auxiliares: `--cream` (borde de las muestras en `/design-system`), `--white-transparent` (rejillas de la foto y el pie) y `--cmd-console-h` (40 px que el `body` reserva para la terminal acoplada).

El tinte cálido (rojizo) refuerza el mood de "alerta" y es parte de la identidad.

---

## 03 · Tipografía — 3 voces

| Fuente | Rol | Uso |
|---|---|---|
| **Orbitron** (700) | Display | Nombre, etiquetas de panel, **botones de acción / CTAs** (Ver proyectos, Contacto, Enviar, currículum…) |
| **IBM Plex Mono** (400/500/600 + italic) | Cuerpo | Lectura, datos, UI, párrafos |
| **VT323** | Terminal | Boot, timestamps, cursor, códigos de estado — *nunca párrafos largos* |

### Escala (IBM Plex Mono, salvo el nombre en Orbitron)
| Nivel | Tamaño | Uso |
|---|---|---|
| Display | ~48px / 600 | Nombre |
| Título | ~28px / 600 | Headers de sección |
| Lead | ~18px | Subtítulos / intro |
| Cuerpo | ~15px | Texto de lectura |
| Meta | ~12px | Timestamps, pies, metadatos |

No hay tamaños intermedios ni por debajo de 12 px. VT323 se ve pequeña: sus textos van en Cuerpo o Lead.

### Radios
`--radius-s` 4 px (chips, tarjetas, foco) · `--radius-m` 10 px (paneles, botones, campos).

---

## 04 · Glow de fósforo — la técnica

Es el ~70% del efecto. El glow **no es un color plano, son 3 capas** de `text-shadow`: núcleo + halo saturado + bloom oscuro.

```css
/* Texto grande (nombre, headings) — el fill ES el color */
color: var(--red-glow);
text-shadow:
  0 0 1px currentColor,                                        /* núcleo nítido */
  0 0 8px var(--red-glow),                                     /* halo saturado */
  0 0 22px color-mix(in srgb, var(--red-glow) 55%, transparent); /* bloom */

/* Cuerpo — legibilidad: fill claro, glow sutil */
color: var(--cyan-core);
text-shadow: 0 0 6px color-mix(in srgb, var(--cyan-glow) 45%, transparent);
```

**Regla de legibilidad:** los párrafos van en el *core* claro (`#FFE3DE` / `#E4FBFB`), nunca en el glow saturado puro. El glow brillante se reserva para títulos, el `>` y acentos.

---

## 05 · Tratamiento CRT

Overlay global sutil por encima de todo:
- **Scanlines** — líneas horizontales tenues (`repeating-linear-gradient`, `mix-blend-mode: multiply`).
- **Viñeta** — oscurecimiento radial en los bordes (pantalla curva).
- **Flicker** — parpadeo muy ocasional, casi imperceptible.

No debe afectar la legibilidad. Mantener sutil.

---

## 06 · Cómo armar una página nueva (checklist de jerarquía)

Sigue en orden y la jerarquía sale sola:

1. **¿Cuál es la ÚNICA cosa más importante?** Solo esa lleva rojo brillante + mayor tamaño. Es el ancla.
2. **¿Qué es lectura y datos?** Todo eso en cian, tamaño de cuerpo. Es la mayoría de la página.
3. **¿Hay una acción decisiva?** Ese es el CTA principal (rojo, puede glitchear). Las demás acciones = botones cian tranquilos.
4. **¿Dónde va una chispa de ámbar?** Un cursor, un timestamp, un estado. Uno o dos puntos, no más.
5. **Revisa el conteo:** ¿más de 1–2 cosas en rojo brillante a la vista? Baja las de menor prioridad a `muted`.
6. **Todo lo demás** es campo oscuro y texto tenue. El vacío también comunica "terminal".

---

## 07 · Componentes con carácter

### ButtonGlitch
Botón que "glitchea" al hover/focus (error a propósito, desdoble rojo↔cian, intensidad marcada: ±5px, 0.5s).
- **Solo en acciones decisivas** (CTA principal, submit, descarga de CV).
- **Máximo uno glitcheando por vista.**
- Siempre por interacción, nunca en loop.
- Conserva el fallback de `prefers-reduced-motion`.

### Línea de escaneo (hero)
Barrido ámbar tenue detrás de la nave. Solo en el hero.

### Chips de tecnologías
Van en cian porque son datos: `--cyan-accent`, borde al 50 % y 12 px como mínimo.

### Formularios
La etiqueta es fija y va encima del campo, en `--red-text`. Nunca solo como texto de ayuda dentro del campo: desaparece al escribir.

### Convención de prompt
- Prefijo `>` en rojo antes de subtítulos y líneas de sistema.
- Nombres de sección en formato terminal: `REGISTRO_PERSONAL`, `HISTORIAL_PROFESIONAL`.

### Boot
Pantalla de arranque de la home (voz **FR-3D**). Dura **1,5 s como máximo**, se salta con un toque o Escape y sale una vez por sesión. No espera a la nave: esta entra con un fundido cuando está lista. No aparece sin JavaScript, con movimiento reducido ni al llegar a una sección concreta.

### Terminal
Barra de comandos opcional, acoplada abajo (módulo `src/modules/terminal`). **Mejora progresiva:** el sitio es 100% usable sin comandos; la CLI es una capa para jugar. Cada comando tiene equivalente visible. Se abre con `/` y sin animación, como toda acción de teclado.

---

## 08 · Interacción — hover y revelado

La intensidad de la interacción **escala con la información** detrás del elemento. Regla base: **una interacción protagonista por sección**, el mismo lenguaje de *hover* en todo el sitio, y **hover ≠ click**.

### Hover = resaltar (lenguaje base, igual en todo el sitio)
El hover **no repinta** la card, solo señala que es interactiva. Cambian 3 cosas como máximo; el cuerpo, la meta y los chips **se quedan quietos**.

```css
/* Aplicar a toda card/panel interactivo (clase reutilizable) */
.interactive {
  transition: transform var(--dur-ui) var(--ease-out), border-color var(--dur-ui) ease, box-shadow var(--dur-ui) ease;
}
.interactive:focus-visible,
.interactive:has(:focus-visible) {      /* paridad de teclado cuando el
                                            elemento clicable es un hijo
                                            anidado (p. ej. un <a> que cubre
                                            la card vía ::after) */
  transform: translateY(-4px);            /* elevación */
  border-color: var(--cyan-glow);         /* borde cian = interactivo */
  box-shadow: 0 0 10px var(--cyan-glow);  /* glow sutil */
  outline: none;
}
/* SOLO el título se enciende; cuerpo/meta/chips no cambian */
.interactive:focus-visible .card-title,
.interactive:has(:focus-visible) .card-title { color: var(--cyan-glow); }

/* El mismo aspecto en :hover, pero solo con ratón: en táctil se queda pegado */
@media (hover: hover) and (pointer: fine){
  .interactive:hover { /* igual que arriba */ }
  .interactive:hover .card-title { color: var(--cyan-glow); }
}

@media (prefers-reduced-motion: reduce){
  .interactive:hover,
  .interactive:focus-visible,
  .interactive:has(:focus-visible) { transform: none; }
}
```

**Marcado:** la card no lleva `role="button"`, porque ocultaría sus encabezados a los lectores de pantalla. El botón real es `<button class="card-trigger">` dentro del título; el click se escucha en la card entera y el foco se dibuja en ella.

**Tiempos:** `--dur-press` 160 ms al pulsar, `--dur-ui` 250 ms para el resto, `--ease-out` para lo que se mueve. Nunca `transition: all`. Única excepción a los 300 ms: el fundido de la foto (600 ms).

Reposo: los títulos de card van en `--red-core` o `--cyan-core` (claros), **no** en `--red-glow`. El único rojo brillante de cada sección es su **header** — así el rojo sigue siendo escaso.

### Click = revelar (jerarquía de 3 niveles)
| Nivel | Sección | Hover | Click |
|---|---|---|---|
| **Alto** | Proyectos | resaltar | View Transition a **página completa** de detalle |
| **Medio** | Experiencia | resaltar | la card se **morfea al centro** (`<dialog>` + `startViewTransition` en la misma página) y revela más info |
| **Bajo** | Tecnologías | solo el borde: rojo en la bahía principal, cian en las demás. Sin elevación | **shake de "acceso denegado"**: nada que revelar |

El revelado del nivel medio usa **la misma familia de View Transition** que proyectos, pero destino en la misma página. `<dialog>` nativo da foco atrapado, Esc y accesibilidad; funciona en móvil (a diferencia de un revelado por hover).

### Shake de "acceso denegado" (Tecnologías y la foto)
Gesto lúdico para algo sin destino: al hacer click, el elemento "se sacude" un poco (como una clave incorrecta), fiel al mundo terminal. Corto, no se repite, respeta reduced-motion.

```css
@keyframes denied-shake{
  0%,100%{ transform: translateX(0) }
  20%{ transform: translateX(-4px) }  40%{ transform: translateX(4px) }
  60%{ transform: translateX(-3px) }  80%{ transform: translateX(3px) }
}
.bay.denied{ animation: denied-shake .35s ease; border-color: var(--red-glow); }
@media (prefers-reduced-motion: reduce){ .bay.denied{ animation: none; } }
```
```js
// al click: bay.classList.add('denied'); quitar al terminar la animación.
bay.addEventListener('animationend', () => bay.classList.remove('denied'));
```

### Reglas para no saturar
- **Revelar = solo información útil**, una vez por sección (Experiencia). Un gesto que solo brilla, satura.
- **Resaltar = en todas, pero contenido** (nunca repintar la card entera).
- Todo respeta `prefers-reduced-motion`.

---

## 09 · Do / Don't

**Hacer**
- Reservar el rojo brillante para 1–2 cosas por pantalla
- Poner el volumen de texto en cian / core claro
- Glow en 3 capas de `text-shadow`
- Ámbar solo en cursor / boot / estado
- Fondo como rampa de 3 pasos
- Glitch solo en el CTA decisivo

**Evitar**
- Párrafos largos en rojo saturado
- Tres colores en proporciones iguales
- Negro puro `#000` de fondo
- VT323 en textos largos
- Ámbar en bloques de contenido
- Glitch en nav o botones frecuentes

---

## 10 · Dos identidades, una familia

El portafolio (HLCS) habla con reclutadores y equipos técnicos. **Services** (`/services`) habla con dueños de negocios, muchos desde el celular tras escanear un QR. Es **la misma pantalla, de día**: los mismos tonos con el papel cambiado. Lo que allá es fondo aquí es tinta, y lo que allá es texto claro aquí es fondo.

| Se hereda | Se suaviza | Se queda en el portafolio |
|---|---|---|
| El rombo ◈, firma común | El rojo: de luz a tinta (`#BF0600`) | Glow, CRT, cursor y nave |
| Los tonos cálidos | Orbitron: solo el nombre, los proyectos y la puerta | Terminal y textos en clave |
| El cian, para el resultado de cada caso | El cian: de neón a fondo pálido | IBM Plex Mono, VT323, ámbar y glitch |

**Regla de Services: rojo sólido = escribirme.** Solo el botón de WhatsApp lo lleva. Ni títulos, ni fondos, ni adornos.

### Tokens `--sv-*` (en `src/modules/services/layout/ServicesLayout.astro`)
| Token | Hex | Sale de | Uso |
|---|---|---|---|
| `--sv-paper` | `#FFFBFA` | — | Fondo general |
| `--sv-blush` | `#FFE3DE` | `--red-core` | Portada, contacto, un servicio destacado |
| `--sv-mist` | `#E4FBFB` | `--cyan-core` | Resultados, un servicio destacado |
| `--sv-ink` | `#1F1616` | `--bg-raised` | Texto |
| `--sv-ink-2` | `#5E4A48` | — | Texto secundario |
| `--sv-teal` | `#1F4345` | `--cyan-muted` | Texto sobre `--sv-mist` |
| `--sv-red` / `--sv-red-hover` | `#BF0600` / `#9E0500` | `--red-accent` | El botón |
| `--sv-mark` | `#FF2D0F` | `--red-glow` | Solo el rombo, nunca texto |
| `--sv-line` / `--sv-edge` | `#EBD2CD` / `#97706B` | — | Línea decorativa / límite que hay que ver (3:1) |
| `--sv-night` | `#151111` | `--bg-base` | La puerta al portafolio |

### Letra y medidas
- **Rubik** para todo lo que se lee. Título 36–60 px / 600, secciones 28–40, texto 17/27, mínimo 16.
- Márgenes de 20 y 32 px, secciones de 72 y 112 px, ancho máximo de 1140 px.
- Radio 14 (botones e imágenes) y 20 (bloques). Una sola sombra, bajo la captura de la portada.
- Botón de 56 px. La acción secundaria es un enlace subrayado, no otro botón.
- Movimiento: al pulsar, escala 0,97 en 160 ms; color en 150 ms; barra de WhatsApp en móvil. Nada se anima al bajar.
- Solo modo claro: el oscuro es el portafolio.

### Cómo se pasa de una a otra
Services termina en una franja oscura con el rombo; al pulsarla, el rombo viaja hasta el de la pantalla de arranque (o el del menú, si el arranque ya se vio). De vuelta, el pie del portafolio enlaza a Services.

---

## 11 · Tokens — copiar/pegar

```css
:root{
  /* ROJO · identidad / alerta (escaso) */
  --red-glow:#FF2D0F; --red-accent:#BF0600; --red-text:#C4736D; --red-muted:#893F3B; --red-core:#FFE3DE;
  /* CIAN · datos / nominal (workhorse) */
  --cyan-glow:#00F7FF; --cyan-accent:#00B8BF; --cyan-muted:#1F4345; --cyan-core:#E4FBFB;
  /* ÁMBAR · señal (dosis mínima) */
  --amber-glow:#FFB000; --amber-core:#FFE9C2;
  /* FONDO · rampa cálida (no usar #000) */
  --bg-field:#080404; --bg-band:#0B0707; --bg-base:#151111; --bg-raised:#1F1616;
  /* RADIOS · TIEMPOS */
  --radius-s:4px; --radius-m:10px;
  --dur-press:160ms; --dur-ui:250ms; --ease-out:cubic-bezier(0.23, 1, 0.32, 1);
}
/* Fuentes: Orbitron (display) · IBM Plex Mono (cuerpo) · VT323 (terminal) */
```

---

*FIN · mantener sincronizado con el sitio en producción.*