// 1. CLASE PARA LOS OBJETOS (Escalabilidad)
class Envio {
    constructor(destino, peso, tipo) {
        this.destino = destino;
        this.peso = peso;
        this.tipo = tipo;
        this.precio = this.calcularPrecio();
        this.id = Date.now(); // ID único para manejo futuro
    }

    calcularPrecio() {
        // Lógica de negocio (puedes ajustarla a tus tarifas reales)
        let precioBase = 500;
        let precioPorKg = 100;
        
        if (this.tipo === "express") {
            precioBase = 800;
            precioPorKg = 150;
        }

        return precioBase + (this.peso * precioPorKg);
    }
}

// 2. VARIABLES Y CONSTANTES
// Recuperamos del Storage O iniciamos un array vacío (Operador OR lógico)
let historialCotizaciones = JSON.parse(localStorage.getItem("historialServiPack")) || [];

// Referencias al DOM
const formulario = document.getElementById("formulario-cotizacion");
const contenedorCotizaciones = document.getElementById("contenedor-cotizaciones");
const btnBorrar = document.getElementById("btn-borrar");

// 3. FUNCIONES (Principio de Responsabilidad Única)

// Función para renderizar en el HTML
function mostrarCotizaciones() {
    contenedorCotizaciones.innerHTML = ""; // Limpiar antes de renderizar

    historialCotizaciones.forEach((envio) => {
        const div = document.createElement("div");
        div.classList.add("tarjeta-cotizacion");
        div.innerHTML = `
            <h4>Destino: ${envio.destino}</h4>
            <p>Servicio: ${envio.tipo.toUpperCase()}</p>
            <p>Peso: ${envio.peso} kg</p>
            <p class="precio">Precio Final: $${envio.precio}</p>
        `;
        contenedorCotizaciones.appendChild(div);
    });
}

// Función para guardar en LocalStorage
function guardarEnStorage() {
    localStorage.setItem("historialServiPack", JSON.stringify(historialCotizaciones));
}

// Función principal de manejo del formulario
function manejarCotizacion(e) {
    e.preventDefault(); // Evita que la página se recargue al enviar

    // Captura de valores (Inputs)
    const destino = document.getElementById("destino").value;
    const peso = parseFloat(document.getElementById("peso").value);
    const tipo = document.getElementById("tipo").value;

    // Validación básica
    if (!destino || isNaN(peso)) {
        // Opción PRO: Crear un mensaje de error en el DOM
        const mensajeError = document.createElement("p");
        mensajeError.innerText = "⚠️ Por favor completa todos los datos correctamente.";
        mensajeError.style.color = "red";
        mensajeError.style.fontWeight = "bold";
        
        // Lo agregamos antes del botón en el formulario
        formulario.appendChild(mensajeError);

        // Lo borramos automáticamente después de 3 segundos
        setTimeout(() => {
            mensajeError.remove();
        }, 3000);

        return; // Cortamos la ejecución aquí
    }

    // Creación del objeto
    const nuevoEnvio = new Envio(destino, peso, tipo);

    // Actualización del Array y Storage
    historialCotizaciones.push(nuevoEnvio);
    guardarEnStorage();

    // Actualización del DOM
    mostrarCotizaciones();
    formulario.reset(); // Limpia los inputs
}

// 4. EVENTOS (Interactividad)
formulario.addEventListener("submit", manejarCotizacion);

btnBorrar.addEventListener("click", () => {
    historialCotizaciones = [];
    localStorage.removeItem("historialServiPack");
    mostrarCotizaciones();
});

// 5. INICIALIZACIÓN
// Mostrar lo que haya guardado al cargar la página
mostrarCotizaciones();