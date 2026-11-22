import { vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { createElement, StrictMode } from 'react';
import type { ReactNode } from 'react';
import useLocalStorage from './useLocalStorage';
import { isTodoArray } from '../types/todo';
import type { TodoType } from '../types/todo';

const StrictModeWrapper = ({ children }: { children: ReactNode }) =>
    createElement(StrictMode, null, children);

describe('useLocalStorage hook', () => {
    const KEY = 'test-key';

    beforeEach(() => {
        localStorage.clear();
    });

    it('should initialize with value from localStorage if present', () => {
        localStorage.setItem(KEY, JSON.stringify('stored value'));
        const { result } = renderHook(() => useLocalStorage(KEY, 'default'));
        expect(result.current[0]).toBe('stored value');
    });

    it('should update localStorage when state is updated', () => {
        const { result } = renderHook(() => useLocalStorage(KEY, 'initial'));
        act(() => result.current[1]('updated'));
        expect(result.current[0]).toBe('updated');
        expect(localStorage.getItem(KEY)).toBe(JSON.stringify('updated'));
    });

    it('should handle object values', () => {
        const obj = { name: 'Test', role: 'Dev' };
        const { result } = renderHook(() => useLocalStorage(KEY, obj));
        expect(result.current[0]).toEqual(obj);
    });

    it('should reject malformed JSON without overwriting it', () => {
        const bad = '{invalid json';
        localStorage.setItem(KEY, bad);
        const { result } = renderHook(
            () => useLocalStorage(KEY, 'default'),
            { wrapper: StrictModeWrapper }
        );
        expect(result.current[0]).toBe('default');
        expect(localStorage.getItem(KEY)).toBe(bad);
    });

    it('should reject invalid Todo arrays without overwriting them', () => {
        const bad = JSON.stringify([
            { id: 'wrong', title: 'Test', completed: false }
        ]);
        localStorage.setItem(KEY, bad);
        const { result } = renderHook(
            () => useLocalStorage<TodoType[]>(KEY, [], isTodoArray),
            { wrapper: StrictModeWrapper }
        );
        expect(result.current[0]).toEqual([]);
        expect(localStorage.getItem(KEY)).toBe(bad);
    });

    it('should reject Todo arrays with null IDs', () => {
        expect(isTodoArray([
            { id: null, title: 'Test', completed: false }
        ])).toBe(false);
    });

    it('should load valid Todo arrays from localStorage', () => {
        const todos: TodoType[] = [
            { id: 1, title: 'Read book', completed: false }
        ];
        localStorage.setItem(KEY, JSON.stringify(todos));
        const { result } = renderHook(
            () => useLocalStorage<TodoType[]>(KEY, [], isTodoArray),
            { wrapper: StrictModeWrapper }
        );
        expect(result.current[0]).toEqual(todos);
    });

    it('should save a legitimate update after rejecting invalid data', () => {
        localStorage.setItem(KEY, JSON.stringify([
            { id: 'wrong', title: 'Invalid', completed: false }
        ]));
        const { result } = renderHook(
            () => useLocalStorage<TodoType[]>(KEY, [], isTodoArray),
            { wrapper: StrictModeWrapper }
        );
        const updated: TodoType[] = [
            { id: 2, title: 'New task', completed: false }
        ];
        act(() => result.current[1](updated));
        expect(result.current[0]).toEqual(updated);
        expect(localStorage.getItem(KEY)).toBe(JSON.stringify(updated));
    });
    it('should expose an error when localStorage write fails', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Storage is full');
    });

    const { result } = renderHook(() =>
        useLocalStorage(KEY, 'initial')
    );

    expect(result.current[2]).toBe(
        'Unable to save your todos. Please check your browser storage settings.'
    );

    vi.restoreAllMocks();
});
});