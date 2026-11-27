function lastOrNull<T>(items: T[]): T | null {
    if (items.length === 0) {
        return null;
    }

    return items[items.length - 1];
}

console.log(lastOrNull([10, 20, 30]));
console.log(lastOrNull(["яблоко", "груша"]));
console.log(lastOrNull<number>([]));
