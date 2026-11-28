
import { useState, useEffect } from 'react';
import type { Dispatch, SetStateAction } from 'react';

type ValueValidator<T> = (value: unknown) => value is T;

type StoredState<T> = {
    value: T;
    shouldPersist: boolean;
};

function matchesInitialValueStructure(
    value: unknown,
    expected: unknown
): boolean {
    if (Array.isArray(expected)) {
        return (
            Array.isArray(value) &&
            (expected.length === 0 ||
                value.every((item) =>
                    matchesInitialValueStructure(item, expected[0])
                ))
        );
    }

    if (expected === null) {
        return value === null;
    }

    if (typeof expected === 'object') {
        if (
            typeof value !== 'object' ||
            value === null ||
            Array.isArray(value)
        ) {
            return false;
        }

        return Object.entries(expected).every(([key, expectedValue]) =>
            Object.prototype.hasOwnProperty.call(value, key) &&
            matchesInitialValueStructure(
                (value as Record<string, unknown>)[key],
                expectedValue
            )
        );
    }

    return typeof value === typeof expected;
}

function useLocalStorage<T>(
    key: string,
    initialValue: T,
    validate?: ValueValidator<T>
) {
    const [storedState, setStoredState] = useState<StoredState<T>>(() => {
        if (typeof window === 'undefined') {
            return { value: initialValue, shouldPersist: true };
        }

        try {
            const storedValue = localStorage.getItem(key);

            if (storedValue === null) {
                return { value: initialValue, shouldPersist: true };
            }

            const parsed: unknown = JSON.parse(storedValue);

            const isValid = validate
                ? validate(parsed)
                : matchesInitialValueStructure(parsed, initialValue);

            if (isValid) {
                return { value: parsed, shouldPersist: true };
            }

            console.warn(`Invalid stored value for key "${key}"`);
            return { value: initialValue, shouldPersist: false };
        } catch (error) {
            console.warn(`Error reading localstorage key "${key}": `, error);
            return { value: initialValue, shouldPersist: false };
        }
    });

    const [storageError, setStorageError] = useState<string | null>(null);

    useEffect(() => {
        if (!storedState.shouldPersist) {
            return;
        }

        try {
            localStorage.setItem(key, JSON.stringify(storedState.value));
            setStorageError(null);
        } catch (error) {
            console.warn(`Error setting localstorage key "${key}": `, error);
            setStorageError(
                'Unable to save your todos. Please check your browser storage settings.'
            );
        }
    }, [key, storedState]);

    const setValue: Dispatch<SetStateAction<T>> = (nextValue) => {
        setStoredState((current) => ({
            value: typeof nextValue === 'function'
                ? (nextValue as (previousValue: T) => T)(current.value)
                : nextValue,
            shouldPersist: true,
        }));
    };

    return [storedState.value, setValue, storageError] as const;
}

export default useLocalStorage;
