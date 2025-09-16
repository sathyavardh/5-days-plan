// Generics in TypeScript

/*

How do Generics work in TypeScript? Provide an example of a generic function or class and explain its benefits.

Generics allow writing reusable, type-safe code by using placeholders for types. 
For example, a generic function `identity<T>(value: T): T` works with any type while preserving type safety. 
Generics can also be used in classes, interfaces, and type aliases, enabling flexible yet strongly typed structures.
*/


class DataStorage<T> {
    private items: T[] = [];

    addItem(item: T) {
        this.items.push(item);
    }
    removeItem(item: T) {
        this.items = this.items.filter((it) => it !== item);
    }
    getItems():T[] {
        return this.items
    }
}

const stringStorage = new DataStorage<string>();
stringStorage.addItem("apple");
stringStorage.addItem("banana");
console.log(stringStorage.getItems()); // ["apple", "banana"]

const numberStorage = new DataStorage<number>();
numberStorage.addItem(10);
numberStorage.addItem(20);
console.log(numberStorage.getItems()); // [10, 20]



function identity<T>(value: T): T {
    return value;
}

const str = identity<string>("Hello"); // T = string
const num = identity<number>(42);      // T = number

console.log(str); // "Hello"
console.log(num); // 42
