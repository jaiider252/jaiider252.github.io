const mensajes = [
    "“Solo quería aclarar que mi intención siempre fue buena. 💕",
    "Perdón si me expresé mal en algún momento.✨ ",
    "Me agrada tu forma de ser y valoro la amistad.” 🌙",
    "Tal vez no sea perfecto, pero cada palabra aquí es sincera,💖",
    "y cada pensamiento lleva un poquito de ti.”🌹"
];

let indice = 0;

function cambiarMensaje() {
    indice = (indice + 1) % mensajes.length;
    document.getElementById("mensaje").textContent = mensajes[indice];
}
