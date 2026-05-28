
// This fetches data from a given endpoint and logs the response and processes it through a callback function. 

/**
 * sendAPI is to get the specific information from the URL 
 * @param {String} url - it's a string that specifies the endpoint of an API that the function will send a request to. 
 * @param {Function} callback - runs any function given (ex: parseType & parseSpecies)
 * @param {Boolean} log - Log this information? 
 */
export function sendAPI(url, callback, log = true) {
    //JsonData = {}; // This is an empty basket with no objects. If anything was in the basket they would be JsonData Objects
    
    
    if (log) { //If it is true to log 
        //console.log(url); 
    }
    fetch(url) 
        .then((response) => response.json())
        .then(function (JsonData) {
            if (log) {
               //console.log(JsonData);
            }
            
            callback(JsonData); //puts the now JSON data through the callback function
        })
        .catch((error) => console.error("Error:", error));
}


