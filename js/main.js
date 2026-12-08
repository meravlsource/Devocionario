
// ========================================
// DEVOCIONARIO — CAPTURA DE VOZ
// ========================================

console.log("Devocionario: JavaScript conectado");

// Elementos de la interfaz
const beginButton = document.getElementById("begin-button");
const notice = document.getElementById("notice");
const audioPlayer = document.getElementById("audio-player");

// Variables para administrar la grabación
let mediaRecorder;
let audioChunks = [];
let audioStream;
let audioURL = null;
let recordings = [];
let audioContext;
let globalGain;
let isRecording = false;
let audioGeneration = 0;

// Reconocimiento de voz

let recognition = null;
let recognizedText = "";

// Comunicación con la pantalla de proyección
const projectionChannel = new BroadcastChannel("devocionario");

const effectButton = document.getElementById("effect-button");

// ========================================
// DEVOCIONARIO — RECONOCIMIENTO DE VOZ
// ========================================

function startSpeechRecognition() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

        console.log("Reconocimiento de voz no disponible.");

        return;
    }

    recognizedText = "";

    try {

        recognition = new SpeechRecognition();

        recognition.lang = "es-AR";

        recognition.continuous = true;

        recognition.interimResults = false;

        recognition.onstart = () => {

            console.log("Reconocimiento de voz iniciado");
        };

        recognition.onresult = (event) => {

            for (
                let i = event.resultIndex;
                i < event.results.length;
                i++
            ) {

                if (event.results[i].isFinal) {

                    const transcript =
                        event.results[i][0].transcript;

                    recognizedText += transcript + " ";

                    // Enviar las palabras reconocidas a la proyección

                    projectionChannel.postMessage({
                        type: "new-words",
                        text: transcript
                    });

                    console.log(
                        "Palabras reconocidas:",
                        transcript
                    );
                }
            }
        };

        recognition.onerror = (event) => {

            console.warn(
                "Error de reconocimiento:",
                event.error
            );
        };

        recognition.onend = () => {

            console.log(
                "Texto final:",
                recognizedText
            );
        };

        recognition.start();

    } catch (error) {

        console.warn(
            "No se pudo iniciar el reconocimiento:",
            error
        );
    }
}


// DETENER RECONOCIMIENTO

function stopSpeechRecognition() {

    if (recognition) {

        try {

            recognition.stop();

        } catch (error) {

            console.warn(error);
        }
    }
}

// ========================================
// INICIAR UNA GRABACIÓN
// ========================================

async function startRecording() {

    if (isRecording) {
        return;
    }

    isRecording = true;
    beginButton.disabled = true;

    try {

        await initAudio();

        // Detener el reproductor individual
        audioPlayer.pause();

        // Silenciar las voces colectivas
        stopCollective();

        notice.textContent = "El espacio guarda silencio...";

        // Esperar a que termine el fade out
        await wait(1000);

        // Solicitar acceso al micrófono
        audioStream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        // Crear la grabadora
        mediaRecorder = new MediaRecorder(audioStream);

        // Vaciar los fragmentos de grabaciones anteriores
        audioChunks = [];

        // Guardar los fragmentos de audio recibidos
        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                audioChunks.push(event.data);
            }
        };

        // Cuando termina la grabación
        mediaRecorder.onstop = () => {

            const audioBlob = new Blob(audioChunks, {
                type: mediaRecorder.mimeType
            });

            recordings.push(audioBlob);

            // Encender una nueva vela en la proyección
            projectionChannel.postMessage({
                type: "new-participation",
                count: recordings.length
            });

            console.log("Grabaciones acumuladas:", recordings.length);
            console.log(recordings);

            // Liberar la grabación anterior
            if (audioURL) {
                URL.revokeObjectURL(audioURL);
            }

            // Crear una dirección temporal para el audio
            audioURL = URL.createObjectURL(audioBlob);

            // Mostrar el reproductor
            audioPlayer.src = audioURL;
            audioPlayer.hidden = false;

            notice.textContent = "Tu voz fue escuchada. Podés reproducirla.";

            // Apagar el micrófono
            audioStream.getTracks().forEach((track) => {
                track.stop();
            });

            // Finalizar la participación
            isRecording = false;

            beginButton.disabled = false;

            // Incorporar la nueva voz al murmullo
            startCollective().catch(console.error);

        };

        // Comenzar a grabar
        mediaRecorder.start();

        startSpeechRecognition();

        beginButton.disabled = false;

        beginButton.textContent = "Detener grabación";
        notice.textContent = "Tu voz está siendo escuchada...";

    } catch (error) {

        console.error("Error al acceder al micrófono:", error);

        if (audioStream) {
            audioStream.getTracks().forEach(track => track.stop());
        }

        isRecording = false;
        beginButton.disabled = false;
        beginButton.textContent = "Comenzar";

        notice.textContent = "No se pudo acceder al micrófono.";

        startCollective().catch(console.error);
    }
}


