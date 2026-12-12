const products = [
  {name:'Notebook', price:80},
  {name:'Pen set', price:50},
  {name:'Desk lamp', price:450}
];

function total(counts, code = '') {
  const subtotal = products.reduce((sum, item, i) => {
    if (!Number.isSafeInteger(counts[i]) || counts[i] < 0 || counts[i] > 99)
      throw new RangeError('Quantity must be between 0 and 99');
    return sum + item.price * counts[i];
  }, 0);
  const discount = code.trim().toUpperCase() === 'SAVE10' ? subtotal / 10 : 0;
  return {subtotal, discount, due: subtotal - discount};
}

if (typeof module !== 'undefined') module.exports = {total};
