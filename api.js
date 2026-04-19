
// URL 
const URL_BASE = "https://pokeapi.co/api/v2/pokemon/";

// FUNCIÓN CON PROMISES

export function obtenerPokemon(nombreId) {
    return new Promise((resolve, reject) => {
        fetch(URL_BASE + nombreId.toLowerCase())
            .then(response => {
                if (!response.ok) {
                    throw new Error("Pokémon no encontrado");
                }
                return response.json();
            })
            .then(data => resolve(data))
            .catch(error => reject(error));
    });
}


// FUNCIÓN CON ASYNC / AWAIT

export async function buscarPokemon(nombreId) {
    try {
        const respuesta = await fetch(URL_BASE + nombreId.toLowerCase());

        if (!respuesta.ok) {
            throw new Error("Pokémon no encontrado");
        }

        const data = await respuesta.json();

        guardarBusqueda(data);

        return data;

    } catch (error) {
        console.error(error);
        throw error;
    }
}

// GUARDAR BÚSQUEDA EN LOCALSTORAGE

export function guardarBusqueda(data) {

    let historial = JSON.parse(localStorage.getItem("pokemones")) || [];

    historial.push({
        nombre: data.name,
        id: data.id,
        fecha: new Date().toLocaleString()
    });

    localStorage.setItem("pokemones", JSON.stringify(historial));
}


// OBTENER HISTORIAL

export function obtenerHistorial() {
    return JSON.parse(localStorage.getItem("pokemones")) || [];
}