// ========================================
// DETENER LA GRABACIÓN
// ========================================

function stopRecording() {

    if (mediaRecorder && mediaRecorder.state === "recording") {

        beginButton.disabled = true;

        mediaRecorder.stop();

        stopSpeechRecognition();

        beginButton.textContent = "Comenzar";
        notice.textContent = "Procesando tu voz...";
    }
}


// Controlar el botón principal

beginButton.addEventListener("click", () => {

    if (mediaRecorder && mediaRecorder.state === "recording") {

        stopRecording();

    } else {

        startRecording();
    }
});


// ========================================
// DEVOCIONARIO — PROCESAMIENTO SONORO
// ========================================

async function initAudio() {

    if (!audioContext) {

        audioContext = new AudioContext();

        globalGain = audioContext.createGain();
        globalGain.gain.value = 1;

        globalGain.connect(audioContext.destination);
    }

    await audioContext.resume();
}


// ========================================
// CONTROL GENERAL DE VOLUMEN
// ========================================

function fadeVolume(target, duration) {

    if (!globalGain || !audioContext) {
        return;
    }

    const now = audioContext.currentTime;

    globalGain.gain.cancelAndHoldAtTime(now);

    globalGain.gain.linearRampToValueAtTime(
        target,
        now + duration
    );
}


// ========================================
// ESPERA
// ========================================

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


// ========================================
// CREAR REVERBERACIÓN
// ========================================

function createReverb(context) {

    const duration = 4;
    const decay = 3;
    const length = context.sampleRate * duration;

    const impulse = context.createBuffer(
        2, length, context.sampleRate
    );

    for (let channel = 0; channel < 2; channel++) {

        const data = impulse.getChannelData(channel);

        for (let i = 0; i < length; i++) {

            data[i] = (Math.random() * 2 - 1) *
                Math.pow(1 - i / length, decay);
        }
    }

    const reverb = context.createConvolver();

    reverb.buffer = impulse;

    return reverb;
}


// ========================================
// REPRODUCIR VOZ TRANSFORMADA
// ========================================

