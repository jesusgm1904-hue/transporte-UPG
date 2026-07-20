// Variable global para controlar la posición en el array de coordenadas
let indiceRuta = 0; 

// ... (dentro de la función seleccionarRuta, al final)

// 1. Guardar el tiempo original en minutos para poder restarlo
let tiempoRestante = parseInt(datos.tiempo); 

// Detener una simulación anterior
if(window.simulacionBus){
    clearInterval(window.simulacionBus);
}

// Movimiento siguiendo la ruta calculada
window.simulacionBus = setInterval(() => {
    // Verificar si ya se calcularon las rutas
    if (window.rutaActual && window.rutaActual.length > 0) {
        
        // Mover el marcador al siguiente punto en el array de coordenadas
        if (indiceRuta < window.rutaActual.length) {
            let punto = window.rutaActual[indiceRuta];
            marcador.setLatLng([punto.lat, punto.lng]);
            
            // 2. Calcular reducción de tiempo
            // Reducimos el tiempo proporcionalmente al avance
            let progreso = indiceRuta / window.rutaActual.length;
            let tiempoActualizado = Math.max(1, Math.round(tiempoRestante * (1 - progreso)));
            
            // Actualizar interfaz
            document.getElementById("tiempoBus").textContent = tiempoActualizado + " minutos";
            document.getElementById("tiempoLlegada").textContent = tiempoActualizado + " minutos";
            
            indiceRuta++;
        } else {
            // Llegó al destino
            document.getElementById("tiempoBus").textContent = "Llegó";
            clearInterval(window.simulacionBus);
        }
    }
}, 1000); // Se actualiza cada segundo