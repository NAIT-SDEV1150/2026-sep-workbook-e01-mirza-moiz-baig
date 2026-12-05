import { describe, expect, it } from 'vitest';
import { formatCurrency, pluralizeItem } from '../src/formatter';

describe('formatters', () => { // group the related tests.
    it.each([
        {
            amount: 12.5, expected: '$12.50'
        },
        {
            amount: 42, expected: '$42.00'
        }
    ])
    ('formats money for canadian english readers', ({amount, expected}) => {
        // Arrange
        // Act
        const result = formatCurrency(amount);
        // Assert
        expect(result).toBe(expected);
    }) // test or it, both mean the same thing

    it('uses the singular word item for a count of 1', () => {
        // Arrange
        const count = 1; 
        // Act
        const label = pluralizeItem(count);
        // Assert
        expect(label).toBe('1 item');
    });


    it('uses the plural word items for any other count', () => {
        // Arrange
        const counts = [0, 2, 10];
        // Act
        const labels = counts.map(pluralizeItem);
        // Assert
        expect(labels).toEqual(['0 items', '2 items', '10 items']);
    })
})