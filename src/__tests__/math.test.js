'use strict';

const { add, clamp } = require('../math');

describe('clamp', () => {
    it('AC1: returns x unchanged when inside the range', () => {
        expect(clamp(5, 0, 10)).toBe(5);
        expect(clamp(0, 0, 10)).toBe(0);
        expect(clamp(10, 0, 10)).toBe(10);
        expect(clamp(1, 5, 5)).toBe(5);
    });

    it('AC2: returns min below and max above the range', () => {
        expect(clamp(-3, 0, 10)).toBe(0);
        expect(clamp(42, 0, 10)).toBe(10);
    });

    it('AC3: throws RangeError when min > max', () => {
        expect(() => clamp(1, 10, 0)).toThrow(RangeError);
        expect(() => clamp(1, 10, 0)).toThrow('min must be <= max');
    });

    it('AC4: throws TypeError for non-finite or non-number arguments', () => {
        const msg = 'x, min and max must be finite numbers';
        expect(() => clamp(NaN, 0, 10)).toThrow(TypeError);
        expect(() => clamp(NaN, 0, 10)).toThrow(msg);
        expect(() => clamp(1, -Infinity, 10)).toThrow(msg);
        expect(() => clamp(1, 0, Infinity)).toThrow(msg);
        expect(() => clamp('5', 0, 10)).toThrow(msg);
        expect(() => clamp(1, undefined, 10)).toThrow(msg);
    });

    it('checks argument types before the min > max range', () => {
        expect(() => clamp(NaN, 10, 0)).toThrow(TypeError);
    });
});

describe('add', () => {
    it('adds two positive numbers', () => {
        expect(add(2, 3)).toBe(5);
    });

    it('handles negatives and zero', () => {
        expect(add(-2, 2)).toBe(0);
        expect(add(0, 0)).toBe(0);
    });
});
