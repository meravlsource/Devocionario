# Plan de desarrollo — Devocionario

## 1. Descripción general

**Devocionario** es una obra de arte electrónico e instalación web interactiva que explora las relaciones entre tecnología, ritualidad, escucha y memoria colectiva.

La propuesta consiste en construir un espacio digital de participación en el que cada persona pueda realizar una ofrenda mediante su voz. Puede tratarse de un deseo, un pedido, un recuerdo, una promesa o un agradecimiento.

Cada intervención individual se incorpora a una experiencia colectiva: la voz se transforma en una huella sonora y se representa visualmente mediante una vela encendida.

La obra busca generar una experiencia de escucha e invocación colectiva, en la que las participaciones individuales se integren progresivamente en una composición común. La tecnología funciona como mediadora de un ritual contemporáneo: las voces pierden gradualmente su individualidad para formar parte de una presencia colectiva.

## 2. Experiencia e instalación

La instalación contempla tres espacios diferenciados:

### 2.1. Interfaz de participación

Una pantalla independiente desde la cual el público podrá realizar su participación mediante una grabación de voz.

Su diseño visual toma como referencia los antiguos misales y libros devocionales, con una estética de página impresa, tipografías góticas, ornamentos y grabados.

Esta interfaz funciona como un espacio de interacción íntimo, separado de las proyecciones principales.

### 2.2. Proyección de velas

Cada participación dará lugar a una nueva vela encendida. Las velas funcionarán como representaciones visuales de las presencias individuales que forman parte del ritual.

La proyección tendrá fondo oscuro y permitirá observar la acumulación progresiva de las velas.

### 2.3. Proyección sonora y textual

Las voces grabadas serán reproducidas y transformadas mediante distintos procesos de audio. En paralelo, aparecerán fragmentos de texto que se superpondrán y perderán legibilidad progresivamente.

La intención es que las voces puedan conservar inicialmente algunos rasgos reconocibles, pero que mediante su transformación, fragmentación y acumulación se integren en un murmullo espiritual digital.

La relación entre las voces y los textos proyectados todavía debe definirse técnicamente.

### 2.4. Disposición técnica

La instalación contempla el uso de:

- Una computadora para ejecutar la aplicación.
- Una pantalla independiente para la participación.
- Un proyector para la visualización de las velas.
- Un proyector para la visualización textual.
- Uno o más parlantes para la reproducción sonora.
- Un micrófono para la captura de voz.

La disposición definitiva de las pantallas, proyectores y salidas de audio se evaluará durante las pruebas de instalación.

---

## 3. Arquitectura general del sistema

Se propone desarrollar una aplicación web del lado del cliente, utilizando HTML, CSS y JavaScript.

El sistema se organiza conceptualmente en cuatro componentes principales:

1. **Interfaz de participación:** permite iniciar y finalizar una grabación de voz.
2. **Captura y gestión de audio:** recibe la señal del micrófono y administra las grabaciones.
3. **Procesamiento y reproducción sonora:** transforma las voces y permite integrarlas en una composición colectiva.
4. **Representación visual:** genera las velas y los elementos textuales asociados a las participaciones.

Estos componentes deberán comunicarse entre sí para coordinar la incorporación de cada nueva participación.

### 3.1. Esquema del flujo general

```text
PARTICIPANTE
     |
     v
INTERFAZ DE PARTICIPACIÓN
     |
     v
CAPTURA DE VOZ
(MediaRecorder)
     |
     v
GESTIÓN DE LA GRABACIÓN
     |
     +-----------------------+
     |                       |
     v                       v
PROCESAMIENTO SONORO    REPRESENTACIÓN VISUAL
(Web Audio API)         (JavaScript / CSS)
     |                       |
     v                       +-----------> PROYECCIÓN DE VELAS
PROYECCIÓN SONORA Y TEXTUAL
```

El esquema representa el funcionamiento previsto. La conexión entre los componentes y el comportamiento de las proyecciones se implementarán y probarán progresivamente.

### 3.2. Entorno de ejecución

La aplicación se desarrollará inicialmente para ejecutarse en un navegador web de escritorio.

Durante el desarrollo se utilizará un servidor local para realizar las pruebas. Para la instalación será necesario evaluar el acceso al micrófono, la reproducción de audio y la visualización simultánea en las distintas pantallas.

El acceso al micrófono requiere autorización del navegador y un contexto seguro, como `localhost` durante el desarrollo o HTTPS en el entorno de publicación.

---

## 4. Tecnologías y herramientas

### 4.1. Interfaz y estructura

- **HTML5:** estructura y organización de los elementos de la interfaz.
- **CSS3:** identidad visual, composición, tipografías, animaciones y adaptación a distintos tamaños de pantalla.
- **JavaScript:** gestión de interacciones, captura de audio y coordinación de los componentes de la obra.

