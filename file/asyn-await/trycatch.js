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
      let status = false;
      if (status) {
        res(status);
      } else {
        rej(new Error(`Payment rejected ${status}`));
      }
      console.log(`Payment successfull with status ${status}`);
    }, 4000);
  });
}

// using try catch
async function movieTicket(item) {
  try {
    let res1 = await movieSearch(item);
    let res2 = await orderMovie(res1.item);
    let res3 = await payment(500);
    return res3;
  } catch (error) {
    console.log(error)
  } finally {
    console.log(`Process Completed`);
  }
}

movieTicket("avatar");
