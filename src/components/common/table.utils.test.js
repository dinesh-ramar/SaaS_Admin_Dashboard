import test from 'node:test';
import assert from 'node:assert/strict';
import { getTableState } from './table.utils.js';

test('reports loading before inspecting table data', () => {
    assert.equal(getTableState({ loading: true, data: [] }), 'loading');
    assert.equal(getTableState({ loading: true, data: [{ id: 1 }] }), 'loading');
});

test('reports empty when data is missing or has no rows', () => {
    assert.equal(getTableState({ loading: false, data: [] }), 'empty');
    assert.equal(getTableState({ loading: false }), 'empty');
});

test('reports data when at least one row is available', () => {
    assert.equal(getTableState({ loading: false, data: [{ id: 1 }] }), 'data');
});
