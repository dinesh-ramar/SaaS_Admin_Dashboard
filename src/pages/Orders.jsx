import React, { useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, PackageOpen, Search, X } from 'lucide-react';
import { orderService } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import Table from '../components/common/Table';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Badge from '../components/common/Badge';
import { filterAndSortOrders, paginateOrders } from './orders.utils';
import { ORDER_STATUS_LABELS, ORDER_STATUS_VARIANTS } from '../types/order';

const formatCurrency = (value) => `$${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
})}`;

const OrderIdCell = ({ row, onSelect, isSelected }) => (
    <button
        type="button"
        onClick={() => onSelect(row)}
        className="font-medium text-primary hover:underline underline-offset-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card"
        aria-label={`${isSelected ? 'Viewing' : 'View'} order ORD-${row.id}`}
    >
        ORD-{row.id}
    </button>
);

OrderIdCell.propTypes = {
    row: PropTypes.shape({ id: PropTypes.number.isRequired }).isRequired,
    onSelect: PropTypes.func.isRequired,
    isSelected: PropTypes.bool,
};

const ItemsCell = ({ row }) => (
    <div className="flex flex-col">
        <span className="text-sm">{row.products.length} Items</span>
        <span className="text-xs text-textMuted truncate max-w-[240px]">
            {row.products.map((product) => product.title).join(', ')}
        </span>
    </div>
);

ItemsCell.propTypes = {
    row: PropTypes.shape({
        products: PropTypes.arrayOf(PropTypes.shape({ title: PropTypes.string.isRequired })).isRequired,
    }).isRequired,
};

const AmountCell = ({ value, className = '' }) => (
    <span className={`font-bold ${className}`}>{formatCurrency(value)}</span>
);

AmountCell.propTypes = {
    value: PropTypes.number.isRequired,
    className: PropTypes.string,
};

const StatusCell = (row) => (
    <Badge variant={ORDER_STATUS_VARIANTS[row.status] || 'neutral'}>
        {ORDER_STATUS_LABELS[row.status] || 'Illustrative'}
    </Badge>
);

const ActionCell = (row) => (
    <Link
        to={`/orders/${row.id}`}
        className="text-sm font-medium text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card"
    >
        {row.status === 'pending' ? 'Open' : 'View'}
    </Link>
);

const OrderDetail = ({ order, onClose }) => {
    const headingRef = useRef(null);

    useEffect(() => {
        headingRef.current?.focus();
    }, [order.id]);

    return (
    <section aria-labelledby={`order-detail-${order.id}`}>
    <Card className="border-primary/30" action={(
        <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-textMuted hover:bg-primary/10 hover:text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Close order details"
        >
            <X size={18} />
        </button>
    )}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
                <p className="text-sm text-textMuted">Sample order</p>
                <h2 id={`order-detail-${order.id}`} ref={headingRef} tabIndex="-1" className="text-xl font-semibold font-heading text-textPrimary focus:outline-none">
                    Order ORD-{order.id}
                </h2>
                <p className="mt-1 text-sm text-textMuted">Illustrative data from the demo catalog</p>
            </div>
            <Badge variant={ORDER_STATUS_VARIANTS[order.status] || 'neutral'}>
                {ORDER_STATUS_LABELS[order.status] || 'Illustrative'}
            </Badge>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
                <p className="text-xs font-medium uppercase tracking-wider text-textMuted">Items</p>
                <p className="mt-1 text-lg font-semibold text-textPrimary">{order.products.length}</p>
            </div>
            <div>
                <p className="text-xs font-medium uppercase tracking-wider text-textMuted">Total amount</p>
                <p className="mt-1 text-lg font-semibold text-textPrimary">{formatCurrency(order.total)}</p>
            </div>
            <div>
                <p className="text-xs font-medium uppercase tracking-wider text-textMuted">Total after discount</p>
                <p className="mt-1 text-lg font-semibold text-success">{formatCurrency(order.discountedTotal)}</p>
            </div>
        </div>

        <div className="mt-6 border-t border-border pt-4">
            <h3 className="text-sm font-semibold font-heading text-textPrimary">Items in this sample order</h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-textMuted sm:grid-cols-2">
                {order.products.map((product) => (
                    <li key={`${order.id}-${product.id}`} className="flex items-start gap-2">
                        <PackageOpen size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                        <span>{product.title}</span>
                    </li>
                ))}
            </ul>
        </div>
    </Card>
    </section>
    );
};

OrderDetail.propTypes = {
    order: PropTypes.shape({
        id: PropTypes.number.isRequired,
        total: PropTypes.number.isRequired,
        discountedTotal: PropTypes.number.isRequired,
        status: PropTypes.string,
        products: PropTypes.arrayOf(PropTypes.shape({
            id: PropTypes.number.isRequired,
            title: PropTypes.string.isRequired,
        })).isRequired,
    }).isRequired,
    onClose: PropTypes.func.isRequired,
};

