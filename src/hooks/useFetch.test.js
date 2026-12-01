// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { expect, it } from 'vitest';
import { useFetch } from './useFetch';

it('keeps data, errors and loading tied to the latest request', async () => {
    const pending = [];
    const api = () => new Promise((resolve, reject) => pending.push({ resolve, reject }));
    const { result } = renderHook(() => useFetch(api));
    let oldest, middle, newest;
    act(() => {
        oldest = result.current.fetchData();
        middle = result.current.fetchData();
        newest = result.current.fetchData();
    });

    await act(async () => {
        pending[1].reject(new Error('Old search failed'));
        await middle;
    });
    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBe(true);

    await act(async () => {
        pending[2].resolve('new results');
        await newest;
        pending[0].resolve('old results');
        await oldest;
    });
    expect(result.current.data).toBe('new results');
    expect(result.current.loading).toBe(false);
});
