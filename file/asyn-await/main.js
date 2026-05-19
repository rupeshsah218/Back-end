
// Movie Ticket Booking System ["avatar", "inception", "interstellar", "joker"]

function movieSearch(name){
    return new Promise((res, rej)=>{
        let available = ["avatar", "inception", "interstellar", "joker"];

        setTimeout(() => {
            console.log(`Searching for ${name}`);

            if( available.includes(name.toLowerCase())){
                res(`Searching for ${name}`);
            } else {
                res("Movie is not available");
            }
        }, 3000);
    });
}

// Ordermovie

function orderMovie(name){
    return new Promise((res, rej)=>{
        console.log(`Order of Movie ticket is being placed`);

        setTimeout(() => {
            let id = Math.floor(Math.random()*999999);
            console.log(`Your order id is ${id}`);
            res(`Your order being placed with id of ${id}`);
        }, 3000);
    });
}

function payment(amount){
    return new Promise((res, rej)=>{
        console.log(`payment is being processed of Rs ${amount}`);
        setTimeout(() => {
            res(`Order plced successfully`);
        }, 4000);
    });
}

// use async await

async function movieTicket(item) {
    let res1 = await movieSearch(item);
    let res2 = await orderMovie(res1.item);
    let res3 = await payment(500);
    return res3;
}

movieTicket("avatar").then((status) => {
    console.log(`Payment successfully with status ${status}`)
})




