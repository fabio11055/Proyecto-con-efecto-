// Lista completa de basuras
const basuras = [
    // Orgánicos
    { nombre: 'Restos de comida', tipo: 'organico', emoji: '🍖' },
    { nombre: 'Cáscaras de frutas', tipo: 'organico', emoji: '🍌' },
    { nombre: 'Cáscaras de verduras', tipo: 'organico', emoji: '🥕' },
    { nombre: 'Hojas secas', tipo: 'organico', emoji: '🍂' },
    { nombre: 'Ramas', tipo: 'organico', emoji: '🌿' },
    { nombre: 'Flores marchitas', tipo: 'organico', emoji: '🌸' },
    { nombre: 'Restos de café', tipo: 'organico', emoji: '☕' },
    { nombre: 'Restos de té', tipo: 'organico', emoji: '🍵' },
    
    // Reciclables
    { nombre: 'Papel limpio', tipo: 'reciclable', emoji: '📄' },
    { nombre: 'Cartón limpio', tipo: 'reciclable', emoji: '📦' },
    { nombre: 'Botella plástica', tipo: 'reciclable', emoji: '🍾' },
    { nombre: 'Envase PET', tipo: 'reciclable', emoji: '🧴' },
    { nombre: 'Lata de aluminio', tipo: 'reciclable', emoji: '🥫' },
    { nombre: 'Vidrio limpio', tipo: 'reciclable', emoji: '🍶' },
    { nombre: 'Envase tetra pak', tipo: 'reciclable', emoji: '🧃' },
    
    // No reciclables
    { nombre: 'Papel higiénico usado', tipo: 'no-reciclable', emoji: '🧻' },
    { nombre: 'Servilletas usadas', tipo: 'no-reciclable', emoji: '🧻' },
    { nombre: 'Colillas de cigarrillo', tipo: 'no-reciclable', emoji: '🚬' },
    { nombre: 'Empaques con grasa', tipo: 'no-reciclable', emoji: '🍕' },
    { nombre: 'Empaques contaminados', tipo: 'no-reciclable', emoji: '🍔' },
    { nombre: 'Toallas sanitarias', tipo: 'no-reciclable', emoji: '🩹' },
    { nombre: 'Pañales', tipo: 'no-reciclable', emoji: '🍼' },
    { nombre: 'Icopor sucio', tipo: 'no-reciclable', emoji: '📦' }
];

// Variables del juego
let puntos = 0;
let errores = 0;
let basuraActual = null;
let juegoTerminado = false;

// Iniciar el juego
function iniciarJuego() {
    puntos = 0;
    errores = 0;
    juegoTerminado = false;
    actualizarPuntuacion();
    generarNuevaBasura();
}

// Generar nueva basura
function generarNuevaBasura() {
    const indiceAleatorio = Math.floor(Math.random() * basuras.length);
    basuraActual = basuras[indiceAleatorio];
    
    document.getElementById('emoji-basura').textContent = basuraActual.emoji;
    document.getElementById('nombre-basura').textContent = basuraActual.nombre;
    document.getElementById('mensaje').className = 'mensaje oculto';
    
    // Reiniciar animación
    const basuraDiv = document.getElementById('basura-actual');
    basuraDiv.style.animation = 'none';
    setTimeout(() => {
        basuraDiv.style.animation = 'entrada 0.6s ease-out';
    }, 10);
}

// Verificar respuesta
function verificarRespuesta(canecaSeleccionada) {
    if (juegoTerminado) return;
    
    const mensaje = document.getElementById('mensaje');
    const basuraDiv = document.getElementById('basura-actual');
    
    if (basuraActual.tipo === canecaSeleccionada) {
        // Respuesta correcta
        puntos += 10;
        mensaje.textContent = '¡Excelente! 🎉';
        mensaje.className = 'mensaje correcto';
        
        // Mostrar caritas felices
        mostrarCarasFelices();
        
        setTimeout(() => {
            generarNuevaBasura();
        }, 1500);
    } else {
        // Respuesta incorrecta
        errores++;
        mensaje.textContent = '¡Ups! Intenta de nuevo 😢';
        mensaje.className = 'mensaje incorrecto';
        
        // Mostrar caras tristes
        mostrarCarasTriste();
        
        // Animar basura desapareciendo
        basuraDiv.classList.add('desaparecer');
        setTimeout(() => {
            basuraDiv.classList.remove('desaparecer');
            generarNuevaBasura();
        }, 800);
        
        if (errores >= 3) {
            juegoTerminado = true;
            setTimeout(() => {
                mostrarPantallaFinal();
            }, 1500);
        }
    }
    
    actualizarPuntuacion();
}

// Mostrar caras tristes cuando se equivoca
function mostrarCarasTriste() {
    const contenedor = document.getElementById('caras-tristes');
    contenedor.classList.remove('oculto');
    
    // Crear múltiples caras tristes
    for (let i = 0; i < 15; i++) {
        const cara = document.createElement('div');
        cara.className = 'cara-triste';
        cara.textContent = '😢';
        cara.style.left = Math.random() * 100 + '%';
        cara.style.animationDelay = Math.random() * 0.5 + 's';
        contenedor.appendChild(cara);
    }
    
    // Limpiar después de la animación
    setTimeout(() => {
        contenedor.innerHTML = '';
        contenedor.classList.add('oculto');
    }, 2000);
}

// Mostrar caritas felices cuando acierta
function mostrarCarasFelices() {
    const contenedor = document.getElementById('caras-felices');
    contenedor.classList.remove('oculto');
    
    // Crear múltiples caritas felices
    for (let i = 0; i < 20; i++) {
        const cara = document.createElement('div');
        cara.className = 'cara-feliz';
        cara.textContent = '😊';
        cara.style.left = Math.random() * 100 + '%';
        cara.style.animationDelay = Math.random() * 0.5 + 's';
        contenedor.appendChild(cara);
    }
    
    // Limpiar después de la animación
    setTimeout(() => {
        contenedor.innerHTML = '';
        contenedor.classList.add('oculto');
    }, 2500);
}

// Actualizar puntuación
function actualizarPuntuacion() {
    document.getElementById('puntos').textContent = puntos;
    document.getElementById('errores').textContent = errores;
}

// Mostrar pantalla final
function mostrarPantallaFinal() {
    document.getElementById('puntos-finales').textContent = puntos;
    document.getElementById('pantalla-final').classList.remove('oculto');
    document.getElementById('canecas').style.display = 'none';
    document.getElementById('area-basura').style.display = 'none';
}

// Reiniciar juego
function reiniciarJuego() {
    document.getElementById('pantalla-final').classList.add('oculto');
    document.getElementById('canecas').style.display = 'grid';
    document.getElementById('area-basura').style.display = 'flex';
    iniciarJuego();
}

// Iniciar el juego al cargar la página
window.onload = iniciarJuego;