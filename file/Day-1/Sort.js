// // Bubble short moves the grater value to right where select short works opposite
// let students = [
//     { id: 1, name: "Rinku", course: "BTech", branch: "CSE" },
//     { id: 2, name: "Rohit", course: "BCSIT", branch: "Civil" },
//     { id: 3, name: "Virat", course: "BTech", branch: "CSE" },
//     { id: 4, name: "Mukesh", course: "BTech", branch: "Mechanical" },
//     { id: 5, name: "Aksar", course: "BTech", branch: "Civil" },
//     { id: 6, name: "Suman", course: "BCA", branch: "IT" },
//     { id: 7, name: "Ankit", course: "BSc", branch: "Physics" },
//     { id: 8, name: "Pooja", course: "BCA", branch: "IT" },
//     { id: 9, name: "Neha", course: "BTech", branch: "ECE" },
//     { id: 10, name: "Amit", course: "BTech", branch: "Civil" },
//     { id: 11, name: "Kiran", course: "BCSIT", branch: "CSE" },
//     { id: 12, name: "Sunil", course: "BTech", branch: "Mechanical" },
//     { id: 13, name: "Ramesh", course: "BSc", branch: "Math" },
//     { id: 14, name: "Sita", course: "BTech", branch: "Computer" },
//     { id: 15, name: "Gopal", course: "BTech", branch: "CSE" },
//   ];


//   // 5- WAP to sort students first by course and then by name.

// students.sort((s1, s2)=>{
//   if(s1.course < s2.course) return -1;
//   if(s1.course > s2.course) return 1;

//   if(s1.name < s2.name) return -1;
//   if(s1.name > s2.name) return 1;
// });

// students.map(()=> console.log(students.course, "......", student.name));



// // Callback function
// function sayHello(){
//   console.log("Hello Call back function");
// };

// function greetUser(data){
//   console.log("user Greeting");
//   data();
// };

// greetUser(sayHello);


// hosting function

// hello();

// function hello(){
//   console.log("first");
// }



// closures function: 

// {
//   function counter(){
//     let count=0;
//     return function(){
//       count++;
//       console.log(count);
//     };
//   }
//   let mycounter = counter();
//   mycounter();
// }


// coersion function

{
  let a = 1 +[] + 0; 
  console.log(a);
  let b = {} + [];
  console.log(object)
  let c = [] == false;
  console.log(c);
  let d = [] + false;
  console.log(d);
  let e = [] + false -null+ true
  console.log(e);              //output is NAN
  let f = "10" -5;
  console.log(f)               //
  let g = "6" * 2;             // add the data and give ans 12 
  console.log(g);
  console.log([] + []);
  console.log(null == undefined);
  console.log(null === undefined);
}