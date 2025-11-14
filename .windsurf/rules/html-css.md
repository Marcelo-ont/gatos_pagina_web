---
trigger: always_on
---

Requisitos HTML y CSS

Se deben utilizar etiquetas semánticas como:
<header>, <nav>, <main>, <section>, <article>, <footer>, <search>
para estructurar correctamente la página siguiendo las buenas prácticas de accesibilidad y SEO.

El diseño debe implementarse utilizando Flexbox o Grid Layout, aprovechando la paleta de colores derivada del cartel “MICHIS CONTRA HUMANOS”, en la que predominan:

#13324A (azul petróleo oscuro) como fondo principal

#2A4864 (azul medio) para secciones alternativas

#F2C556 (amarillo dorado) para textos destacados, enlaces y botones

#E58A2E (naranja) para estados hover/activo

#F4F4F2 (blanco cálido) y #152B3D (azul oscuro) como colores de texto dependiendo del fondo

Se deben crear media queries para adaptar el diseño a pantallas de dispositivos móviles y tabletas, asegurando que el layout (principalmente basado en grid y flexbox) sea completamente responsive.

Antes de finalizar el proyecto, el archivo index.html debe validarse con el validador oficial del W3C, garantizando un marcado limpio, correcto y accesible.
images/
  - Contiene las imágenes utilizadas en el proyecto.
  - Las imágenes deben ser copiadas desde el directorio mockup y deben incluir elementos como el gato ninja o ilustraciones relacionadas con la estética de la landing.

styles/
  - Contiene los archivos CSS que definen el estilo del proyecto.
  - Aquí se utilizarán las variables de la paleta:
      --brand-primary:  #13324A
      --accent-gold:    #F2C556
      --accent-orange:  #E58A2E
      --text-light:     #F4F4F2
      --text-dark:      #152B3D
    junto con la tipografía basada en:
      - Montserrat (títulos, botones, navegación)
      - Montserrat o Poppins (párrafos y enlaces)

index.html
  - Archivo principal del proyecto.
  - Debe enlazar los estilos ubicados en la carpeta styles/.
  - Debe contener la estructura semántica, incluyendo:
      <header> con el menú de navegación estilizado en azul petróleo (#13324A)
      <main> con secciones claras (#F4E8D4) y oscuras (#1E2D3F)
      <section> para bloques de contenido
      <article> para tarjetas o información individual
      <search> para el buscador ninja
      <footer> con fondo azul oscuro profundo (#0A1A27) y texto claro (#D9DFE4)
