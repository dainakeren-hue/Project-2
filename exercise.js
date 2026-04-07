"use strict"
// Exercise in Javascript data strutures - statements and declaration of variables

/* Questions: Based on the example let item = { name: 'Milk', quantity: 1 } for an object in a
shopping list, how could this object be declared to include the price of the item? */

let item = { name: 'milk', quantity: 1, price: '1 usd'};
console.log(item);

// In a single line of code, what are the ways to update a variable’s value to half its current value?

let x = 0;
console.log(x/2);

if (x > 0)
 {
    console.log(x/2);
 }
else
{ 
    console.log('no division by 2 should be done');
}


let n = "unknown";
//An 'IF' code block is considered a compound statement
if (n == Number)
{ 
    console.log(n/2);
}
else {
    console.log('n is not a number');
}

// Question: In the following code, what value will be displayed in the console output?

/*var value = "Global";
{
value = "Location";
}
console.log(value); */

//Using the let statement to display the same output as in the exaample above

let valueTwo = "Global";

{
    valueTwo = "Location";       // inner block 
}
console.log(valueTwo);

let test = 5;
console.log(test * "hello World");
console.log("Hello World" * test);

let cart = ['Milk', 'Bread', 'Eggs'];
cart.pop();
console.log(cart);