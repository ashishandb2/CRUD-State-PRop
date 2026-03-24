function makeCounter(){
    let count = 0;
    return function(){
        count ++;
        return count;
    }
}

const counter = makeCounter();
console.log(counter()); //1
console.log(counter()); //2
console.log(counter()); //3 - count persists 

// Each call to makeCounter() creates its own closure 

const counter2 = makeCounter();
console.log(counter2()); //1 = fresh counter 

//Practical example : a multiplier factory 

function multiplier(factor){
    return n => n * factor;
}

const triple = multiplier(3);
const times10 = multiplier(10);


console.log(triple(5));

console.log(times10(7));

console.log(triple(8));
