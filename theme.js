(function CyberRandomBackground() {
  // 1. Pega aquí las URLs directas de tus imágenes alojadas en GitHub, Catbox o Imgur
  const imagenes = [
    "https://github.com/Ax3LJnr/spicetify-theme-2000score/blob/main/assets/edit-c-c.jpeg?raw=true",
    "https://github.com/Ax3LJnr/spicetify-theme-2000score/blob/main/assets/eri_prueba.jpeg?raw=true",
    "https://github.com/Ax3LJnr/spicetify-theme-2000score/blob/main/assets/kurapi_1.jpeg?raw=true",
    "https://github.com/Ax3LJnr/spicetify-theme-2000score/blob/main/assets/malenia_pfp_0.jpeg?raw=true",
    "https://github.com/Ax3LJnr/spicetify-theme-2000score/blob/main/assets/teresa5_claymore.jpg?raw=true",
    "https://github.com/Ax3LJnr/spicetify-theme-2000score/blob/main/assets/yoru_portada_0.jpeg?raw=true"
  ];

  let indiceActual = -1;

  function cambiarImagenAleatoria() {
    if (!imagenes.length) return;

    // Evita repetir la misma imagen dos veces seguidas si hay más de una
    let nuevoIndice;
    do {
      nuevoIndice = Math.floor(Math.random() * imagenes.length);
    } while (nuevoIndice === indiceActual && imagenes.length > 1);

    indiceActual = nuevoIndice;
    const urlSeleccionada = imagenes[indiceActual];

    // Precarga la imagen en memoria antes de mostrarla para evitar parpadeos
    const imgPreload = new Image();
    imgPreload.src = urlSeleccionada;
    imgPreload.onload = () => {
      document.documentElement.style.setProperty(
        "--cyber-bg-image",
        `url("${urlSeleccionada}")`
      );
    };
  }

  // Espera a que la API de Spicetify esté lista
  function iniciar() {
    if (!window.Spicetify || !Spicetify.Platform?.History) {
      setTimeout(iniciar, 200);
      return;
    }

    // Cambia la imagen al iniciar Spotify
    cambiarImagenAleatoria();

    // Cambia la imagen cada vez que navegas a otra playlist, álbum o sección
    Spicetify.Platform.History.listen(() => {
      cambiarImagenAleatoria();
    });
  }

  iniciar();
})();