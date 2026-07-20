const UPG = [20.5011157, -100.9376296];

function seleccionarRuta(ruta){

    // Ocultar menú principal
    document.getElementById("menuPrincipal").style.display = "none";

    // Mostrar pantalla de la ruta
    document.getElementById("pantallaRuta").style.display = "block";

    setTimeout(() => {
        mapa.invalidateSize();
    }, 200);

    // Cambiar el nombre de la ruta
    document.getElementById("nombreRuta").innerHTML = "Ruta: " + ruta;

    const datos = rutas[ruta];
    // Actualizar tarjeta de información
document.getElementById("tituloRuta").textContent = "🚌 Ruta " + ruta;

document.getElementById("estadoBus").textContent = "En camino";

document.getElementById("tiempoBus").textContent = datos.tiempo;

document.getElementById("ubicacionBus").textContent = datos.ubicacion;

// Velocidad simulada aleatoria
const velocidad = Math.floor(Math.random() * 21) + 30; // 30 a 50 km/h
document.getElementById("velocidadBus").textContent = velocidad + " km/h";
// Añade esto debajo de: const datos = rutas[ruta];
let tiempoRestante = parseInt(datos.tiempo);
let indiceRuta = 0; // Para controlar el avance
    if(window.controlRuta){

    mapa.removeControl(window.controlRuta);

}


let coloresRuta = {

    "Celaya": "#00C897",

    "Cortazar": "#00B4D8",

    "Villagrán": "#FF9800",

    "La Milla": "#9C27B0"

};


if(window.controlRuta){

    mapa.removeControl(window.controlRuta);

}


window.controlRuta = L.Routing.control({

    waypoints:[

        L.latLng(datos.inicio[0], datos.inicio[1]),

        L.latLng(UPG[0], UPG[1])

    ],

    routeWhileDragging:false,

    addWaypoints:false,

    draggableWaypoints:false,

    show:false,

createMarker: function() {
    return null;
},

router: L.Routing.osrmv1(),

    lineOptions:{

        styles:[

            {

                color: coloresRuta[ruta],

                weight:6

            }

        ]

    }

}).addTo(mapa);

window.controlRuta.on('routesfound', function(e){

    window.rutaActual = e.routes[0].coordinates;

    console.log("Puntos de la ruta:", window.rutaActual.length);

});

    console.log(datos);

document.getElementById("tiempoLlegada").innerHTML = datos.tiempo;

document.getElementById("ubicacionActual").innerHTML = datos.ubicacion;

document.getElementById("actualizacion").innerHTML = "Hace unos segundos";

// Mover el mapa
mapa.setView([datos.lat, datos.lng], 14);

// Mover el marcador
marcador.setLatLng([datos.lat, datos.lng]);

// Detener una simulación anterior
if(window.simulacionBus){
    clearInterval(window.simulacionBus);
}

// Movimiento siguiendo la ruta calculada
window.simulacionBus = setInterval(() => {
    if (window.rutaActual && window.rutaActual.length > 0) {
        
        if (indiceRuta < window.rutaActual.length) {
            let punto = window.rutaActual[indiceRuta];
            marcador.setLatLng([punto.lat, punto.lng]);
            
            // Cálculo de reducción de tiempo
            let progreso = indiceRuta / window.rutaActual.length;
            let tiempoActualizado = Math.max(1, Math.round(tiempoRestante * (1 - progreso)));
            
            // Actualizar interfaz
            document.getElementById("tiempoBus").textContent = tiempoActualizado + " minutos";
            document.getElementById("tiempoLlegada").textContent = tiempoActualizado + " minutos";
            
            // Avanzamos 5 puntos por vez para que no sea tan lento
            indiceRuta += 5; 
        } else {
            document.getElementById("tiempoBus").textContent = "Llegó";
            document.getElementById("tiempoLlegada").textContent = "0 minutos";
            clearInterval(window.simulacionBus);
        }
    }
}, 1000); // Se actualiza cada segundo
}

// Botón regresar
document.getElementById("btnRegresar").addEventListener("click", function(){

    document.getElementById("pantallaRuta").style.display = "none";

    document.getElementById("menuPrincipal").style.display = "block";

});
// ================================
// MAPA
// ================================

let mapa = L.map('mapa').setView([20.5335, -100.8150], 13);

// Cargar mapa de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {

    attribution: '&copy; OpenStreetMap'

}).addTo(mapa);

// Marcador temporal (UPG)
let iconoBus = L.icon({

    iconUrl: "https://cdn-icons-png.flaticon.com/512/3448/3448339.png",

    iconSize: [45,45],

    iconAnchor: [22,45]

});


let marcador = L.marker([20.5335, -100.8150], {

    icon: iconoBus

}).addTo(mapa);

marcador.bindPopup("<b>UPG Transit</b><br>Universidad Politécnica de Guanajuato");