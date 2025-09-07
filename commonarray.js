// Task 1: Create the Order System
// Create a multi-dimensional array called orders with two rows:

let orders = [
["Latte", "Tea", "Espresso"],
["Croissant", "Muffin", "Bagel"]
];


/* Task 2: Log the number of drinks and number of pastries by using .length on each
row. */

console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);


// Task 3: Access Orders Using Bracket Notation

console.log("First drink:", orders[0][0]);
console.log("Last pastry:", orders[1][2]);
console.log("Second drink:", orders[0][1]);


// Task 4: Access Orders Dynamically with Variables

let drinkNumber = 0;
let pastryNumber = 2;
let myDrink = orders[0][drinkNumber];
let myPastry = orders[1][pastryNumber];
console.log("Drink I chose:", myDrink);
console.log("Pastry I chose:", myPastry);


/* Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
dynamically adjusts to the number of items using .length. */

for (let i = 0; i < orders[0].length; i++) {
  console.log("Drink:", orders[0][i]);
}


// Task 6: Add a New Order & Track Length

orders[0].push("Flat White");
console.log("Updated number of drinks:", orders[0].length);

let drinks = 0;
let pastries = 1;
let itemIndex = 2;
console.log("Selected drink:", orders[drinks][itemIndex]);
console.log("Selected pastry:", orders[pastries][itemIndex]);

