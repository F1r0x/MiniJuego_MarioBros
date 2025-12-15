document.addEventListener('DOMContentLoaded', () => {
    const gameContainer = document.querySelector('.game-container');
    const mario = document.querySelector('.mario');
    const timerElement = document.querySelector('.timer');
    const images = [
      'mario-standing.png',
      'mario-walking1.png',
      'mario-walking2.png',
      'mario-walking3.png',
    ];
  
    let position = 0; // Posición horizontal de Mario
    let frame = 0; // Frame actual para la animación
    let moving = false; // Estado de movimiento
    let direction = 'right'; // Dirección actual ('right' o 'left')
    let gameOver = false; // Estado del juego
    let timeLeft = 60; // Tiempo restante en segundos
    let blockFallSpeed = 10; // Velocidad inicial de caída
    let blockInterval = 500; // Intervalo inicial entre bloques
  
    // Mostrar mensaje de "Has perdido"
    function showGameOverMessage() {
      const message = document.createElement('div');
      message.textContent = 'Has perdido';
      message.style.position = 'absolute';
      message.style.top = '50%';
      message.style.left = '50%';
      message.style.transform = 'translate(-50%, -50%)';
      message.style.fontSize = '3rem';
      message.style.color = 'red';
      message.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
      message.style.padding = '20px';
      message.style.borderRadius = '10px';
      gameContainer.appendChild(message);
    }
  
    // Actualizar el temporizador
    function updateTimer() {
      if (gameOver) return;
  
      if (timeLeft > 0) {
        timeLeft--;
        const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
        const seconds = String(timeLeft % 60).padStart(2, '0');
        timerElement.textContent = `${minutes}:${seconds}`;
  
        // Aumentar la dificultad a medida que pasa el tiempo
        if (timeLeft % 10 === 0) { // Cada 10 segundos
          blockFallSpeed += 5; // Incrementa la velocidad de caída
          blockInterval = Math.max(200, blockInterval - 100); // Reduce el intervalo entre bloques (límite mínimo de 200 ms)
        }
      } else {
        gameOver = true;
        showGameOverMessage();
      }
    }
  
    setInterval(updateTimer, 1000); // Actualiza el temporizador cada segundo
  
    // Movimiento de Mario
    document.addEventListener('keydown', (e) => {
      if (!gameOver) {
        if (e.key === 'ArrowRight') {
          moving = true;
          direction = 'right';
          mario.classList.remove('left'); // Asegúrate de que no esté reflejado
        } else if (e.key === 'ArrowLeft') {
          moving = true;
          direction = 'left';
          mario.classList.add('left'); // Refleja la imagen hacia la izquierda
        }
      }
    });
  
    document.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        moving = false;
        mario.style.backgroundImage = `url('${images[0]}')`; // Regresa a la posición parado
      }
    });
  
    function moveMario() {
      if (!gameOver && moving) {
        if (direction === 'right') {
          position += 5; // Mueve hacia la derecha
        } else if (direction === 'left') {
          position -= 5; // Mueve hacia la izquierda
        }
  
        mario.style.left = `${position}px`;
  
        // Actualiza el frame de la animación
        frame = (frame + 1) % 3 + 1; // Cicla entre 1, 2 y 3
        mario.style.backgroundImage = `url('${images[frame]}')`;
      }
  
      requestAnimationFrame(moveMario); // Llama a la función en cada frame
    }
  
    moveMario();
  
    // Generar bloques que caen
    function createBlock() {
      if (gameOver) return;
  
      const block = document.createElement('img');
      block.src = 'bloque.png'; // Imagen inicial del bloque
      block.classList.add('block');
      block.style.position = 'absolute';
      block.style.width = '50px';
      block.style.height = '50px';
      block.style.left = `${Math.random() * window.innerWidth}px`; // Posición horizontal aleatoria
      gameContainer.appendChild(block);
  
      let blockTop = 0;
  
      function fall() {
        if (gameOver) return;
  
        blockTop += blockFallSpeed; // Ajusta la velocidad de caída
        block.style.top = `${blockTop}px`;
  
        // Detectar colisión con Mario
        const marioRect = mario.getBoundingClientRect();
        const blockRect = block.getBoundingClientRect();
  
        if (
          blockRect.left < marioRect.right &&
          blockRect.right > marioRect.left &&
          blockRect.top < marioRect.bottom &&
          blockRect.bottom > marioRect.top
        ) {
          gameOver = true;
          block.src = 'bloque-roto.png'; // Cambia la imagen a bloque-roto.png
          showGameOverMessage();
          return;
        }
  
        // Eliminar el bloque si sale de la pantalla
        if (blockTop > window.innerHeight) {
          block.remove();
        } else {
          requestAnimationFrame(fall);
        }
      }
  
      fall();
    }
  
    // Crear bloques de forma periódica con dificultad dinámica
    let blockCreationInterval = setInterval(createBlock, blockInterval);
  
    function updateBlockCreationInterval() {
      clearInterval(blockCreationInterval);
      blockCreationInterval = setInterval(createBlock, blockInterval);
    }
  
    setInterval(updateBlockCreationInterval, 9999); // Actualiza la frecuencia de creación de bloques
  });
  