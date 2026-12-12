const test = require('node:test');
const assert = require('node:assert/strict');
const {total} = require('./site/cart');

test('empty cart', () => assert.equal(total([0,0,0]).due, 0));
test('mixed quantities', () => assert.equal(total([2,1,1]).due, 660));
test('coupon', () => assert.deepEqual(total([2,1,0], ' save10 '),
  {subtotal:210, discount:21, due:189}));
test('unknown coupon', () => assert.equal(total([1,0,0],'FREE').due,80));
test('invalid quantities', () => {
  for (const n of [-1, 1.5, 100]) assert.throws(() => total([n,0,0]), RangeError);
});
