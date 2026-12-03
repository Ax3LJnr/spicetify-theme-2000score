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

  // Controla la opacidad máxima deseada (0.55 para mantener legibilidad)
  const OPACIDAD_MAXIMA = "0.55";
  let indiceActual = -1;
  let usandoCapaA = true;

  const imgPreload = new Image();

  function cambiarImagenAleatoria() {
    if (!imagenes.length) return;

    let nuevoIndice;
    do {
      nuevoIndice = Math.floor(Math.random() * imagenes.length);
    } while (nuevoIndice === indiceActual && imagenes.length > 1);

    indiceActual = nuevoIndice;
    const urlSeleccionada = imagenes[indiceActual];

    imgPreload.onload = () => {
      const root = document.documentElement.style;

      if (usandoCapaA) {
        // Carga en Capa A y la hace visible mientras desvanece Capa B
        root.setProperty("--cyber-bg-a", `url("${urlSeleccionada}")`);
        root.setProperty("--cyber-opacity-a", OPACIDAD_MAXIMA);
        root.setProperty("--cyber-opacity-b", "0");
      } else {
        // Carga en Capa B y la hace visible mientras desvanece Capa A
        root.setProperty("--cyber-bg-b", `url("${urlSeleccionada}")`);
        root.setProperty("--cyber-opacity-b", OPACIDAD_MAXIMA);
        root.setProperty("--cyber-opacity-a", "0");
      }

      usandoCapaA = !usandoCapaA;
    };

    imgPreload.src = urlSeleccionada;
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