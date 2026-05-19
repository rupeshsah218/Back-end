// nested, callback, setTimeOut ecommerce project


// // WAP to simulate an online food ordering system using callback function(search food, order food and pay)
// function searchFood(item, message) {
//     setTimeout(() => {
//         console.log(`Searching for ${item}..,`);
//     const available = [ "pizza", "burger", "momo" ]

//     if(available.includes(item.toLowerCase())){
//         message(null, item);
//     } else {
//         message("Food not available", null);
//     }
//     }, 3000);
// }


// function orderFood(item, message){
//     setTimeout(() => {
//         let id = Math.floor(Math.random() * 999999);

//         console.log(`Ordering ${item}...`);

//         message(null, `${item} ordered successfully with Order ID: ${id}`);
//     }, 2000);
// }


// function pay(amount, message){
//     setTimeout(() => {
//         console.log(`Processing payment of rs ${amount}...`);
//         message(null, "payment successful");
//     }, 4000);
// }

// searchFood ("pizza", function (err, food){
//     if(err){
//         console.log(err);
//     } else {
//         orderFood( food, function (err, orderMsg){
//             if(err){
//                 console.log(err);
//             } else {
//                 console.log(orderMsg);

//                 pay(600, function (err, paymentMsg) {
//                     if(err){
//                         console.log(err);
//                     } else {
//                         console.log(paymentMsg);
//                         console.log("Order completed successfully")
//                     }
//                 })
//             }
//         })
//     }
// })



// // Using Promise
// function searchFood(item) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(`Searching for ${item}...`);

//             const available = ["pizza", "burger", "momo"];

//             if (available.includes(item.toLowerCase())) {
//                 resolve(item);
//             } else {
//                 reject("Food not available");
//             }
//         }, 3000);
//     });
// }

// function orderFood(item) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let id = Math.floor(Math.random() * 999999);

//             console.log(`Ordering ${item}...`);

//             resolve(`${item} ordered successfully with Order ID: ${id}`);
//         }, 2000);
//     });
// }

// function pay(amount) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(`Processing payment of rs ${amount}...`);

//             resolve("Payment successful");
//         }, 4000);
//     });
// }


// // Usage
// searchFood("momo")
//     .then((food) => {
//         console.log(`${food} is available`);
//         return orderFood(food);
//     })
//     .then((orderMessage) => {
//         console.log(orderMessage);
//         return pay(500);
//     })
//     .then((paymentMessage) => {
//         console.log(paymentMessage);
//     })
//     .catch((error) => {
//         console.log("Error:", error);
//     });



//  WAP to simulate an online book ordering system using callback function(search book, order book and pay)

// function searchBook(bookname) {
//     return new Promise((res, rej) => {
//         setTimeout(() => {
//             console.log(`Searching for ${bookname}`);

//             const available = [
//                 "the alchemist",
//                 "rich dad poor dad",
//                 "harry potter",
//                 "atomic habits",
//                 "clean code"
//             ];

//             if (available.includes(bookname.toLowerCase())) {
//                 res(bookname);
//             } else {
//                 rej("Book not available now.");
//             }
//         }, 3000);
//     });
// }

// function bookorder(bookname) {
//     return new Promise((res, rej) => {
//         console.log("Your order is being processed");

//         setTimeout(() => {
//             let id = Math.floor(Math.random() * 999999);

//             console.log(`Ordering ${bookname}`);

//             res(`${bookname} is ordered successfully with order ID: ${id}`);
//         }, 4000);
//     });
// }

// function pay(amount) {
//     return new Promise((res, rej) => {
//         console.log(`Payment is being processed of Rs ${amount}`);

//         setTimeout(() => {
//             res("Payment Successful");
//         }, 3000);
//     });
// }

// // Usage

// searchBook("the alchemist")
// .then((book) => {
//     console.log(`${book} is available`);
//     return bookorder(book);
// })
// .then((orderMessage) => {
//     console.log(orderMessage);
//     return pay(1000);
// })
// .then((paymentMessage) => {
//     console.log(paymentMessage);
// })
// .catch((error) => {
//     console.log("Error:", error);
// });


// // Movie Ticket Booking System ["avatar", "inception", "interstellar", "joker"]

// function movieSearch(name){
//     return new Promise((res, rej)=>{
//         let available = ["avatar", "inception", "interstellar", "joker"];

//         setTimeout(() => {
//             console.log(`Searching for ${name}`);

//             if( available.includes(name.toLowerCase())){
//                 res(`Searching for ${name}`);
//             } else {
//                 rej("Movie is not available");
//             }
//         }, 3000);
//     });
// }

// // Ordermovie

// function orderMovie(name){
//     return new Promise((res, rej)=>{
//         console.log(`Order of Movie ticket is being placed`);

//         setTimeout(() => {
//             let id = Math.floor(Math.random()*999999);

//             res(`Your order being placed with id of ${id}`);
//         }, 3000);
//     });
// }

// function payment(amount){
//     return new Promise((res, rej)=>{
//         console.log(`payment is being processed of Rs ${amount}`);
//         setTimeout(() => {
//             res(`Order plced successfully`);
//         }, 4000);
//     });
// }

// // use
// movieSearch("avatar")
// .then((movie)=>{
//     console.log(`${movie} is available`);
//     return orderMovie(movie);
// })
// .then((orderMsg)=>{
//     console.log(orderMsg);
//     return payment(500);
    
// })
// .then((paymentMsg)=>{
//     console.log(paymentMsg);
// })
// .catch((error)=>{
//     console.log("Error:", error);
// });


