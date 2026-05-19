// const promise1 = new Promise(function (res, rej){
//     const data = true;
//     if(data){
//         res("promise resolved");
//     }
//     rej("data is empty");
// });

// promise1
// .then(function success(result){
//     console.log(result);
// })
// .catch(function error(err){
//     console.log(err);
// });
// // this will give promise resolved because data is true

// // using empty data
// const promise1 = new Promise(function (res, rej){
//     const data = !true;
//     if(data){
//         res("promise resolved");
//     }
//     rej("data is empty");
// });

// promise1
// .then(function success(result){
//     console.log(result);
// })
// .catch(function error(err){
//     console.log(err);
// });

// // this will show error because data is not true









// return new Promise((res, rej) =>{
//     console.log("hello1");
// }, 4000);

// function a(){
//     return new Promise((res, rej)=>{
//         setTimeout(() => {
//             console.log("hello1");
//         }, 4000);
//     });
// }

// function b(){
//     return new Promise((res, rej)=>{
//         setTimeout(() => {
//             console.log("hello2");
//         }, 5000);
//     });
// }

// function c(){
//     return new Promise((res, rej)=>{
//         setTimeout(() => {
//             console.log("hello3");
//         }, 3000);
//     });
// }

// function d(){
//     return new Promise((res, rej)=>{
//         setTimeout(() => {
//             console.log("hello4");
//         }, 1000);
//     });
// }

// a().then( function success(result){
//     console.log(result);
// })
// .catch(function error(err){
//     console.log(err);
// });

// b().then(function success(result){
//     console.log(result);
// })
// .catch(function error(err){
//     console.log(err);
// });

// c().then(function success(result){
//     console.log(result);
// })
// .catch(function error(err){
//     console.log(err);
// });

// d() .then(function success(result){
//     console.log(result);
// })
// .catch(function error(err){
//     console.log(err);
// });

// ......................all.................................
// let x = Promise.all([a(), b(), c()]) .then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err);
// });


// ..............allsettled..................
// Promise.allSettled([a(), b(), c()])
// .then((data)=>{
//     console.log(data);
// })
// .catch((error)=>{
//     console.log(error);
// });

// ............reace Promise............
// Promise.race([a(), b(), c()])
// .then((data)=>{
//     console.log(data);
// })
// .catch((error)=>{
//     console.log(error);
// });

// ..............any Promise.....
// Promise.any([a(), b(), c()])
// .then((data)=>{
//     console.log(data);
// })
// .catch((error)=>{
//     console.log(error);
// });



const students = [
    {id:1, name: "Sudeep Yadav", roll:19},
    {id:2, name: "Sushant Yadav", roll:18},
];

// const student = students.find((s)=>{
//     return s.roll === 19;
// });

// console.log(student.name);

// check whos name is sudeep and print his roll
const student = students.find(s =>
    s.name.toLowerCase().startsWith("sudeep")
);

if (student) {
    console.log(`${student.name} is roll no ${student.roll} of the class`);
} else {
    console.log("Student not found");
}
