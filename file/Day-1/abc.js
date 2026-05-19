// let n = 7;

// for (let i = 1; i <= n; i++) {
//     if (i == 4) {
//         continue;
//     }
//     console.log(i);
// }



// function sum(a){
//     let total = a;
//     console.log(total);
// };
// sum(10, 20, 30);      //in this case the output will be 10 

// function sum(...a){
//     let total = a[0] + a[1] +a[2];
//     console.log(total);
// };
// sum(10, 20, 30);      


// let a = {
//     title: "Hello",
//     tags: ["Ok","done", "test"],
//     des: "Hello Guys",
//     number: 1,
// };

// function obj1(data) {
//     console.log(data.title);
//     a.tags.forEach(data => {
//         console.log(data);
//     });
//     console.log(data.des);
//     console.log(data.number);
// }

// obj1(a);


// let student = [
// {
//     name: "SUdeep",
//     course: "Bit",
//     branch: "Programming",
// },
// {
//     name: "Mukesh",
//     course: "Bit",
//     branch: "Mechanical",
// },
// {
//     name: "Sushant",
//     course: "CA",
//     branch: "Commarce",
// },
// {
//     name: "Asmit",
//     course: "Bit",
//     branch: "Networking",
// },
// {
//     name: "Rohit",
//     course: "Mit",
//     branch: "Mechanical",
// }
// ];


// student
//   .filter(val => val.branch === "Mechanical" && val.course === "Bit")
//   .map(val => console.log(val.name));



let students = [
    { id: 1, name: "Rinku", course: "BTech", branch: "CSE" },
    { id: 2, name: "Rohit", course: "BCSIT", branch: "Civil" },
    { id: 3, name: "Virat", course: "BTech", branch: "CSE" },
    { id: 4, name: "Mukesh", course: "BTech", branch: "Mechanical" },
    { id: 5, name: "Aksar", course: "BTech", branch: "Civil" },
    { id: 6, name: "Suman", course: "BCA", branch: "IT" },
    { id: 7, name: "Ankit", course: "BSc", branch: "Physics" },
    { id: 8, name: "Pooja", course: "BCA", branch: "IT" },
    { id: 9, name: "Neha", course: "BTech", branch: "ECE" },
    { id: 10, name: "Amit", course: "BTech", branch: "Civil" },
    { id: 11, name: "Kiran", course: "BCSIT", branch: "CSE" },
    { id: 12, name: "Sunil", course: "BTech", branch: "Mechanical" },
    { id: 13, name: "Ramesh", course: "BSc", branch: "Math" },
    { id: 14, name: "Sita", course: "BTech", branch: "Computer" },
    { id: 15, name: "Gopal", course: "BTech", branch: "CSE" },
  ];


//   1- WAP to filter and print only those students who statisfy either of the following conditions:
// - Course is BTech and Branch is CSE
// students
// .filter(val => val.branch === "CSE" && val.course === "BTech")
// .map(val=> console.log(val.name));

// // - COurse is BCSIT and Branch is Civil
// students
// .filter(val=> val.course === "BCSIT" && val.branch === "Civil")
// .map(val => console.log(val.name))


// 2- Using the students array, count the number of students in each branch, and display the result in an object.
// let count = {};
// students.forEach(val => {
//   if(count[val.branch]){
//     count[val.branch]++;
//   } else {
//     count[val.branch] = 1;
//   }
// });
// console.log(count); 

// students.forEach(val => {
//   count[students.branch] = (count[students.branch] || 0) +1
// });




// 3- WAP to find students who share the same branch but are from different courses.
// let count = students.filter(val1 =>
//   students.some(val2 =>
//     val1.branch === val2.branch && val1.course !== val2.course
//   )
// );

// students.forEach((s1, i) =>
// students.slice(i+1).forEach((s2)=>{
// if(s1.branch === s2.branch && s1.course !== s2.course) {
//   console.log(s1.name, s2.branch);
// }
// }))

// 4- WAP to find the branch which has the maximum number of students.
// let branchCount = {};

// // Count of students per branch
// students.forEach(student => {
//   branchCount[student.branch] = (branchCount[student.branch] || 0) + 1;
// });

// let maxBranch = "";
// let maxCount = 0;

// // Find max num of students
// Object.keys(branchCount).forEach((branch) => {
//   if (branchCount[branch] > maxCount) {
//     maxCount = branchCount[branch];
//     maxBranch = branch;
//   }
// });

// console.log(maxBranch, ".....", maxCount);

// for (let branch in branchCount) {
//   if (branchCount[branch] > maxCount) {
//     maxCount = branchCount[branch];
//     maxBranch = branch;
//   }
// }

// console.log("Branch with maximum students:", maxBranch);
// console.log("Number of students:", maxCount);


// 5- WAP to sort students first by course and then by name.

students.sort((s1, s2)=>{
  if(s1.course < s2.course) return -1;
  if(s1.course > s2.course) return 1;

  if(s1.name < s2.name) return -1;
  if(s1.name > s2.name) return 1;
});

students.map(()=> console.log(students.course, "......", student.name));



// students.sort((a, b) => {
//   // First sort by course
//   if (a.course < b.course) return -1;
//   if (a.course > b.course) return 1;

//   // If course is same, sort by name
//   if (a.name < b.name) return -1;
//   if (a.name > b.name) return 1;

//   return 0;
// });

// console.log(students);
  