
export type TodoType = {
    id: number;
    title: string;
    completed: boolean;
};

export function isTodoArray(value: unknown): value is TodoType[] {
    return Array.isArray(value) && value.every((item) => {
        if (
            typeof item !== 'object' ||
            item === null ||
            Array.isArray(item)
        ) {
            return false;
        }

        const todo = item as Record<string, unknown>;

        return (
            typeof todo.id === 'number' &&
            Number.isFinite(todo.id) &&
            typeof todo.title === 'string' &&
            typeof todo.completed === 'boolean'
        );
    });
}
