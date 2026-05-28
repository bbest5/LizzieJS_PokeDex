import {sendAPI} from './apiRequest.js';

/**
 * 
 * 
 * @typedef {Object} PokemonData 
 * @property {string} data.species.url - The URL for the species 
 * @property {string} data.sprites.front_default - The URL for the main image of the pokemon
 * @property {string} data.name - The pokemon's name 
 */ 


/**
 * Parses Pokemon data in the Species portion of the Pokemon API to put the name, Main image, and types on the webpage.
 * 
 * @param {PokemonData} data - This is Pokemon API data turned into JSON
 * 
 */
export function parsePokemonData(data) {
    console.log (data);
    //An API request (sendAPI) to the url (data.types[0].type.url), runs the callback for any function which is (parseType)
    sendAPI(data.species.url, parseSpecies);
    //sendAPI(data.type.url, parseTypes );
   

    //Gets the HTML element with the ID 
    const pokeNameText = document.getElementById("pokemonName");
    const mainImage = document.getElementById("frontMan");
    const types = document.getElementById("type");
   


    // Logs the images 
    console.log (mainImage);
    console.log (pokeNameText);
    
    // Sets the src attribute of the mainimage HTML element to the URL (data.sprites.front_default). on the webpage.
    mainImage.setAttribute ("src", data.sprites.other["official-artwork"].front_default);

    //Sets the inner HTML of the pokeNameText element to the Pokémon's name. on the webpage.
    pokeNameText.innerHTML = data.name;

    //Creates and appends div elements for each type in the provided data object.
    //Each div will have an ID of 'type-i' where the first one is 0 and then i++ adds a 1 to each new type so the next one is 1 and so on.
    // It take the first type that is 0 and puts it in the container. It keeps doing this until all the types are in the basket. 
    for (let i = 0; i < data.types.length; i++) {
        let element = document.createElement('div'); 
        element.id = `type-${i}`; 
        element.textContent = data.types[i].type.name; 
        types.appendChild(element); 
    }; 

    let weaknessesElement = document.getElementById("weaknesses");
    getMultipliers(data.types.map(t => t.type.name));
    weaknessesElement.innerHTML = ""; 
    for (let type in multipliers) {
        let weaknessElement = document.createElement('div'); 
        weaknessElement.textContent = `${type}: ${multipliers[type]}`;
        weaknessesElement.appendChild(weaknessElement); 
    };
    
};

/**
 * Parses species data and updates the webpage with the Pokémon's flavor text
 * 
 * @param {Object} SpeciesData - The species data object 
 * @param {string} SpeciesData.flavor_text_entries[8].flavor_text - The flavor text which is the description of the pokemon.
 * 
 */
export function parseSpecies(speciesData) {
    //gives the HTML ID "pokemonFlavorText" a variable name of flavorText
    let pokemonDesc = document.getElementById("description");
    console.log(speciesData);
    //this sets the variable of flavorText into an innerHTML and connects it to data in the URL and 
    //The replace expression replaces newline (\n) and form feed (\f) characters with a space.
    pokemonDesc.innerHTML = speciesData.flavor_text_entries[7].flavor_text.replace(/\n|\f/g, ' '); 
    console.log(pokemonDesc);
}; 

export function parseType (multipliers, typeRelations, value) {
    typeRelations.forEach( (type) => {
        if (multipliers.hasOwnProperty(type)) {
            multipliers [type] *= value;
         } else {
            multipliers [type] = value;
         }
        });
    };


export default function getMultipliers(types) {
    console.log(types);
    let weakness;
    
    
    types.forEach( (type) => {

        weakness = sendAPI(`https://pokeapi.co/api/v2/type/${type}`, parseWeakness);
    });
    return weakness;
};

         
export function parseWeakness (typeData){
    console.log(typeData);
        var damage_relations = typeData["damage_relations"];
        var multipliers = {
            defense: {
                Normal: 1,
                Ground: 1,
                Flying: 1,
                Psychic: 1,
                Bug: 1,
                Rock: 1,
                Ghost: 1,
                Dragon:1,
                Dark: 1,
                Steel: 1,
                Fairy: 1},
        };
        parseType (multipliers.defense,  damage_relations.no_damage_from, 0);
        parseType (multipliers.defense, damage_relations.half_damage_from, 0.5);
        parseType (multipliers.defense, damage_relations.double_damage_from, 2);
    let weaknesses = {};
    for (let type in multipliers.defense) {
        if (multipliers.defense[type] >= 2) {
            weaknesses[type] = multipliers.defense[type];
        }
    }

    return weaknesses;
}



// set a global variable for weakness to 