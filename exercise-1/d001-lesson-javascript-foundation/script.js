
// function calculateMemberTotal(unitPrice, quantity, isMember,){
//     let subtotal;
//     let discountPrice;

//     if (quantity <= 0){
//         return null;
//     }

//     subtotal = unitPrice * quantity;
//     discountPrice = subtotal - quantity;
        
//     if (isMember === true || subtotal >= 50){
//         return (subtotal + 0);
//     }else if(isMember === false || subtotal <= 50){
//         return (subtotal + 5);
//     }

//     if (quantity >= 10){
//         return discountPrice;
//     }
// }

function calculateMemberTotal(unitPrice, quantity, isMember) {
  if (quantity <= 0) {
    return null;
  }

  const subtotal = (quantity >= 10 ? unitPrice - 1 : unitPrice) * quantity;
  const deliveryFee = isMember || subtotal >= 50 ? 0 : 5;

  return subtotal + deliveryFee;
}

console.log (calculateMemberTotal(12, 3, false))
console.log (calculateMemberTotal(12, 3, true))
console.log (calculateMemberTotal(12, 0, true))
console.log (calculateMemberTotal(6, 9, false))
console.log (calculateMemberTotal(6, 10, false))
console.log (calculateMemberTotal(5, 10, false))
console.log (calculateMemberTotal(5, 10, true))