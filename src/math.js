'use strict';

/**
 * Adds two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
    return a + b;
}

/**
 * Limits x to the closed range [min, max].
 * @param {number} x
 * @param {number} min
 * @param {number} max
 * @returns {number}
 * @throws {TypeError} if any argument is not a finite number
 * @throws {RangeError} if min > max
 */
function clamp(x, min, max) {
    if (![x, min, max].every((n) => typeof n === 'number' && Number.isFinite(n))) {
        throw new TypeError('x, min and max must be finite numbers');
    }
    if (min > max) {
        throw new RangeError('min must be <= max');
    }
    return Math.min(Math.max(x, min), max);
}

module.exports = { add, clamp };
