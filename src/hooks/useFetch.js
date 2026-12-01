import { useState, useCallback, useRef, useEffect } from 'react';

export const useFetch = (apiFunction) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Use a ref to keep track of the latest apiFunction without triggering useCallback
    const apiRef = useRef(apiFunction);
    const latestRequest = useRef(0);

    useEffect(() => {
        apiRef.current = apiFunction;
    }, [apiFunction]);

    const fetchData = useCallback(async (...args) => {
        const requestId = ++latestRequest.current;
        setLoading(true);
        setError(null);
        try {
            const result = await apiRef.current(...args);
            if (requestId === latestRequest.current) setData(result);
            return result;
        } catch (err) {
            if (requestId === latestRequest.current) setError(err.message || 'An error occurred');
            return null;
        } finally {
            if (requestId === latestRequest.current) setLoading(false);
        }
    }, []);

    return { data, loading, error, fetchData };
};
