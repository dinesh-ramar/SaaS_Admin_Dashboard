import { expect, test } from 'vitest';
import { getTableState } from './table.utils.js';

test('reports loading before inspecting table data', () => {
    expect(getTableState({ loading: true, data: [] })).toBe('loading');
    expect(getTableState({ loading: true, data: [{ id: 1 }] })).toBe('loading');
});

test('reports empty when data is missing or has no rows', () => {
    expect(getTableState({ loading: false, data: [] })).toBe('empty');
    expect(getTableState({ loading: false })).toBe('empty');
});

test('reports data when at least one row is available', () => {
    expect(getTableState({ loading: false, data: [{ id: 1 }] })).toBe('data');
});
