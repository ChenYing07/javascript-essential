
function calculateMemberTotal(unitPrice, quantity, isMember,){
    let subtotal;
    let deliveryFee;

    if (quantity <= 0){
        return null;
    }

    subtotal = unitPrice * quantity;

    if (quantity >= 10){
        subtotal = subtotal - quantity;
    }
    
    deliveryFee = isMember || subtotal >= 50 ? 0 : 5;

    

    return subtotal + deliveryFee;
}

 
console.log (calculateMemberTotal(12, 3, false))
console.log (calculateMemberTotal(12, 3, true))
console.log (calculateMemberTotal(12, 0, true))
console.log (calculateMemberTotal(6, 9, false))
console.log (calculateMemberTotal(6, 10, false))
console.log (calculateMemberTotal(5, 10, false))
console.log (calculateMemberTotal(5, 10, true))

function calculateOrderTotal(unitPrice, quantity) {
  const subtotal = unitPrice * quantity;

  if (subtotal >= 50) {
    return subtotal;
  }

  if (quantity <= 0) {
    return null;
  }

  return subtotal + 5;
}
console.log(calculateOrderTotal(10, 5))
console.log(calculateOrderTotal(4, 5))
console.log(calculateOrderTotal(10, 0))