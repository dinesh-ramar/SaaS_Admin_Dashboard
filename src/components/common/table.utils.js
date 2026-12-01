export const getTableState = ({ data, loading }) => {
    if (loading) return 'loading';
    if (!data || data.length === 0) return 'empty';
    return 'data';
};