async function playProcessedVoice(recording = null, collective = false) {

    if (recordings.length === 0) {

        console.log("Todavía no hay grabaciones.");

        return;
    }

    // Crear el motor de audio

    if (isRecording || (collective && !collectivePlaying)) {
        return;
    }

    const generation = audioGeneration;

    await initAudio();

    // Obtener la última grabación

    const lastRecording = recording || recordings[recordings.length - 1];

    // Convertir el audio para poder procesarlo

    const arrayBuffer = await lastRecording.arrayBuffer();

    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

    if (
        isRecording ||
        generation !== audioGeneration ||
        (collective && !collectivePlaying)
    ) {
        return;
    }

    // Crear la fuente sonora

    const source = audioContext.createBufferSource();

    source.buffer = audioBuffer;


    // VELOCIDAD DE REPRODUCCIÓN

    source.playbackRate.value = collective
        ? 0.65 + Math.random() * 0.45
        : 0.85;


    // FILTRO

    const filter = audioContext.createBiquadFilter();

    filter.type = "lowpass";

    filter.frequency.value = collective
        ? 800 + Math.random() * 1600
        : 1800;

    filter.Q.value = 0.7;


    // DELAY

    const delay = audioContext.createDelay();

    delay.delayTime.value = collective
        ? 0.3 + Math.random() * 0.5
        : 0.45;


    // FEEDBACK

    const feedback = audioContext.createGain();

    feedback.gain.value = 0.55;


    // VOLUMEN DEL ECO

    const wetGain = audioContext.createGain();

    wetGain.gain.value = 0.45;


    // REVERBERACIÓN

    const reverb = createReverb(audioContext);

    const reverbGain = audioContext.createGain();

    reverbGain.gain.value = 0.65;


    // VOLUMEN GENERAL

    const masterGain = audioContext.createGain();

    masterGain.gain.value = collective
        ? 0.12 + Math.random() * 0.10
        : 0.4;


    // CONECTAR LOS EFECTOS

    source.connect(filter);


    // Señal directa filtrada

    filter.connect(masterGain);


    // Señal con delay

    filter.connect(delay);

    delay.connect(feedback);

    feedback.connect(delay);

    delay.connect(wetGain);

    wetGain.connect(masterGain);


    // Conectar la reverberación

    filter.connect(reverb);

    delay.connect(reverb);

    reverb.connect(reverbGain);

    reverbGain.connect(masterGain);


    // Salida hacia el volumen general

    masterGain.connect(globalGain);


    // Reproducir

    source.start();


    // Liberar los efectos cuando termine la cola del eco

    source.onended = () => {

        setTimeout(() => {

            source.disconnect();
            filter.disconnect();
            delay.disconnect();
            feedback.disconnect();
            wetGain.disconnect();
            masterGain.disconnect();
            reverb.disconnect();
            reverbGain.disconnect();

        }, 12000);
    };

    console.log("Reproduciendo voz transformada");
}


// ========================================
// BOTÓN DE VOZ TRANSFORMADA
// ========================================

effectButton.addEventListener("click", () => {

    playProcessedVoice().catch(console.error);
});


// ========================================
// VARIABLES DEL MURMULLO COLECTIVO
// ========================================

const collectiveButton = document.getElementById("collective-button");

const stopCollectiveButton = document.getElementById("stop-collective-button");

let collectivePlaying = false;

let collectiveTimer = null;


// ========================================
// DEVOCIONARIO — MURMULLO COLECTIVO
// ========================================

function playCollectiveVoice() {

    if (!collectivePlaying) {
        return;
    }

    if (recordings.length > 0) {

        // Elegir una grabación aleatoria

        const index = Math.floor(
            Math.random() * recordings.length
        );

        const selectedRecording = recordings[index];

        // Reproducir con efectos variables

        playProcessedVoice(selectedRecording, true)
            .catch(console.error);

        console.log("Murmullo: voz", index + 1);
    }

    // Esperar entre 3 y 7 segundos

    const nextTime = 3000 + Math.random() * 4000;

    collectiveTimer = setTimeout(
        playCollectiveVoice,
        nextTime
    );
}


// ========================================
// INICIAR MURMULLO
// ========================================

async function startCollective() {

    if (
        collectivePlaying ||
        isRecording ||
        recordings.length === 0
    ) {
        return;
    }

    await initAudio();

    if (isRecording || collectivePlaying) {
        return;
    }

    collectivePlaying = true;

    fadeVolume(1, 2.5);

    playCollectiveVoice();

    console.log("Murmullo colectivo iniciado");
}


// ========================================
// DETENER MURMULLO
// ========================================

function stopCollective() {

    collectivePlaying = false;

    clearTimeout(collectiveTimer);

    audioGeneration++;

    fadeVolume(0, 0.8);

    console.log("Murmullo colectivo detenido");
}


// ========================================
// BOTONES DE PRUEBA
// ========================================

collectiveButton.addEventListener("click", () => {

    startCollective().catch(console.error);
});

stopCollectiveButton.addEventListener("click", () => {

    stopCollective();
});
