// Notalarning chastotalar (Hz) jadvali
const noteFrequencies = {
    "C4": 261.63, "C#4": 277.18, "D4": 293.66, "D#4": 311.13,
    "E4": 329.63, "F4": 349.23, "F#4": 369.99, "G4": 392.00,
    "G#4": 415.30, "A4": 440.00, "A#4": 466.16, "B4": 493.88,
    "C5": 523.25
};

// Brauzerning audio tizimini ishga tushiramiz
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playTone(note) {
    if (!audioCtx) audioCtx = new AudioContext();

    // 1. Ovoz generatorini (Oscillator) yaratamiz
    const oscillator = audioCtx.createOscillator();
    // 2. Ovoz balandligini nazorat qiluvchi modul (Gain)
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine'; // Mayin va toza ovoz (sinusoida)
    oscillator.frequency.setValueAtTime(noteFrequencies[note], audioCtx.currentTime);

    // Ovoz birdan taqillab o'chmasligi uchun "silliq so'nish" (Fade out) effekti
    gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime); 
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.8); // 0.8 soniyadan keyin ovoz butkul o'chadi
}

// Elementlarni boshqarish
const keys = document.querySelectorAll('.key');

function handleNotePlay(element) {
    if(!element) return;
    const note = element.getAttribute('data-note');
    playTone(note);
    element.classList.add('active');
    
    // Animatsiyani o'chirish
    setTimeout(() => {
        element.classList.remove('active');
    }, 150);
}

// 1. Sichqoncha orqali chalish
keys.forEach(key => {
    key.addEventListener('mousedown', (e) => {
        e.stopPropagation(); // Qora va oq tugma birga bosilib ketmasligi uchun
        handleNotePlay(key);
    });
});

// 2. Klaviatura orqali chalish
window.addEventListener('keydown', (e) => {
    if (e.repeat) return; // Tugma bosilib turganda ketma-ket chalinib ketishini oldini oladi
    const pressedKey = e.key.toUpperCase();
    const targetKey = document.querySelector(`[data-key="${pressedKey}"]`);
    if (targetKey) {
        handleNotePlay(targetKey);
    }
});