### 4.2. Captura de audio

Se utilizará la API `MediaRecorder` del navegador para capturar la voz mediante un micrófono.

Funciones previstas:

- Solicitar autorización para acceder al micrófono.
- Iniciar y finalizar una grabación.
- Obtener el audio grabado como un objeto `Blob`.
- Permitir reproducir y verificar la grabación durante las pruebas.

Se evaluarán los formatos de audio disponibles según el navegador utilizado.

### 4.3. Procesamiento sonoro

Se propone utilizar **Web Audio API** para transformar las grabaciones y construir una composición colectiva.

Se explorarán los siguientes procesos:

- Eco y reverberación.
- Filtros de frecuencia.
- Repeticiones y fragmentación.
- Distorsión y alteraciones tímbricas.
- Superposición de distintas voces.
- Procesamiento granular o técnicas de fragmentación sonora.

El objetivo es construir una composición en transformación continua a partir de las participaciones individuales.

Los efectos y parámetros definitivos se determinarán mediante experimentación sonora.

### 4.4. Representación visual

Se utilizará JavaScript y CSS para desarrollar los sistemas visuales de la instalación.

**Sistema de velas:**
- Crear una representación visual de una vela encendida.
- Generar una nueva vela por cada participación.
- Acumular las velas en la proyección.
- Explorar variaciones de luz, movimiento y comportamiento.

**Sistema textual:**
- Incorporar fragmentos de texto asociados a las participaciones.
- Superponer y fragmentar los elementos textuales.
- Explorar variaciones de opacidad, escala, posición y desenfoque.
- Relacionar el comportamiento visual con la actividad sonora.

La tecnología específica para las animaciones y la generación de imágenes se definirá durante la etapa de prototipado.

---

## 5. Organización de los datos y flujo de una participación

### 5.1. Recorrido de una participación

El funcionamiento previsto para cada intervención es el siguiente:

1. Una persona accede a la interfaz de participación.
2. Autoriza el uso del micrófono.
3. Graba su voz y finaliza la grabación.
4. La aplicación recibe y administra el audio capturado.
5. La grabación se incorpora al sistema de procesamiento sonoro.
6. Se genera una nueva representación visual mediante una vela.
7. El contenido sonoro y visual se integra a las proyecciones de la instalación.

### 5.2. Modelo de datos inicial

Para organizar las participaciones se propone utilizar una estructura de datos en JavaScript.

Cada participación podrá contar conceptualmente con los siguientes atributos:

| Campo | Descripción |
|---|---|
| `id` | Identificador interno de la participación. |
| `audio` | Referencia al audio grabado. |
| `text` | Fragmento textual asociado, si corresponde. |
| `candle` | Información necesaria para generar la vela. |

Esta estructura es una propuesta inicial y podrá modificarse según las necesidades de implementación.

### 5.3. Almacenamiento y privacidad

En la primera etapa se trabajará con participaciones temporales, gestionadas durante la ejecución de la aplicación y sin almacenamiento permanente de las grabaciones.

Las participaciones serán anónimas. No se mostrarán nombres ni información personal en las proyecciones.

Se deberá evaluar cómo conservar las participaciones durante la experiencia y qué sucede con ellas al reiniciar la aplicación o finalizar la instalación.

---

## 6. Organización del código

La estructura actual del proyecto es:

```text
Devocionario/
│
├── index.html
├── style.css
├── js/
│   └── main.js
│
├── assets/
│   └── images/
│       ├── ornament-bottom.svg
│       ├── ornament-star.svg
│       ├── ornament-symbol.svg
│       └── praying-girl.jpg
│
├── README.md
├── plan.md
└── .gitignore
```

### Responsabilidades actuales

- `index.html`: estructura de la interfaz de participación.
- `style.css`: estilos, composición visual y tipografías.
- `js/main.js`: punto de entrada para la lógica de interacción y las futuras funcionalidades.
- `assets/images/`: imágenes, grabados y ornamentos utilizados en la interfaz.
- `README.md`: presentación y descripción general del proyecto.
- `PLAN.md`: documentación conceptual y técnica del desarrollo.
- `.gitignore`: archivos y directorios excluidos del seguimiento de Git.

A medida que se incorporen nuevas funcionalidades, se evaluará la separación del código en módulos específicos para la captura de audio, el procesamiento sonoro y las proyecciones.

---

## 7. Decisiones técnicas y conceptuales

