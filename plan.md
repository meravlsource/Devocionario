Plan de desarrollo — Devocionario

1. Idea general

Devocionario es una obra de arte electrónico e instalación web interactiva que explora las relaciones entre tecnología, ritualidad, escucha y memoria colectiva.

La propuesta consiste en construir un espacio digital de participación en el que cada persona pueda realizar una ofrenda mediante su voz. Puede tratarse de un deseo, un pedido, un recuerdo, una promesa o un agradecimiento.

Cada intervención individual se incorpora a una experiencia colectiva: la voz se transforma en una huella sonora y se representa visualmente mediante una vela encendida.

La obra busca generar una experiencia de escucha e invocación colectiva, en la que las participaciones individuales se integren progresivamente en una composición común.

2. Experiencia e instalación

La instalación contempla tres espacios diferenciados:

Interfaz de participación: una pantalla desde la cual el público podrá grabar su voz. Su diseño visual toma como referencia los antiguos misales y libros devocionales, con una estética de página impresa, tipografías góticas, ornamentos y grabados.

Proyección de velas: cada participación dará lugar a una nueva vela encendida. Las velas funcionarán como representaciones visuales de las presencias individuales que forman parte del ritual.

Proyección sonora y textual: las voces grabadas serán reproducidas y transformadas mediante distintos procesos de audio. En paralelo, aparecerán fragmentos de texto que se superpondrán y perderán legibilidad progresivamente.

La intención es que las voces puedan conservar inicialmente algunos rasgos reconocibles, pero que mediante su transformación y acumulación se integren en un murmullo espiritual digital.

La instalación contempla el uso de una computadora, una pantalla para la participación, proyectores y parlantes.

3. Diseño de la solución técnica

Se propone desarrollar una aplicación web utilizando tecnologías del lado del cliente.

Interfaz

HTML para organizar la estructura de la página.

CSS para desarrollar la identidad visual, la composición y las animaciones.

JavaScript para gestionar las interacciones y coordinar las distintas partes de la experiencia.

Captura de voz

Se prevé utilizar la API MediaRecorder del navegador para permitir la grabación de audio desde un micrófono.

La interfaz deberá solicitar autorización para acceder al micrófono y permitir iniciar y finalizar una grabación.

Procesamiento sonoro

Se propone utilizar Web Audio API para transformar las grabaciones mediante efectos y procesos como:

Eco y reverberación.

Filtros de frecuencia.

Repeticiones y fragmentación.

Superposición de distintas voces.

Procesamiento granular o técnicas de fragmentación sonora.

El objetivo es construir una composición colectiva a partir de las participaciones individuales.

Representación visual

Mediante JavaScript y CSS se desarrollará un sistema de velas que permita incorporar una nueva presencia visual por cada participación.

También se explorará la generación de textos fragmentados, superpuestos y progresivamente difusos, vinculados con las voces y su transformación sonora.

4. Decisiones técnicas y conceptuales

Separar la pantalla de participación de las dos proyecciones para diferenciar el espacio de interacción del espacio de contemplación.

Mantener las participaciones anónimas, sin mostrar nombres ni información personal.

Trabajar con una estética contrastante: una interfaz de participación inspirada en libros devocionales antiguos y proyecciones de fondo oscuro.

Evitar que las voces permanezcan necesariamente identificables de forma individual; su transformación permitirá construir una experiencia colectiva.

Comenzar con un prototipo simple y avanzar por etapas, probando cada funcionalidad antes de integrarla a la instalación completa.

En la primera etapa de pruebas, trabajar con participaciones temporales y sin almacenamiento permanente de las grabaciones.

5. Etapas de desarrollo

Etapa 1 — Estructura y diseño de la interfaz

Crear la estructura inicial del proyecto.

Desarrollar la estructura HTML de la página de participación.

Diseñar la identidad visual con CSS.

Incorporar tipografías, imágenes y ornamentos.

Ajustar la interfaz para distintos tamaños de pantalla.

Etapa 2 — Captura de voz

Solicitar acceso al micrófono.

Implementar la grabación mediante MediaRecorder.

Incorporar controles para iniciar y finalizar la grabación.

Realizar pruebas de captura y reproducción.

Etapa 3 — Procesamiento sonoro

Explorar Web Audio API.

Implementar una primera cadena de efectos.

Experimentar con eco, reverberación, filtros y repeticiones.

Probar la superposición de distintas grabaciones.

Etapa 4 — Representación visual de las participaciones

Crear la animación de una vela.

Generar una nueva vela por cada participación.

Explorar la representación visual de las voces mediante fragmentos de texto.

Vincular los elementos visuales con la experiencia sonora.

Etapa 5 — Composición colectiva

Integrar las distintas participaciones en una composición sonora.

Explorar la acumulación y transformación progresiva de las voces.

Definir cómo se incorporan y permanecen las nuevas participaciones.

Evaluar alternativas de almacenamiento y persistencia de los datos.

Etapa 6 — Pruebas de instalación

Probar la interfaz en una pantalla independiente.

Probar la proyección de velas.

Probar la proyección de textos y voces.

Ajustar niveles de sonido, tiempos y comportamiento visual.

Evaluar el funcionamiento conjunto de la instalación.

6. Estado y próximos pasos

El primer avance consiste en el desarrollo de la interfaz de participación y la definición de la estructura general del proyecto.

La siguiente etapa será implementar la captura de voz y realizar una primera prueba técnica con MediaRecorder. A partir de esa prueba se comenzará a explorar el procesamiento sonoro y la relación entre las participaciones y su representación visual.

El desarrollo se plantea de manera progresiva, priorizando pruebas pequeñas que permitan evaluar las posibilidades técnicas y expresivas de la propuesta.