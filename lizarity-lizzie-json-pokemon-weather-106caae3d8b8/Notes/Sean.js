const n = 100;

/**
	* returns true if n is prime
  * @param (int) n - number to check if prime
  */
function isPrime(n) { // 25
	if (n < 2) {
  	return false;
  }

	for (var i = 2; i <= Math.sqrt(n); i++) { 
  	//console.log(`n:${n} i:${i} n%i:${n%i}`);
  
  	if (n % i == 0) {
    	return false;
    }
  }
  
  return true;
}

for(var i = 0; i <= n; i++) { // 2 // i is for iteration which is a variable // ++ = i + 1 
	//console.log(`Checking ${i}`);

	if (isPrime(i)) {
  	console.log(`${i} is prime`); // console.log is easy for debugging 
  } else {
  	console.log(`${i} is not prime`); // console.log is easy for debugging 
  }
}

// Code goes line by line.
// console.log is easy for debugging 
//C Out is print for C++
// NaN is not a number 
//JS Fiddle is for messing with code and tgo share code. 