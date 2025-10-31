/* What is a JavaScript Object? 

  - A Javascript Object is a data structure
  - It is a collection of related properties (keys) and/or methods (functions)
  - A key is a property 
  - All keys are strings
  - The value of a property can be anything such as:
    - number
    - string
    - array
    - functions
  - All property/ key names must be unique
  - Order does not matter.
*/

/* Why are objects useful?
  - They allow us to store related values in a convenient structure
  - They allow us to easily relate methods to the values they should operate on.
*/

const emptyObject = {};

function carSound() {
  console.log("vroom");
}

function carHonk() {
  return "beep";
}

const car = {
  brand: "Toyota",
  type: "sedan",
  plateNumber: "ABC 123",
  numberOfSeats: 5,
  owners: ["Dan", "Tom"],
  currentOwner: {
    firstName: "Tom",
    lastName: "Cruise"
  },
  carSound: carSound(),
  carHonk: carHonk(),
};

console.log(car)
console.log(car.carSound); // Returns undefined because the function does not return anything. So it is assigned undefined
car.carSound
console.log("carHonk", carHonk);

// One line object
const oneLineCar = {brand: "Toyota", type: "sedan", plateNumber: "ABC 123"}
console.log(oneLineCar)

/*
Accessing Objects
// objectName.propertyName
console.log(car.brand)

// objectName[“propertyName”]
console.log(car[“brand”]);

*/
console.log(car.brand)
console.log(car["brand"]);



/*
Editing/updating object value
car.brand = “volvo”
car[‘brand’] = “nissan”
*/

car['brand'] = "nissan";
/*
Creating or adding new properties
car.mileage = 100000
car[‘mileage’] = 100000
*/
car['mileage'] = 100000

/* 
Deleting Properties
delete car.brand
delete car[‘brand’]
*/

delete car.brand;
delete car["mileage"];
console.log(car);

/*
Modifying or accessing nested Objects
car.currentOwners.firstName
car[‘currentOwners’][‘firstName’]

car.owners[0]
car[‘owners’][0]
*/

console.log(car.owners[0]);
console.log(car['owners'][0]);



// Looping through Objects
/*
We can loop through objects 

*/

// Here we are looping through all the keys in the object car
// for (let key in car) {
//   console.log("Key is: ", key, "Property is: ", car[key]);
// }

for (let key in car) {
  console.log("Key is: ", key, "Property is: ", car[key]);
}





// Here we are calling Object to access tools related to Objects

// Getting all the keys from an Object
// Object.keys(your_object)
console.log(Object.keys(car))

// Getting all the values from an Object
// Object.values(your_object)
console.log(Object.values(car))

// Getting all key and values from an Object
// Object.entries(your_object)
console.log(Object.entries(car));

/* Checking if a key exists
1. 
if (key in Object) { returns true or false
}
2. objectName.hasOwnProperty(keyName) returns true or false
3. Object.hasOwn(objectName, keyName) returns true or false

*/


if ("model" in car) {
  console.log("Model is in car")
} else {
    console.log("Model is not in car")
}


console.log(car.hasOwnProperty("model"));

console.log(Object.hasOwn(car, "model"));