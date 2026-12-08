
// ========================================
// DEVOCIONARIO — PROYECCIÓN
// ========================================

console.log("Devocionario: proyección conectada");

const candleContainer = document.getElementById("candles");

let candleCount = 0;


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

// ========================================
// COMUNICACIÓN CON DEVOCIONARIO
// ========================================

const projectionChannel = new BroadcastChannel("devocionario");

console.log("Canal de comunicación abierto");

projectionChannel.onmessage = (event) => {

    console.log("Mensaje recibido:", event.data);

    const data = event.data;

    if (data.type === "new-participation") {

        createCandle();

        console.log(
            "Nueva participación recibida:",
            data.count
        );
    }
};