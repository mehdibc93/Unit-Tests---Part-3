const { calculate } = require('../calculator');

test('addition', () => {
    expect(calculate('2+3')).toBe(5);
});

test('soustraction', () => {
    expect(calculate('5-3')).toBe(2);
});

test('multiplication', () => {
    expect(calculate('5*3')).toBe(15);
});

test('division', () => {
    expect(calculate('10/5')).toBe(2);
});

test('priorite', () => {
    expect(calculate('2+3*4')).toBe(14);
});

test('parentheses', () => {
    expect(calculate('(2+3)*4')).toBe(20);
});

test('expression invalide', () => {
    expect(() => calculate('2+bad')).toThrow();
});