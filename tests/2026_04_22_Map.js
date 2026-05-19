//Map -  key and value we can store data
//keys can be any data type (stringify, number ,object fucntion)
// let Demo ={


// }

const map = new Map();

//Add key value pairs using set
//set - Adds a new element with a specified key and value to the Map. If an element with the same key already exists
// The element will be updated.
map.set("name", "Rohit");
map.set("age", 30);
map.set("Course", "Playwright");

console.log("ial maInitp :", map)
map.set("age", 40);
console.log("After updating age :", map)

//access values using get
console.log("name :", map.get("name")); //
console.log("Age :", map.get("age")); //
console.log("Course :", map.get("Course")); //

//check if a key exists using has
console.log("has name ", map.has("name")) //true
console.log("has name1 ", map.has("name1")) //false

//size (numenr of entries)
console.log("Map Size:", map.size);

for (let key of map.keys()) {
    console.log("key :", key);
}

for (let value of map.values()) {
    console.log("Value :", value);
}

for (let [key, value] of map.entries()) {
    console.log(`${key} = ${value}`);
}

//javascript 
//python - 
//java

//method - ()
//properties -no need to add ()

//Map and object
//collection key value pair , collection of key vlue pair

//Object - key - String / Any data type  - 
//object - Not Guranteed  .Maintans insertion order
//object - no direct propert - map.size

//const obj = {}.    const map = new Map();
//obj.name = "Rahul"


//map.set("name", "Rahul")

const myMap = new Map([['name', "Virat"], ["role", "QA Eng"]]);
console.log(myMap)
console.log(typeof myMap)

//Map us bultin class in javascript
//Creating instance/object of this class
