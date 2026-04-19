import { buscarPokemon, obtenerHistorial } from "./api.js";

const input = document.getElementById("inputPokemon");
const boton = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");
const historialUI = document.getElementById("historial");

// BOTÓN BUSCAR
boton.addEventListener("click", async () => {
    const nombre = input.value;

    if (!nombre) return;

    try {
        const data = await buscarPokemon(nombre);
        mostrarPokemon(data);
        mostrarHistorial();
    } catch (error) {
        resultado.innerHTML = `<p style="color:red;">Pokémon no encontrado</p>`;
    }
});

// MOSTRAR DATOS
function mostrarPokemon(pokemon) {
    resultado.innerHTML = `
        <div class="card">
            <h2>${pokemon.name.toUpperCase()}</h2>
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">

            <p><b>ID:</b> ${pokemon.id}</p>
            <p><b>Peso:</b> ${pokemon.weight}</p>
            <p><b>Altura:</b> ${pokemon.height}</p>
            <p><b>Experiencia:</b> ${pokemon.base_experience}</p>

            <p><b>Tipos:</b> ${pokemon.types.map(t => t.type.name).join(", ")}</p>
            <p><b>Habilidades:</b> ${pokemon.abilities.map(a => a.ability.name).join(", ")}</p>

            <p><b>Stats:</b> ${pokemon.stats.map(s => s.stat.name + ": " + s.base_stat).join(" | ")}</p>

            <p><b>URL:</b> https://pokeapi.co/api/v2/pokemon/${pokemon.name}</p>
        </div>
    `;
}

// MOSTRAR HISTORIAL
function mostrarHistorial() {
    const historial = obtenerHistorial();

    historialUI.innerHTML = "";

    historial.forEach(p => {
        const li = document.createElement("li");
        li.textContent = `${p.nombre} (ID: ${p.id}) - ${p.fecha}`;
        historialUI.appendChild(li);
    });
}

// Cargar historial al iniciar
mostrarHistorial();