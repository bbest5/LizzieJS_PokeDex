//simple For Loop

//https://www.youtube.com/watch?v=s9wW2PpJsmQ

function ForLoop() {

//let i = 0;  | The initial Expression || initialized Variable
// "i" is short for index

// i<5; | The condition. the loop will executed until the condition evaluated as true.

// i++; the incrementor. each time the loop is run it will [increase i by 1] (i++).

/*
the flow follows as  such;
1. the first loop is i is equal to 0.
2. the script will check if i(0) is less than 5. it is...then it will console.log 0;
3. then it will increment i to 1.
4. on the second loop it  will check and see if i(1) is less than 5.
5. it will repeat until is is more than 5 and stop.
*/
	for (let i = 0; i < 5; i++) {
		console.log(i);
	}
}


function parseResponse(data) {
    console.log(data);
    const pokeNameText = document.getElementById("pokemonName");
    console.log(data.sprites.front_default);
    console.log(data.name);

    // you can place it in the middle of a function as is.
    for(let  i = 0; i< data.types.length; i++){
        console.log(data.types[i].type.name);
    }

    //or you can have a return function. either way will work
    LoopThings(data.types)
 
    
    console.log(data.sprites.versions['generation-iii'].emerald.front_default);
    console.log(data.sprites.versions['generation-viii'].icons.front_default);
    //Text in HTML displayed under Hello, World. 
    pokeNameText.innerHTML = data.name;
}

function LoopThings(types){
    for(let  i = 0; i< types.length; i++){
        console.log(types[i].type.name);
    }
}