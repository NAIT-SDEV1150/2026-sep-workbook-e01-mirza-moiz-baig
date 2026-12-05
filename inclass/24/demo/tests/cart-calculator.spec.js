import { describe, expect, it } from 'vitest';
import { calculateCartTotal } from '../src/cart-calculator';

describe('cart calculations', () => {
  it('calculates a line total', () => {
    // arrange: create one cart item
    const given = [{ price: 5, quantity: 3}];
    // Act: call calculateCartTotal()
    const actual = calculateCartTotal(given);
    // Assert: expect the result to match price * quantity
    expect(actual).toBe(15);
  });

  it('calculates a total from several items', () => {
    // arrange: create one cart item
    const given = [{ price: 7.5, quantity: 2},
        { price:  1.25, quantity: 4}];
        // act
        const actual = calculateCartTotal(given);
        // assert
        expect(actual).toBe(20);
  });

  it('applies a percentage discount', () => {
        // arrange: create multiple cart items
        const givenCart = [{ price: 7.5, quantity: 2},
        { price:  1.25, quantity: 4}];
        const givenDiscount = 0.10;
        // Act
        const actual = calculateCartTotal(givenCart, givenDiscount);
        // Assert
        expect(actual).toBe(18);
  });

  it.each([1.01, -0.01])
  ('throws a useful error for an invalid discount rate', (givenDiscount) => {
            // arrange: create multiple cart items
        const givenCart = [{ price: 7.5, quantity: 2},
        { price:  1.25, quantity: 4}];
        // Act
        const actual = () => calculateCartTotal(givenCart, givenDiscount);
        // Assert
        expect(actual).toThrow(RangeError);
        expect(actual).toThrow('between 0 and 1');
  });
});