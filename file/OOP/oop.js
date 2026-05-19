// // Object
// let obj = {
//     username : "clouds",
//     email: "cloudbepalweb32@gmail.com",
//     printName(){
//         return this.username;
//     },
// };

// console.log(obj.username);
// console.log(obj.printName());

// ....................................................
// // using new keyword
// function Product(a, b){
//     this.name = a;
//     this.email = b;
//     this.printName = function(){
//         return this.name;
//     };
// }

// const p1 = new Product("Clouds", "cloudbepalweb32@gmail.com");

// console.log(p1.printName());
// ....................................................................


// let obj1 = { a: 5 };
// let obj2 = Object.create(obj1);
// console.log(obj2);            //this will pass empty {}
// console.log(obj2.a);          //now this will give the value. it is used to data safety

// ........................................................................

// using class
// class Product {
//     constructor(name, email){
//         this.name = name;
//         this.email = email;
//     }

//     getInfo(){
//         return `${this.email} belong to ${this.name}`;
//     };
// }


// let p2 = new Product("Clouds", "cloudbepalweb32@gmail.com");
// console.log(p2.getInfo());

// ...................................................................................

// // Prototype

// const person = {
//     greet: function(){
//         return "hello" + this.name;
//     },
// }

// const student = {
//     name: "Sudeep",
// };
// student.__proto__ = person;
// console.log(student.greet());
//....................................................................................


// // Call 
// function Category(category) {
//     this.category = category;
// }

// function Food(name, email, category) {
//     this.name = name;
//     this.email = email;

//     Category.call(this, category);

//     console.log(this);
// }

// new Food("Pizza", 1234, "fast food");

// ..........................................................................................
// // Types of scope in oop: public, private and protected
// // inheritance:

// function Category(category) {
//     this.category = category;
//     let a = 10;
//     console.log(this);
// }

// Category.prototype.printHello = function(){
//     console.log("hello", this, this.a);
// };

// function Food(name, price, category) {
//     this.name = name;
//     this.price = price;

//     Category.call(this, category);

// }
// Food.prototype = Object.create(Category.prototype);
// let newFood = new Food("Pizza", 1234, "fast food");
// newFood.printHello();

// ..........................................................................................

// // prototype  inheritance

// const animal = {
//     sound() {
//         console.log("Animal makes sound");
//     },
// };

// const dog = Object.create(animal);

// dog.data = function(){
//     console.log("Dog Barks");
// };

// dog.sound();
// dog.data();

// ..........................................................................................

// // constructor function inheritance:(prototype constructor)

// function Animal(name){
//     this.name = name;
// }

// Animal.prototype.sound = function(){
//     console.log(this.name + " makes sound");
// };

// function Dog(name, breed){
//     Animal.call(this, name);
//     this.breed = breed;
// }

// Dog.prototype = Object.create(Animal.prototype);
// Dog.prototype.constructor = Dog;

// Dog.prototype.bark = function(){
//     console.log(this.name + " barks");
// }

// let d1 = new Dog("Tommy", "Husky");
// console.log(d1);
// d1.sound();
// d1.bark();


// ..........................................................................................
// giving value to parent of child using super
// class inheritance

// class Animal {
//     constructor(name){
//         this.name = name;
//     }
//     sound(){
//         console.log(this.name + " makes sound");
//     }
// }

// class Dog extends Animal {
//     constructor(name, breed){
//         super (name);
//         this.breed = breed;
//     }
//     bark(){
//         console.log(this.name + " barks");
//     }
// }

// const d1 = new Dog("Tommy", "Husky");
// console.log(d1);
// d1.sound();
// d1.bark();

// ..........................................................................................

// Single inheritance

// class Animal{
//     eat(){
//         console.log("Eating........");
//     }
// }

// class Dog extends Animal {
//     bark(){
//         console.log("Barking....");
//     }
// }

// const d = new Dog ();
// d.eat();
// d.bark();

// multilevel inheritance

// class Animal {
//     eat(){
//         console.log("Eating.........");
//     }
// }

// class Dog extends Animal{
//     bark(){
//         console.log("Barking......");
//     }
// }

// class puppy extends Dog{
//     cry(){
//         console.log("puppy cry.....");
//     }
// }

// const p=new puppy();
// p.eat();
// p.bark();
// p.cry();



// Hierarchical Inheritance

// class Animal {
//     eat(){
//         console.log("Eating.........");
//     }
// }

// class Dog extends Animal{
//     bark(){
//         console.log("Dog barks......");
//     }
// }

// class cat extends Animal{
//     Meow(){
//         console.log("cat Meow....");
//     }
// }

// const d=new Dog();
// const c=new cat();

// d.eat();
// d.bark();
// c.eat();
// c.Meow();

// Multiple Inheritance

const canEat={
    eat(){
        console.log("Eating ...");
    },
};


const canWalk={
    Walk(){
        console.log("Walking..");
    },
};

class Human{}
Object.assign(Human.prototype,canEat,canWalk);
const h1=new Human();
h1.eat();
h1.Walk();