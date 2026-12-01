import test from 'node:test';
import assert from 'node:assert/strict';
import { filterAndSortOrders, paginateOrders } from './orders.utils.js';

const orders = [
    { id: 1, total: 500, products: [{ title: 'Notebook' }] },
    { id: 2, total: 2500, products: [{ title: 'Desk Lamp' }] },
    { id: 3, total: 15000, products: [{ title: 'Office Chair' }] },
];

test('filters orders by ID and product title', () => {
    assert.deepEqual(filterAndSortOrders(orders, { query: 'desk lamp' }).map((order) => order.id), [2]);
    assert.deepEqual(filterAndSortOrders(orders, { query: 'ORD-3' }).map((order) => order.id), [3]);
});

test('filters orders by inclusive value range boundaries', () => {
    assert.deepEqual(filterAndSortOrders(orders, { valueRange: 'under-1000' }).map((order) => order.id), [1]);
    assert.deepEqual(filterAndSortOrders(orders, { valueRange: '1000-10000' }).map((order) => order.id), [2]);
    assert.deepEqual(filterAndSortOrders(orders, { valueRange: 'over-10000' }).map((order) => order.id), [3]);
});

test('sorts orders by ID and total without mutating input', () => {
    const original = [...orders];
    assert.deepEqual(filterAndSortOrders(orders, { sortBy: 'id-asc' }).map((order) => order.id), [1, 2, 3]);
    assert.deepEqual(filterAndSortOrders(orders, { sortBy: 'total-desc' }).map((order) => order.id), [3, 2, 1]);
    assert.deepEqual(orders, original);
});

test('paginates orders and reports visible bounds', () => {
    const result = paginateOrders(Array.from({ length: 21 }, (_, index) => ({ id: index + 1 })), 1, 10);
    assert.equal(result.totalPages, 3);
    assert.equal(result.firstVisibleOrder, 11);
    assert.equal(result.lastVisibleOrder, 20);
    assert.equal(result.visibleOrders.length, 10);
});
