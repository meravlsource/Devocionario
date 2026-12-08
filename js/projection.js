
// ========================================
// DEVOCIONARIO — PROYECCIÓN
// ========================================

console.log("Devocionario: proyección conectada");

const candleContainer = document.getElementById("candles");
const wordContainer = document.getElementById("words");

let candleCount = 0;

// Memoria textual colectiva

let wordMemory = [];
let wordMemoryTimer = null;

// ========================================
// CREAR UNA NUEVA VELA
// ========================================

function createCandle() {

    candleCount++;

    const candle = document.createElement("div");

    candle.classList.add("candle");


    // Posición horizontal aleatoria

    const x = 10 + Math.random() * 80;


    // Posición vertical aleatoria

    const y = 10 + Math.random() * 45;


    // Altura variable

    const height = 60 + Math.random() * 110;


    // Velocidad del movimiento de la llama

    const flickerSpeed = 1.2 + Math.random() * 2;


    // Aplicar las variaciones

    candle.style.left = `${x}%`;

    candle.style.bottom = `${y}%`;

    candle.style.setProperty(
        "--candle-height",
        `${height}px`
    );

    candle.style.setProperty(
        "--flicker-speed",
        `${flickerSpeed}s`
    );


    // Construir la vela

    candle.innerHTML = `
        <div class="glow"></div>
        <div class="wax"></div>
        <div class="wick"></div>
        <div class="flame"></div>
    `;


    // Incorporar la vela a la proyección

    candleContainer.appendChild(candle);

    console.log("Velas encendidas:", candleCount);
}

// ========================================
// CREAR PALABRAS ESPECTRALES
// ========================================

function createSpectralWords(text) {

    const words = text.trim().split(/\s+/).filter(Boolean);

    words.forEach((word, index) => {

        setTimeout(() => {

            const fragment = document.createElement("span");

            fragment.classList.add("spectral-word");

            fragment.textContent = word;

            // Posición aleatoria

            const x = 15 + Math.random() * 70;

            const y = 10 + Math.random() * 80;

            // Tamaño variable

            const size = 18 + Math.random() * 42;

            // Grado de desenfoque

            const blur = 0.5 + Math.random() * 3;

            // Transparencia

            const opacity = 0.15 + Math.random() * 0.45;

            // Duración de la aparición

            const duration = 18 + Math.random() * 22;

            fragment.style.left = `${x}%`;

            fragment.style.top = `${y}%`;

            fragment.style.fontSize = `${size}px`;

            fragment.style.setProperty(
                "--word-blur",
                `${blur}px`
            );

            fragment.style.setProperty(
                "--word-opacity",
                opacity
            );

            fragment.style.setProperty(
                "--word-duration",
                `${duration}s`
            );

            wordContainer.appendChild(fragment);

            // Eliminar el fragmento cuando desaparezca

            setTimeout(() => {

                fragment.remove();

            }, duration * 1000);

        }, index * 600);

    });
}

// ========================================
// MEMORIA TEXTUAL COLECTIVA
// ========================================

function playWordMemory() {

    if (wordMemory.length > 0) {

        // Elegir entre 1 y 3 palabras de la memoria

        const amount = 1 + Math.floor(Math.random() * 3);

        const selectedWords = [];

        for (let i = 0; i < amount; i++) {

            const index = Math.floor(
                Math.random() * wordMemory.length
            );

            selectedWords.push(wordMemory[index]);
        }

        // Volver a materializar las palabras

        createSpectralWords(selectedWords.join(" "));
    }

    // Esperar entre 4 y 9 segundos

    const nextTime = 4000 + Math.random() * 5000;

    wordMemoryTimer = setTimeout(
        playWordMemory,
        nextTime
    );
}


// INICIAR MEMORIA TEXTUAL

function startWordMemory() {

    if (wordMemoryTimer !== null) {
        return;
    }

    wordMemoryTimer = setTimeout(
        playWordMemory,
        8000
    );

    console.log("Memoria textual colectiva iniciada");
}

// ========================================
// PRUEBA TEMPORAL
// ========================================

document.addEventListener("keydown", (event) => {

    if (event.code === "Space" && !event.repeat) {

        event.preventDefault();

        createCandle();
    }
});

// ========================================
// COMUNICACIÓN CON DEVOCIONARIO
// ========================================

const projectionChannel = new BroadcastChannel("devocionario");

console.log("Canal de comunicación abierto");

projectionChannel.onmessage = (event) => {

    console.log("Mensaje recibido:", event.data);

    const data = event.data;

    // Encender una vela

    if (data.type === "new-participation") {

        createCandle();

        console.log(
            "Nueva participación recibida:",
            data.count
        );
    }

    // Generar palabras espectrales

    if (data.type === "new-words") {

        // Separar las palabras reconocidas

        const newWords = data.text
            .trim()
            .split(/\s+/)
            .filter(Boolean);

        // Incorporarlas a la memoria colectiva

        wordMemory.push(...newWords);

        // Mostrar las palabras nuevas

        createSpectralWords(data.text);

        // Activar la reaparición de palabras

        startWordMemory();

        console.log(
            "Palabras acumuladas:",
            wordMemory.length
        );
    }

}