import { sendAPI } from './apiRequest.js';

const colours = {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD",
};

/**
 * Parses Pokemon data in the Species portion of the Pokemon API to put the name, main image, and types on the webpage.
 * 
 * This is Pokemon API data turned into JSON
 * @param {PokemonData} data 
 */
export function parsePokemonData(data) {
    // Fetch species data
    sendAPI(data.species.url, parseSpecies); 

    // Variables for Pokémon name and main image elements
    const pokeNameText = document.getElementById("pokemonName");
    const mainImage = document.getElementById("frontMan");

    mainImage.setAttribute("src", data.sprites.other["official-artwork"].front_default);
    pokeNameText.innerHTML = data.name;

    // Pokémon Types
    const types = document.getElementById("types");
    types.innerHTML = "";

    data.types.forEach((type, i) => {
        let element = document.createElement('div');
        element.id = `types-${i}`;
        element.textContent = type.type.name;
        
        // Add the CSS style based on the type
         const typeClass = `type-${type.type.name.toLowerCase()}`;
        element.classList.add('type', typeClass);
        
        types.appendChild(element);
        
    });


    // Calculate and display weaknesses
    const weaknessesElement = document.getElementById("weaknesses");
    weaknessesElement.innerHTML = "";
    getMultipliers(data.types.map(t => t.type.name), weaknessesElement);

    // Calculate and display resistances
    const resistancesElement = document.getElementById("resistances");
    resistancesElement.innerHTML = "";
    getResistances(data.types.map(t => t.type.name), resistancesElement);
}



/** 
 * Parses species data and updates the webpage with the Pokémon's flavor text.
 * 
 * The species data object.
 * @param {Object} speciesData 
 * The flavor text entries of the Pokémon.
 * @param {Array} speciesData.flavor_text_entries 
 * The description of the Pokémon.
 * @param {string} speciesData.flavor_text_entries[].flavor_text 
 */
export function parseSpecies(speciesData) {
    const pokemonDesc = document.getElementById("description");
    console.log (speciesData);
    const englishEntry = speciesData.flavor_text_entries.find(entry => entry.language.name === 'en');
    // Get the description text
    let descriptionText = englishEntry
    // Clean up line breaks
        ? englishEntry.flavor_text.replace(/\n|\f/g, ' ').toLowerCase() 
        : "Description not available in English.";

        descriptionText = descriptionText.replace(/^(\w)/, match => match.toUpperCase());
    // Set the description text
    pokemonDesc.innerHTML = descriptionText;

    const evolutionChainUrl = speciesData.evolution_chain.url;
    // Fetch evolution chain data
    sendAPI(evolutionChainUrl, parseEvolutionChain); 
}

/**
 * Parses and displays the Pokémon evolution chain.
 * 
 * The evolution chain data from the PokéAPI.
 * @param {Object} evolutionChainData 
 * The root node of the evolution chain.
 * @param {Object} evolutionChainData.chain 
 */


/**
 * Updates damage multipliers for specific type relationships.
 * 
 * - Tracks damage multipliers for types.
 * @param {Object} multipliers 
 * - Array of type relations.
 * @param {Array} typeRelations 
 * - Multiplier value to apply.
 * @param {number} value 
 */
export function parseType(multipliers, typeRelations, value) {
    typeRelations.forEach(type => {
        multipliers[type.name] = (multipliers[type.name] || 1) * value;
    });
}

