export const PAGE_SIZE = 10;

export const filterAndSortOrders = (orders, { query = '', valueRange = 'all', sortBy = 'id-desc' } = {}) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchingOrders = orders.filter((order) => {
        const searchableText = [`ord-${order.id}`, ...order.products.map((product) => product.title)].join(' ').toLowerCase();
        const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
        const matchesRange = valueRange === 'all'
            || (valueRange === 'under-1000' && order.total < 1000)
            || (valueRange === '1000-10000' && order.total >= 1000 && order.total <= 10000)
            || (valueRange === 'over-10000' && order.total > 10000);
        return matchesQuery && matchesRange;
    });

    return [...matchingOrders].sort((first, second) => {
        if (sortBy === 'total-asc') return first.total - second.total;
        if (sortBy === 'total-desc') return second.total - first.total;
        if (sortBy === 'id-asc') return first.id - second.id;
        return second.id - first.id;
    });
};

export const paginateOrders = (orders, page, pageSize = PAGE_SIZE) => ({
    visibleOrders: orders.slice(page * pageSize, (page + 1) * pageSize),
    totalPages: Math.max(1, Math.ceil(orders.length / pageSize)),
    firstVisibleOrder: orders.length === 0 ? 0 : page * pageSize + 1,
    lastVisibleOrder: Math.min((page + 1) * pageSize, orders.length),
});
