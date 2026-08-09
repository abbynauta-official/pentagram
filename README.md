# Pentagram & Tab Studio 🎼🎸

Una aplicación web moderna, interactiva y responsiva para la creación, personalización y exportación de plantillas de partitura (pentagrama) y tablatura (hexagrama) para guitarra y otros instrumentos musicales.

## ✨ Características Principales

- 📄 **Formatos de Papel Estándar**:
  - **Carta (Letter)**: 215.9 × 279.4 mm (8.5 × 11 pulgadas).
  - **Oficio (Legal / Folio)**: 215.9 × 340.0 mm (8.5 × 13.4 pulgadas).
- 💾 **Exportación Multi-Formato**:
  - **PDF**: Descarga directa en alta resolución con proporciones exactas para impresión.
  - **PNG**: Exportación rasterizada en alta definición (300 DPI).
  - **JPG**: Exportación de imagen optimizada con fondo blanco y máxima nitidez.
  - **Impresión Directa**: Botón integrado con estilos `@page` y `@media print`.
- 🎛️ **Personalización Dinámica**:
  - Edición en tiempo real del título de la obra y compositor / subtítulo.
  - Cantidad de sistemas configurables (añadir o quitar sistemas fácilmente).
  - Selector de compases por sistema (4, 5, 6 u 8 compases).
  - Opciones para alternar visibilidad de etiqueta **TAB** y numeración de compases.
- 📱 **Diseño 100% Responsivo**:
  - Interfaz moderna con tema oscuro y controles tipo estudio musical.
  - Adaptable a dispositivos móviles, tablets y monitores de escritorio.
  - Separación limpia y modular en **HTML5**, **CSS3** y **JavaScript**.

## 🚀 Estructura del Proyecto

```
├── index.html     # Estructura principal y controles interactivos
├── test.html      # Plantilla sincronizada
├── style.css      # Sistema de diseño, temas de hoja y reglas de impresión
├── script.js      # Lógica de renderizado dinámico y motor de exportación
└── README.md      # Documentación del proyecto
```

## 🛠️ Tecnologías Utilizadas

- **HTML5 & CSS3** (Vanilla CSS moderno con variables y CSS Grid/Flexbox)
- **JavaScript Moderno (ES6+)**
- [html2pdf.js](https://ekoopmans.github.io/html2pdf.js/) & [html2canvas](https://html2canvas.hertzen.com/) para la generación de PDFs e imágenes
- [Lucide Icons](https://lucide.dev/) para iconografía minimalista
- [Google Fonts (Inter)](https://fonts.google.com/specimen/Inter)

---
Desarrollado con ❤️ para músicos y compositores.
