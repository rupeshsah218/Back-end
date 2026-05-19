// function Category(category) {
//     this.category = category;
// }

// // Correct: prototype (small p)
// Category.prototype.printHello = function () {
//     console.log("hello", this.category);
// };

// function Food(name, price, category) {
//     this.name = name;
//     this.price = price;


//     Category.call(this, category);
// }
// Food.prototype = Object.create(Category.prototype);

// Food.prototype.constructor = Food;

// let newFood = new Food("pizza", 1234, "fast food");

// newFood.printHello();


// prototype inheritance


// const animals ={
// sound(){
//     console.log("Animals mark sound")
// },
// };

// const dog=Object.create(animals)
// dog.data=function(){
//     console.log("Dog braks")
// };
// dog.sound();
// dog.data();



// constructor funcation inheritance




// Class inheritance


// class Animal{
//     constructor (name){
// this.name=name;
//     }
    


// sound(){
//     console.log(this.name+"Makes sound");
// }
// }


// class Dog extends Animal{
//     constructor(name,breed){
//         super(name);
//         this.breed=breed;
//     }


// break(){
//     console.log(this.name+"bark");

// }
// }

// const d1=new Dog("Tommy","Husky")
// console.log(d1);
// d1.break();




// single inheritance

// class Animal{
//     eat(){
//         console.log("Eating...........");
//     }
// }


// class Dog extends Animal{
//     bark(){
//         console.log("barking.........");
//     }
// }

// const d=new Dog();
// d.eat();
// d.bark();