- Separar la pantalla de participación de las dos proyecciones para diferenciar el espacio de interacción del espacio de contemplación.
- Mantener las participaciones anónimas, sin mostrar nombres ni información personal.
- Trabajar con una estética contrastante: una interfaz inspirada en libros devocionales antiguos y proyecciones de fondo oscuro.
- Evitar que las voces permanezcan necesariamente identificables de forma individual; su transformación permitirá construir una experiencia colectiva.
- Comenzar con un prototipo simple y avanzar por etapas, probando cada funcionalidad antes de integrarla a la instalación completa.
- Priorizar tecnologías web nativas antes de incorporar dependencias externas.
- Trabajar inicialmente con participaciones temporales y sin almacenamiento permanente de las grabaciones.
- Mantener separadas las funciones de captura, procesamiento y representación visual para facilitar su desarrollo y prueba.

---

## 8. Etapas de desarrollo

### Etapa 1 — Estructura y diseño de la interfaz

- [x] Crear la estructura inicial del proyecto.
- [x] Desarrollar la estructura HTML de la página de participación.
- [x] Diseñar la identidad visual con CSS.
- [x] Incorporar tipografías, imágenes y ornamentos.
- [ ] Ajustar la interfaz para distintos tamaños de pantalla.

**Estado:** primera versión de la interfaz desarrollada.

### Etapa 2 — Captura de voz

- [ ] Solicitar acceso al micrófono.
- [ ] Implementar la grabación mediante `MediaRecorder`.
- [ ] Incorporar controles para iniciar y finalizar la grabación.
- [ ] Obtener y administrar el audio grabado.
- [ ] Realizar pruebas de captura y reproducción.

### Etapa 3 — Procesamiento sonoro

- [ ] Explorar Web Audio API.
- [ ] Implementar una primera cadena de procesamiento.
- [ ] Experimentar con eco, reverberación, filtros y repeticiones.
- [ ] Probar la fragmentación y superposición de distintas grabaciones.
- [ ] Evaluar el comportamiento de la composición colectiva.

### Etapa 4 — Representación visual

- [ ] Crear la animación de una vela.
- [ ] Generar una nueva vela por cada participación.
- [ ] Desarrollar la proyección de velas.
- [ ] Explorar la representación visual de las voces mediante fragmentos de texto.
- [ ] Desarrollar la proyección textual.
- [ ] Vincular los elementos visuales con la experiencia sonora.

### Etapa 5 — Integración de la experiencia colectiva

- [ ] Integrar las participaciones en una composición sonora.
- [ ] Explorar la acumulación y transformación progresiva de las voces.
- [ ] Definir cómo se incorporan y permanecen las nuevas participaciones.
- [ ] Coordinar el comportamiento de ambas proyecciones.
- [ ] Evaluar alternativas de almacenamiento y persistencia de los datos.

### Etapa 6 — Pruebas de instalación

- [ ] Probar la interfaz en una pantalla independiente.
- [ ] Probar la proyección de velas.
- [ ] Probar la proyección de textos y voces.
- [ ] Ajustar niveles de sonido, tiempos y comportamiento visual.
- [ ] Evaluar el funcionamiento conjunto de la instalación.

---

## 9. Criterios de funcionamiento y pruebas

Durante el desarrollo se utilizarán pruebas progresivas para verificar el funcionamiento de cada componente.

**Interfaz y captura:**
- La aplicación debe solicitar autorización antes de acceder al micrófono.
- La persona debe poder iniciar y finalizar una grabación.
- La grabación debe poder obtenerse y reproducirse correctamente.

**Procesamiento sonoro:**
- El audio debe poder reproducirse mediante Web Audio API.
- Los efectos deben poder aplicarse y modificarse.
- La incorporación de nuevas grabaciones no debe interrumpir inesperadamente la reproducción.

**Representación visual:**
- Cada participación debe generar una nueva vela.
- Las velas deben permanecer visibles durante la experiencia.
- Los fragmentos textuales deben poder acumularse y transformarse.

**Instalación:**
- La interfaz de participación debe funcionar de manera independiente de las proyecciones.
- Las dos proyecciones deben poder ejecutarse simultáneamente.
- El sistema debe mantener una relación coordinada entre las participaciones, el sonido y la imagen.

Estos criterios podrán ampliarse y ajustarse a medida que se realicen las primeras pruebas.

---

## 10. Estado actual y próximos pasos

El proyecto se encuentra en una primera etapa de desarrollo. Actualmente cuenta con la estructura inicial de archivos, la interfaz de participación y una primera definición de su organización conceptual y técnica.

Todavía no se encuentran implementadas las funcionalidades de captura de voz, procesamiento sonoro, generación de velas ni proyecciones.

Los próximos pasos consisten en:

1. Implementar una primera prueba de captura de voz mediante `MediaRecorder`.
2. Verificar la obtención y reproducción de las grabaciones.
3. Explorar el procesamiento básico del audio mediante Web Audio API.
4. Desarrollar un primer prototipo de generación visual de velas.

El desarrollo se plantea de manera progresiva, priorizando pruebas pequeñas que permitan evaluar las posibilidades técnicas y expresivas de la propuesta.