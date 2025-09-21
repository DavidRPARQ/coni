// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "dicen que las flores no dejaban de cantar tu nombre", time: 6 },
  { text: "tu nombre cariño", time: 9 },
  { text: "que las olas de los mares", time: 11 },
  { text: "te hicieron un chal de espuma", time: 13 },
  { text: "de nubes y lirios", time: 17 },
  { text: "y la luna no se convenció", time: 20 },
  { text: "y bajó a mirarte el corazón", time: 24 },
  { text: "y al mirarte dijo que no había visto un sol radiante", time: 28 },
  { text: "más bello que mi bendición", time: 33 },
  { text: "tenerte", time: 35 },
  { text: "besarte", time: 37},
  { text: "andar de la mano contigo", time: 40 },
  { text: "mi cielo", time: 44 },
  { text: "mirarte", time: 45 },
  { text: "decirte un te quiero al oído,", time: 47 },
  { text: "yo te lo digo", time: 50 },
  { text: "qué bendición", time: 52 },
  { text: "dicen que las palmas aplaudían al oir tus pasos", time: 64 },
  { text: "tus pasos, cariño", time: 67 },
  { text: "que los ríos salen de su cauce al contemplar tus ojos", time: 70 },
  { text: "tus ojos divinos", time: 75 },
  { text: "y un lucero no se convenció", time: 77 },
  { text: "y bajó a mirarte el corazón", time: 81 },
  { text: "y al mirarte dijo que no había visto luna llena", time: 86 },
  { text: "más bella que mi CORAZÓN♥ ", time: 92 },
  { text: "Te quiero Coni", time: 95 },
  { text: "y lo dejaré de hacer el día que estas flores perezcan...", time: 98 },
  { text: "Thats mean never.", time: 101 },
  { text: "With love, David.", time: 104 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 4s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);