const Orders = () => {
    const { data, loading, error, fetchData } = useFetch(orderService.getAll);
    const [query, setQuery] = useState('');
    const [valueRange, setValueRange] = useState('all');
    const [sortBy, setSortBy] = useState('id-desc');
    const [currentPage, setCurrentPage] = useState(0);
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    useEffect(() => {
        setCurrentPage(0);
    }, [query, valueRange, sortBy]);

    const orders = data?.carts || [];
    const filteredOrders = useMemo(() => filterAndSortOrders(orders, { query, sortBy, valueRange }), [orders, query, sortBy, valueRange]);
    const { totalPages, visibleOrders, firstVisibleOrder, lastVisibleOrder } = paginateOrders(filteredOrders, currentPage);

    const columns = [
        {
            header: 'Order ID',
            accessor: 'id',
            cell: (row) => (
                <OrderIdCell
                    row={row}
                    onSelect={setSelectedOrder}
                    isSelected={selectedOrder?.id === row.id}
                />
            ),
        },
        { header: 'Items', cell: (row) => <ItemsCell row={row} /> },
        { header: 'Total Amount', cell: (row) => <AmountCell value={row.total} /> },
        { header: 'Total after discount', cell: (row) => <AmountCell value={row.discountedTotal} className="text-success" /> },
        { header: 'Status', cell: StatusCell },
        { header: 'Action', cell: ActionCell },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold font-heading text-textPrimary">Transactions & Orders</h1>
                    <p className="mt-1 text-sm text-textMuted">Search and inspect sample orders without losing your place.</p>
                </div>
                <div className="text-sm text-textMuted" aria-live="polite" aria-atomic="true">{filteredOrders.length} matching orders</div>
            </div>

            <div role="note" className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-textPrimary">
                These orders come from a sample catalog. Amounts are illustrative; statuses are demo workflow data and are not live transactions.
            </div>

            <Card className="p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_180px_180px]">
                    <div className="relative">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-textMuted" aria-hidden="true" />
                        <Input
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search order ID or item"
                            aria-label="Search order ID or item"
                            className="pl-10"
                        />
                    </div>
                    <label htmlFor="orders-value-range" className="flex flex-col gap-1 text-sm font-medium text-textPrimary">
                        Value range
                        <select id="orders-value-range"
                            value={valueRange}
                            onChange={(event) => setValueRange(event.target.value)}
                            className="h-10 rounded-md border border-border bg-card px-3 font-normal text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                            <option value="all">All amounts</option>
                            <option value="under-1000">Under $1,000</option>
                            <option value="1000-10000">$1,000–$10,000</option>
                            <option value="over-10000">Over $10,000</option>
                        </select>
                    </label>
                    <label htmlFor="orders-sort" className="flex flex-col gap-1 text-sm font-medium text-textPrimary">
                        Sort by
                        <select id="orders-sort"
                            value={sortBy}
                            onChange={(event) => setSortBy(event.target.value)}
                            className="h-10 rounded-md border border-border bg-card px-3 font-normal text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                            <option value="id-desc">Newest order</option>
                            <option value="id-asc">Oldest order</option>
                            <option value="total-desc">Highest amount</option>
                            <option value="total-asc">Lowest amount</option>
                        </select>
                    </label>
                </div>
            </Card>

            {selectedOrder && <OrderDetail order={selectedOrder} onClose={() => setSelectedOrder(null)} />}

            {error ? (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-error">
                    <p>{error}</p>
                    <button type="button" onClick={() => fetchData()} className="mt-2 font-medium underline underline-offset-2">
                        Retry loading orders
                    </button>
                </div>
            ) : (
                <Card className="overflow-hidden p-0">
                    <Table
                        columns={columns}
                        data={visibleOrders}
                        loading={loading}
                        ariaLabel="Sample orders"
                        emptyMessage={query || valueRange !== 'all' ? 'No sample orders match these filters.' : 'No sample orders found.'}
                    />

                    <div className="flex flex-col gap-3 border-t border-border bg-app-bg px-4 py-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
                        <p className="text-textMuted">
                            Showing <span className="font-medium text-textPrimary">{firstVisibleOrder}</span> to <span className="font-medium text-textPrimary">{lastVisibleOrder}</span> of <span className="font-medium text-textPrimary">{filteredOrders.length}</span> orders
                        </p>
                        <nav className="flex items-center gap-2" aria-label="Orders pagination">
                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
                                disabled={currentPage === 0 || loading}
                                className="rounded-md border border-border p-2 text-textPrimary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"
                                aria-label="Previous orders page"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <span className="min-w-20 text-center text-textMuted">Page {currentPage + 1} of {totalPages}</span>
                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => Math.min(totalPages - 1, page + 1))}
                                disabled={currentPage >= totalPages - 1 || loading}
                                className="rounded-md border border-border p-2 text-textPrimary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"
                                aria-label="Next orders page"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </nav>
                    </div>
                </Card>
            )}
        </div>
    );
};

export default Orders;