export function parseEvolutionChain(evolutionChainData) {
    const evolutionsElement = document.getElementById("evolutions");
    const toggleButton = document.getElementById("toggleEvolutions");

    // Clear previous content
    evolutionsElement.innerHTML = "";

    const evolutionChain = [];
    let currentEvolution = evolutionChainData.chain;

    // Collect all evolutions in the chain
    while (currentEvolution) {
        evolutionChain.push(currentEvolution.species.name);
        currentEvolution = currentEvolution.evolves_to[0]; 
    }

    const evolutionContainer = document.createElement("div");
    evolutionContainer.classList.add("evolution-container");
    evolutionsElement.appendChild(evolutionContainer);

    const fetchPromises = evolutionChain.map(speciesName => {
        const url = `https://pokeapi.co/api/v2/pokemon/${speciesName}`;
        return new Promise((resolve, reject) => {
            sendAPI(url, pokemonData => {
                if (pokemonData) {
                    resolve({
                        name: speciesName,
                        id: pokemonData.id,
                        img: pokemonData.sprites.other["official-artwork"].front_default,
                    });
                } else {
                    reject(`Failed to fetch data for ${speciesName}`);
                }
            });
        });
    });

    Promise.all(fetchPromises)
        .then(results => {
            results.forEach((result, index) => {
                // Create the evolution image
                const img = document.createElement("img");
                img.setAttribute("src", result.img);
                img.setAttribute("alt", result.name);
                img.classList.add("img-fluid", "evolution-img");

                img.style.cursor = "pointer"; 

                // Add the clickable link for each image
                img.addEventListener("click", () => {
                    const pokemonId = result.id;
                    window.location.href = `index.html?id=${pokemonId}`;
                });

                // Append image to container
                evolutionContainer.appendChild(img);

                // Add an arrow **between images**, not inside an evolution step
                if (index < results.length - 1) {
                    const arrow = document.createElement("span");
                    arrow.classList.add("evolution-arrow");
                    arrow.textContent = "🠊";
                    // Initially hidden
                    arrow.style.fontSize = "24px";
                    arrow.style.margin = "0 10px";
                    evolutionContainer.appendChild(arrow);
                }
            });
        })
        .catch(error => {
            console.error("Error fetching evolution chain data:", error);
        });

    // Toggle functionality for showing/hiding evolutions
    toggleButton.addEventListener("click", () => {
        evolutionsElement.style.display = evolutionsElement.style.display === "none" ? "block" : "none";
        toggleButton.textContent = evolutionsElement.style.display === "none" ? "Show Evolutions" : "Hide Evolutions";
    });
}

/**
 * Calculates type weaknesses and updates the webpage with the results.
 * 
 * - Array of Pokémon type names.
 * @param {Array<string>} types 
 * - The DOM element to display weaknesses.
 * @param {HTMLElement} weaknessesElement 
 */

export default function getMultipliers(types, weaknessesElement) {
    const multipliers = {};

    types.forEach(type => {
        sendAPI(`https://pokeapi.co/api/v2/type/${type}`, typeData => {
            const { damage_relations } = typeData;
            parseType(multipliers, damage_relations.no_damage_from, 0);
            parseType(multipliers, damage_relations.half_damage_from, 0.5);
            parseType(multipliers, damage_relations.double_damage_from, 2);

            // Find and display weaknesses with multipliers
            weaknessesElement.innerHTML = "";
            Object.keys(multipliers).forEach(type => {
                if (multipliers[type] >= 2) {
                    const weaknessElement = document.createElement('div');
                    weaknessElement.textContent = `${type} ×${multipliers[type]}`;

                    // Add CSS style
                    const typeClass = `type-${type.toLowerCase()}`;
                    weaknessElement.classList.add('type', typeClass);

                    weaknessesElement.appendChild(weaknessElement);
                }
            });
        });
    });
}

function getResistances(types, resistancesElement) {
    const multipliers = {};

    types.forEach(type => {
        sendAPI(`https://pokeapi.co/api/v2/type/${type}`, typeData => {
            const { damage_relations } = typeData;
            parseType(multipliers, damage_relations.no_damage_from, 0);
            parseType(multipliers, damage_relations.half_damage_from, 0.5);
            parseType(multipliers, damage_relations.double_damage_from, 2);

            // Find and display resistances with multipliers
            resistancesElement.innerHTML = "";
            Object.keys(multipliers).forEach(type => {
                if (multipliers[type] <= 0.5) {
                    const resistanceElement = document.createElement('div');
                    resistanceElement.textContent = `${type} ×${multipliers[type]}`;

                    // Add CSS style
                    const typeClass = `type-${type.toLowerCase()}`;
                    resistanceElement.classList.add('type', typeClass);

                    resistancesElement.appendChild(resistanceElement);
                }
            });
        });
    });
}