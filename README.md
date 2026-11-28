# Solar del Río — Posada y Hostería en Esquina, Corrientes

Landing page de conversión desarrollada para **Solar del Río**, una posada familiar ubicada en una casona histórica reciclada en Esquina, Corrientes, Argentina. El objetivo del proyecto es facilitar las consultas directas de disponibilidad a través de WhatsApp —sin comisiones de intermediarios— y potenciar la visibilidad del establecimiento en Google Maps.

> **Demo en vivo:** [Ver sitio desplegado](#) *(Reemplazar por enlace de Vercel o Netlify)*

---

## Características principales

- **Buscador rápido de disponibilidad:** Selector de fechas de ingreso/egreso y cantidad de huéspedes que genera automáticamente un mensaje prellenado hacia el WhatsApp de la posada.
- **Catálogo de unidades:** Presentación de las habitaciones familiares con entrepiso (dúplex) y habitaciones amplias con kitchenette, destacando capacidad y comodidades.
- **Identidad visual auténtica:** Paleta cromática extraída de la arquitectura real de la casona (crema cálido `#F7F3EB`, verde salvia `#556B4E`, ocre solar `#D49A3A` y azul pileta `#2488B5`) combinada con tipografías *Lora* y *Plus Jakarta Sans*.
- **Integración con Google Maps:** Enlace directo a indicaciones de ruta y llamado a la acción para dejar reseñas verificadas en el perfil del negocio.
- **Diseño responsivo y accesible:** Menú de navegación móvil con transición suave, navegación fluida entre secciones y soporte para `prefers-reduced-motion`.
- **Arquitectura modular y centralizada:** Separación limpia entre componentes de interfaz, secciones, utilidades y un único archivo de datos (`src/data/posada.ts`) para facilitar el mantenimiento.

---

## Tecnologías utilizadas

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- Iconografía SVG personalizada y componentes reutilizables

---

## Estructura del proyecto

```text
src/
├── assets/               # Imágenes optimizadas de la posada
├── components/
│   ├── layout/           # Navbar y Footer
│   ├── sections/         # Hero, Unidades, Servicios, Reseñas y Ubicación
│   └── ui/               # Icon, GoogleG, SectionHeading y FloatingWhatsApp
├── data/
│   └── posada.ts         # Fuente única de verdad (textos, unidades, reseñas y enlaces)
├── utils/
│   └── whatsapp.ts       # Generador dinámico de enlaces wa.me con codificación URI
├── App.tsx
├── index.css
└── main.tsx
