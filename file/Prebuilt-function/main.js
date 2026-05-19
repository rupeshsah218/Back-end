// setTimeout(() => {
//     console.log("settimeout");
// }, 1000);

// console.log("first");


// // (normal first then negative number after that positive number)
// // first will be printed first because it dont brake where setinterval breaks for atleast for few time.

// setTimeout(() => {
//     console.log("hello")
// }, -2000);


// // Callback function in synchronous programming
// function sum(a, b) {
//     console.log(a + b);
// };
// // we can use sumcallback or anythinf instead of sum
// function calculator(a, b, sum){
//     sum(a,b);
// };
// calculator(1,2, sum);

// // or we can use
// calculator(1, 2, (a, b) => {
//     console.log(a + b)
// });


// // settimeout is also a callback but for asynchronous programming
// setTimeout(() => {
//     console.log("hello");
// }, 3000);
// // or this can be written as 

// const duration =() =>{
//     console.log("Hello1");
// };
// setTimeout(duration, 4000);


// callback hell:
// function getData(dataId, getNextData){
//     setTimeout(()=>{
//         console.log("data", dataId);
//         if(getNextData){
//             getNextData();
//         }
//     }, 2000);
// };

// // callback hell example:
// getData(1, ()=>{
//     console.log("getting data 2....");
//     getData(2, ()=>{
//         console.log("getting data 3....");
//         getData(3, ()=>{
//             console.log("getting data 4....");
//             getData(4);
//         });
//     });
// });


// #Promises:
let promise = new Promise((resolve, reject)=>{
    console.log("Ia am a promise");
    resolve(123);
});


// For date 
console.log(new Date().getFullYear());
console.log(new Date().getUTCFullYear());

searchFood("pizza")
    .then((food) => {
        return orderFood(food);
    })
    .then((orderMsg) => {
        console.log(orderMsg);

        return pay(600);
    })
    .then((paymentMsg) => {
        console.log(paymentMsg);
        console.log("Order completed successfully");
    })
    .catch((err) => {
        console.log(err);
    });