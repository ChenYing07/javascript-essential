function collectBargains(prices, maxPrice){
  const cart = [];

  for (const price of prices) {
    if (price <= maxPrice) {
      cart.push(price);
    }
  }

  return cart;
}

const prices = [12, 5, 30, 8];

console.log(collectBargains(prices, 10));
console.log(prices);
console.log (collectBargains([12, 5, 30, 8], 10));
console.log(collectBargains([12, 5, 30, 8], 12));
console.log(collectBargains([12, 5, 30, 8], 4));
console.log(collectBargains([], 10));

for (let index = 0; index <= prices.length; index += 1) {
  console.log(index, prices);
}