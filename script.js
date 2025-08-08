function responder(respuesta) {
  const resultado = document.getElementById('resultado');
  const opciones = document.getElementById('opciones');
  const pregunta = document.getElementById('pregunta');

  // Lista de imágenes tristes para mostrar aleatoriamente
  const imagenesTristes = [
    "imagenes/bebe.jpg",
    "imagenes/bebe2.jpeg",
    "imagenes/bebe4.jpeg"
  ];

  // Ocultamos la pregunta y opciones siempre
  pregunta.style.display = 'none';
  resultado.innerHTML = '';
  opciones.style.display = 'none';

  if (respuesta === 'si') {
    resultado.innerHTML = `
      <h2>¡Yay! 💕</h2>
      <p>¡Esta respuesta es para siempre. 💖!</p>
      <img src="imagenes/nosotros.jpg" class="meme" alt="Foto feliz">
      <div style="font-size: 3em;">🎉💖🎊</div>
    `;

    // Lanzar confetti durante 3 segundos
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  } else {
    // Elegimos una imagen aleatoria para el "No"
    const imgAleatoria = imagenesTristes[Math.floor(Math.random() * imagenesTristes.length)];

    resultado.innerHTML = `
      <h2>¿En serio dijiste que no? 😭</h2>
      <img src="${imgAleatoria}" class="meme" alt="Meme triste">
      <br>
      <button onclick="reiniciar()" class="btn si">¿Segura? Cambia tu respuesta 🙏</button>
    `;
  }
}

function reiniciar() {
  document.getElementById('resultado').innerHTML = '';
  document.getElementById('opciones').style.display = 'block';
  document.getElementById('pregunta').style.display = 'block'; // volvemos a mostrar la pregunta
}
