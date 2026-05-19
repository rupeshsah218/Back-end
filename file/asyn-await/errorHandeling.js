function movieSearch(name) {
    return new Promise((res, rej) => {
        let available = ["avatar", "inception", "interstellar", "joker"];

        setTimeout(() => {
            console.log(`Searching for ${name}`);

            if (available.includes(name.toLowerCase())) {
                res(name.toLowerCase());
            } else {
                rej("Movie is not available");
            }
        }, 3000);
    });
}

function orderMovie(name) {
    return new Promise((res, rej) => {
        console.log(`Order of ${name} ticket is being placed`);

        setTimeout(() => {
            let id = Math.floor(Math.random() * 999999);
            console.log(`Your order id is ${id}`);
            res({ id, movie: name });
        }, 3000);
    });
}

function payment(amount, orderId) {
    return new Promise((res, rej) => {
        console.log(`Payment is being processed of Rs ${amount}`);

        setTimeout(() => {
            res(`Order ${orderId} placed successfully`);
        }, 4000);
    });
}

movieSearch("avatar")
.then((movie) => {
    return orderMovie(movie);
})
.then((order) => {
    return payment(500, order.id);
})
.then((status) => {
    console.log(`Payment successful: ${status}`);
})
.catch((err) => {
    console.log("Error:", err);
})
.finally(() => {
    console.log("Process completed");
});


