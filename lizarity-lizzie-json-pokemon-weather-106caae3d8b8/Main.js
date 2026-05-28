
//This is the entry point that uses the sendAPI function to get to fetch pokemon data based off the ID given. 
//It then fetches multiple types of data with functions that use specific endpoints for not just pokemon data, but species and types


import { parsePokemonData, parseSpecies, parseType, parseEvolutionChain } from './PokEmon.js';
import { sendAPI } from './apiRequest.js';

// Function to get the Pokemon ID from the URL query parameter (?id=25)
function getPokemonIdFromURL() {
  // Get query parameters
    const urlParams = new URLSearchParams(window.location.search); 
    // Get 'id' from ?id=25
    let pokemonId = urlParams.get("id"); // Get 'id' from ?id=25
    
    // If the ID is missing or not a number, default to 1
    return isNaN(pokemonId) || pokemonId === null ? "1" : pokemonId;
}

// Get the Pokemon ID (default to 1 if not found)
let pokemonId = getPokemonIdFromURL();

// Call the API with the extracted or default ID
sendAPI(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`, parsePokemonData, parseSpecies, parseType, parseEvolutionChain);