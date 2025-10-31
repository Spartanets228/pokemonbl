let offset = 0;
const limit = 16;

async function loadPokemonBatch() {
    const container = document.getElementById("pokemon-container");
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    const data = await res.json();
    for (const item of data.results) {
        const details = await fetch(item.url).then(r => r.json());
        const name = details.name.charAt(0).toUpperCase() + details.name.slice(1);
        const img = details.sprites.other["official-artwork"].front_default;
        const types = details.types.map(t => t.type.name).join(", ");
        const abilities = details.abilities.map(a => a.ability.name).join(", ");
        const stats = details.stats.map(s => `${s.stat.name}: ${s.base_stat}`).join("<br>");
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
        <img src="${img}" alt="${name}" />
        <h2>${name}</h2>
        <p><strong>Типы:</strong> ${types}</p>
        <p><strong>Способности:</strong> ${abilities}</p>
        <p><strong>Характеристики:</strong><br>${stats}</p>
        `;
        container.appendChild(card);
    }
    offset += limit;
}

document.getElementById("load-more").addEventListener("click", loadPokemonBatch);
loadPokemonBatch();
