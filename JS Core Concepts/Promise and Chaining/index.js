// const cart = ["kurta", "shirt", "phant"];

//Four Async methods - createOrder, proceedToPayment, showOrderSummary, updateWallet

const cart = [
  {
    id: 1,
    itemName: 'Shoes',
    itemPrice: 2000
  },
  {
    id: 2,
    itemName: 'Paint',
    itemPrice: 2500
  },
  {
    id: 3,
    itemName: 'Kurta',
    itemPrice: 1500
  }
];

//Consumer
createOrder(cart)
  .then(function ({ orderId, purchasedItem }) {

    const orderDetails = { purchasedItem, orderId }; 
    console.log(orderDetails);
    return orderDetails;
  }) //attach the cb fun to it
  .then(function (orderDetails) {
    return proceedToPayment(orderDetails); // return a promise
  })
  // .then(function (paymentInfo) {
  //   console.log(paymentInfo);
  // }) //attach failure cb fun using catch to the promise object
  .then(function (orderStatus) {
    console.log(orderStatus);
    return showOrderSummary(orderStatus);
  })
  .then(function (orderHistory) {
    return updateWallet(orderHistory);
  })
  .then(function (res) {
    console.log(res);
  })
  .catch(function (err) {
    console.log(err.message);
  })
  .then(function (orderId) {
    console.log("No Matter what happens i will be definetly called");
  })


let walletBalance = 25000;

//Validate Cart
function validateCart({ purchasedItem }) {
  return !!purchasedItem;
}

// Mock: simple ID generator
function generateSimpleId() {
  return "ORDER-" + Math.floor(Math.random() * 10000);
}

//Producer
function createOrder(cart) {
  const pr = new Promise(function (resolve, reject) {

    const purchasedItem = [cart[0], cart[1]];

    if (!validateCart({ purchasedItem })) {
      const err = new Error("Cart is not valid");
      reject(err);
    }

    const orderId = generateSimpleId();
    
    if (orderId) {
      setTimeout(function () {
        resolve({ orderId, purchasedItem });
      }, 5000);
    }
  })
  return pr;
}


function proceedToPayment(purchasedItem) {
  //new promise is a constructor
  return new Promise(function (resolve, reject) {
    if (purchasedItem) {
      resolve({ paymentStatus: 1, message: "Payment Successful", ...purchasedItem });
    } else {
      reject(new Error("Payment Failed"));
    }
  })
}

function showOrderSummary(orderStatus) {
  return new Promise(function (resolve, reject) {
    if (orderStatus.paymentStatus === 1) {
      resolve({ status: "Success", cart: "Something we buy", orderStatus });
    } else {
      reject(new Error("Not updated"));
    }
  })
}


function updateWallet(orderHistory) {
  console.log(orderHistory);
  return new Promise(function (resolve, reject) {
    if (orderHistory.status == "Success") {
      let orderAmt = orderHistory.orderStatus.purchasedItem
        .map((el) => el.itemPrice)
        .reduce((sum, price)=>sum+price,0);
      walletBalance = walletBalance - orderAmt;
      resolve({ updateWallet: walletBalance, message: "wallet is updated", orderHistory });
    }
  })
}

