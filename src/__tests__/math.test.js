'use strict';

const { add, clamp } = require('../math');

describe('clamp', () => {
    it('AC1: returns x unchanged when inside [min, max]', () => {
        expect(clamp(5, 0, 10)).toBe(5);
        expect(clamp(0, 0, 10)).toBe(0);
        expect(clamp(10, 0, 10)).toBe(10);
        expect(clamp(1, 5, 5)).toBe(5);
    });

    it('AC2: returns min when x is below min', () => {
        expect(clamp(-3, 0, 10)).toBe(0);
    });

    it('AC2: returns max when x is above max', () => {
        expect(clamp(42, 0, 10)).toBe(10);
    });

    it('AC3: throws RangeError when min > max', () => {
        expect(() => clamp(1, 10, 0)).toThrow(RangeError);
        expect(() => clamp(1, 10, 0)).toThrow('min must be <= max');
    });

    it('AC4: throws TypeError for non-finite or non-number arguments', () => {
        const msg = 'x, min and max must be finite numbers';
        const bad = [NaN, Infinity, -Infinity, '5', undefined, null];
        for (const b of bad) {
            expect(() => clamp(b, 0, 10)).toThrow(TypeError);
            expect(() => clamp(b, 0, 10)).toThrow(msg);
            expect(() => clamp(5, b, 10)).toThrow(msg);
            expect(() => clamp(5, 0, b)).toThrow(msg);
        }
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
