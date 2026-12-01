import { expect, test } from 'vitest';
import { filterAndSortOrders, paginateOrders } from './orders.utils.js';

const orders = [
    { id: 1, total: 500, products: [{ title: 'Notebook' }] },
    { id: 2, total: 2500, products: [{ title: 'Desk Lamp' }] },
    { id: 3, total: 15000, products: [{ title: 'Office Chair' }] },
];

test('filters orders by ID and product title', () => {
    expect(filterAndSortOrders(orders, { query: 'desk lamp' }).map((order) => order.id)).toEqual([2]);
    expect(filterAndSortOrders(orders, { query: 'ORD-3' }).map((order) => order.id)).toEqual([3]);
});

test('filters orders by inclusive value range boundaries', () => {
    expect(filterAndSortOrders(orders, { valueRange: 'under-1000' }).map((order) => order.id)).toEqual([1]);
    expect(filterAndSortOrders(orders, { valueRange: '1000-10000' }).map((order) => order.id)).toEqual([2]);
    expect(filterAndSortOrders(orders, { valueRange: 'over-10000' }).map((order) => order.id)).toEqual([3]);
});

test('sorts orders by ID and total without mutating input', () => {
    const original = [...orders];
    expect(filterAndSortOrders(orders, { sortBy: 'id-asc' }).map((order) => order.id)).toEqual([1, 2, 3]);
    expect(filterAndSortOrders(orders, { sortBy: 'total-desc' }).map((order) => order.id)).toEqual([3, 2, 1]);
    expect(orders).toEqual(original);
});

test('paginates orders and reports visible bounds', () => {
    const result = paginateOrders(Array.from({ length: 21 }, (_, index) => ({ id: index + 1 })), 1, 10);
    expect(result.totalPages).toBe(3);
    expect(result.firstVisibleOrder).toBe(11);
    expect(result.lastVisibleOrder).toBe(20);
    expect(result.visibleOrders).toHaveLength(10);
});
