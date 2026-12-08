function MonthName(month){
    if (month === 1) {
        return "January";
    } else if (month === 2) {
        return "February";
    } else if (month === 3) {
        return "March";
    } else if (month === 4) {
        return "April";
    } else if (month === 5) {
        return "May";
    } else if (month === 6) {
        return "June";
    } else if (month === 7) {
        return "July";
    } else if (month === 8) {
        return "August";
    } else if (month === 9) {
        return "September";
    } else if (month === 10) {
        return "October";
    } else if (month === 11) {
        return "November";
    } else if (month === 12) {
        return "December";
    }else {
        return "Invalid month";
    }
}
module.exports=MonthName;

const test = require('node:test');
const assert = require('node:assert/strict');

// Keep your MonthName function above here

test('returns January for 1', () => {
  assert.strictEqual(MonthName(1), 'January');
});

test('returns May for 5', () => {
  assert.strictEqual(MonthName(5), 'May');
});

test('returns December for 12', () => {
  assert.strictEqual(MonthName(12), 'December');
});

test('returns Invalid month for 0', () => {
  assert.strictEqual(MonthName(0), 'Invalid month');
});

test('returns Invalid month for 13', () => {
  assert.strictEqual(MonthName(13), 'Invalid month');
});

test('returns Invalid month for negative numbers', () => {
  assert.strictEqual(MonthName(-1), 'Invalid month');
});

test('returns Invalid month for non-number input', () => {
  assert.strictEqual(MonthName('abc'), 'Invalid month');
});