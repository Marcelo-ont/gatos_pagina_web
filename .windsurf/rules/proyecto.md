---
trigger: always_on
---

Mockups

El directorio que contiene los mockups del proyecto es /mockup.
Dentro de esta carpeta se encuentran los archivos de diseño que sirven como referencia visual obligatoria para el desarrollo de las páginas.

Inicio.png corresponde al mockup de la página principal (index.html).

Juego.png corresponde al mockup de la página secundaria dedicada al juego (juego.html).

Todas las imágenes utilizadas en la web deben extraerse directamente desde la carpeta /mockup, incluyendo ilustraciones, gráficos y logotipos relacionados con la estética “Michis Contra Humanos”.

Textos

El contenido textual que debe incluirse en las páginas se encuentra centralizado en el archivo:

textos-web.md

Este archivo contiene todos los textos oficiales publicados en las páginas: sección de inicio, historia del juego, reserva, formularios y descripciones. Los desarrolladores deben utilizar exclusivamente estos textos para garantizar consistencia entre el diseño y los mockups.

Navegador

El navigation bar (nav) debe seguir las siguientes especificaciones:

El logo se sitúa alineado a la izquierda.

Los enlaces del menú se sitúan alineados a la derecha.

El ancho reservado del nav es de 200px, siguiendo el diseño del mockup.

La imagen del logotipo utilizada es logo.png, ubicada dentro del directorio /mockup.

El estilo del nav debe aplicar la paleta y tipografías definidas anteriormente:

Fondo azul petróleo (#13324A)

Texto en color blanco cálido (#F4F4F2) o amarillo dorado (#F2C556)

Tipografía para nav: Montserrat SemiBold en mayúsculas

Página de inicio

El archivo de la página de inicio se denomina index.html y sigue esta estructura:

Nav superior, con el logo a la izquierda y los enlaces de navegación a la derecha, utilizando el ancho definido en el mockup.

Una imagen principal a ancho completo correspondiente a michis_vs_humanos.png, ubicada justo debajo del nav.

Una sección a dos columnas:

Columna izquierda: imagen michis_contra_humanos_packaging_v2.png

Columna derecha: texto Inicio (proveniente de textos-web.md)
Esta sección debe seguir el diseño del mockup y adaptarse a móvil mediante flexbox o grid + media queries.

Una segunda sección a dos columnas:

Columna izquierda:

Texto Reserva

Debajo, imagen llavero_gato_ninja_sin_fondo.png

Columna derecha:

Un formulario de reserva según lo indicado en los textos del proyecto

Footer ubicado al final de la página, aplicando el color de fondo azul profundo (#0A1A27) y texto en tono claro (#D9DFE4).

Página de juego

El archivo de esta página se denomina juego.html y sigue la siguiente estructura visual:

Nav superior, idéntico al utilizado en index.html.

Una imagen principal a ancho completo correspondiente a michis_vs_humanos.png, ubicada justo debajo del nav.

Una sección a dos columnas:

Columna izquierda: imagen michis_contra_humanos_packaging_v2.png

Columna derecha: texto La historia (proveniente de textos-web.md)

Una segunda sección a dos columnas:

Columna izquierda: texto El Juego

Columna derecha: dos imágenes:

carta01.png

carta02.png
Estas imágenes deben mostrarse respetando el diseño del mockup.

Footer al final de la página, utilizando la misma estructura y estilo que en index.html para mantener coherencia visual.