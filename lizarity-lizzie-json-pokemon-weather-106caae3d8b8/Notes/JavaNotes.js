//Signifier (Function) Name (Fire) Function Signature (Fire (Parameter)) Function Body ({})
//Function Fire (Parameter){}

//Variable (var) Array of Strings (fruits) Array ([])
//var fruits = ["apples", "bananas", "pineapple"]
//var numbers = [1, 2, 3.0]

//Print (console.log) Array Variable (fruits) Index of the element to be accessed ([1])
//console.log (fruits[1])
//Print (console.log) Array Variable (numbers) Index of the element to be accessed ([2])
//console.log (numbers[2])

//for (let i = 0; i < data.damage_relations.double_damage_from; i++) {
    //let element = document.createElement(`div`);
   // element.id = `type-${i}`;
   // element.textContent = data.damage_relations{i}.double_damage_from; 
   // weakness.appendChild(element);
    //console.log (Element.name);

    /**
 * Parses type data and logs the names of elements that the Pokémon takes double damage from.
 * 
 * @param {Object} data - The data object containing damage relations.
 * @param {String} data.damage_relations.double_damage_from[].name - The name of each object in this array. 
 * 
 */
//export function parseType(data) {
   // for (const element of data.damage_relations.double_damage_from) {
        //console.log(element.name); 

   
    
   // const Weakness = document.getElementById("weaknesses");
   // Weakness.innerHTML = ``;

   //You will need to go to double_damage_from in the API to get the weaknesses
    //this is a loop that iterates through each element in the url and logs the names of them
    //grass is only showing up and I nee poison . 



    //for (const element of data.damage_relations.double_damage_from) {
        //console.log(element.name); 

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/**
 * 
 * @param {Object} types -  Array of type objects each having the URL tp fetch the type data
 * 
 * // uses a for look to iterate over the types array 
 * // for each type it creates a new div, sets it's iD 
 * //calls the sendAPI to fetch the weakness for each type 
 */
//export function fetchWeaknesses(types) {
    //for (let i = 0; i < types.length; i++) {
       // sendAPI(types[i].type.url, parseType);
       // console.log (types)
   // }
//};

/**
 * 
 * @param {*} data - The API response containing damage relations for the type which is in double_damage_from 
 * 
 * //this processes the API response data to get the weaknesses.
 */
// Function to parse the weaknesses from the API response
//export function parseType(data) {
    //const element = document.getElementById(`weaknesses`);
    //element.innerHTML = ''; 
    //console.log (data);
    //element.innerHTML = element.name;
//  data.damage_relations.double_damage_from.forEach(weakness =>{
  //  const span = document.createElement('span');
  //  span.textContent = `${weakness.name}, `;
   // element.appendChild(span);
//});
//};

// Example data structure for types. This points to specific pokemon types 
//const data = {
    //types: [
       // { type: { url: 'https://pokeapi.co/api/v2/type/grass/' } },
       // { type: { url: 'https://pokeapi.co/api/v2/type/poison/' } }
    //]
//};




//BAD ATTEMPT AT WEAKNESSES 
// Call the fetchWeaknesses function with the types
//fetchWeaknesses(data.types);

// Function to fetch data for each type URL and process for weaknesses.
/**
 * fetches data for each type URL and processes it to extract weaknesses.
 * 
 * @param {*} types - Array of objects containing types 
 */
//async function fetchWeaknesses(types) {
    
    //for (let typeInfo of types) {
       // let typeData = await fetchTypeData(typeInfo.type);
      //  parseType(typeData);
   // }
//}

//for (let [ multiplier] of Object.entries(typeRelations)) {
        //this is for loop with if statements 
       // if (multiplier >=2) {
          //  let weaknessesContainer = document.getElementById('weaknesses');
          //  let span = document.createElement('span');
         //   span.textContent = `${weakness.name}, `;
          //  weaknessesContainer.appendChild(span);
       // }
   // }

//var multiplier = [];
//console.log ()

/**
 * Parses the type data to get the weaknesses and displays them 
 * @param {*} data - this the the type data 
 */
//function parseType(data) {
    console.log (data)
    //getting weaknesses 
    data.damage_relations.double_damage_from.forEach(weakness => {
     var multiplier = [data.damage_relations.double_damage_from.weakness.name * 2];
       //this is multiplying these by 2 which calculates it's weaknesses 
        multiplier = [half_damage_from* 0.5 ];
        multiplier = [no_damage_from * 0]
    });
//}
//
//var multiplier = [];


     //multiplier [0] = 1 * 2;
     //multiplier [1]	= 1 * 0.5 ;
     //multiplier [2] = 1 * 0 ;

     //console.log (multiplier)


/**
 * Calculates multipliers for attack and defense based on types.
 * @param {Array} types - Array of Pokémon types
 * @returns {Object} - Object containing defense and attack multipliers
 */
function getMultipliers(types) {
    let multipliers = {
        defense: {}
    };
    types.forEach( (type) => {
        let damage_relations = types[type];
        let no_damage_from = damage_relations.defense.zero;
        let half_damage_from = damage_relations.defense.half;
        let double_damage_from = damage_relations.defense.double;

        no_damage_from.forEach((type) => {
          if(multipliers.defense.hasOwnProperty(type)) {
            multipliers.defense[type] = multipliers.defense[type] * 0;
        }
          else {
            multipliers.defense[type] = 0;

        }
        })
        half_damage_from.forEach((type) => {
          if(multipliers.defense.hasOwnProperty(type)) {
            multipliers.defense[type] = multipliers.defense[type] * 0.5;
        }
          else {
            multipliers.defense[type] = 0.5;
        }
        })
        double_damage_from.forEach((type) => {
          if(multipliers.defense.hasOwnProperty(type)) {
            multipliers.defense[type] = multipliers.defense[type] * 2;
        }
          else {
            multipliers.defense[type] = 2;
        }
        });
    });
    Object.keys(multipliers.defense).forEach((type) => {
        if (multipliers.defense[type] >= 2) {
            console.log(`Type: ${type}, Multiplier: ${multipliers.defense[type]}`);
        }
    });
    return multipliers;
}




///////
async function fetchWeakness(types) {
    for (let typeInfo of types) { 
        let typeData = await fetchTypeData(typeinfo.type.url);
        parseTypes(typeData);
    }
    }

async function fetchTypeData(url) {
    
}

function parseType(data) {
    const weaknessesContainer = document.getElementById(`weaknesses`);
    element.innerHTML = ''; 
    console.log (data);
 data.damage_relations.double_damage_from.forEach(weakness =>{
   const span = document.createElement('span');
   span.textContent = `${weakness.name}, `;
   element.appendChild(span);
});
};


let data = {
    types: [
        { type: { url: 'https://pokeapi.co/api/v2/type/grass/' } },
        { type: { url: 'https://pokeapi.co/api/v2/type/poison/' } }
    ] 

};

fetchWeakness (data.types);

const weaknessesElement = document.getElementById("weaknesses");
    const multipliers = getMultipliers(data.types.map(t => t.type.name));
    weaknessesElement.innerHTML = ""; 
    for (let type in multipliers) {
        let weaknessElement = document.createElement('div'); 
        weaknessElement.textContent = `${type}: ${multipliers[type]}`;
        weaknessesElement.appendChild(weaknessElement); 
    };