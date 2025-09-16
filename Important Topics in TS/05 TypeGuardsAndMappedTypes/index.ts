// 05) Explain Type Guards and Mapped Types in TypeScript.
// Commands to run TypeScript: 
// tsc index.ts      -> Compiles TypeScript to JavaScript
// node index.js     -> Runs the compiled JavaScript
// cd 05\ TypeGuardsAndMappedTypes    -> Navigate to the folder

/*
Interview Answer:

Type Guards:
- Expressions or functions that **narrow down union types** within conditional blocks.
- Common forms: `typeof` (primitives), `instanceof` (classes), or custom type guard functions (`pet is Fish`).
- Ensures type safety and allows accessing type-specific properties or methods without runtime errors.

Mapped Types:
- Transform existing types by iterating over keys (`[K in keyof T]`).
- Examples: making all properties optional (`Partial<T>`), readonly (`Readonly<T>`), or changing value types.
- Enables reusable and flexible type transformations while reducing boilerplate code.
*/


interface Circle { radius: number }
interface Square { side: number }
interface Triangle { base: number; height: number }


function isCircle(shape: Circle | Square | Triangle): shape is Circle{
    return (shape as Circle).radius!==undefined;
}

function calculateArea(shape: Circle | Square | Triangle) {
    if (isCircle(shape)) {
        console.log(3.14 * shape.radius * shape.radius); // Circle
    } else if ('side' in shape) {
        console.log(shape.side * shape.side);           // Square
    } else if ('base' in shape && 'height' in shape) {
        console.log(0.5 * shape.base * shape.height);  // Triangle
    }
}

const circle: Circle = { radius: 5 };
const square: Square = { side: 4 };
const triangle: Triangle = { base: 6, height: 3 };

console.log(calculateArea(circle));    // 78.54
console.log(calculateArea(square));    // 16
console.log(calculateArea(triangle));  // 9


interface User {
    name: string;
    age: number;
    email: string;
}

// Transform User: all properties optional
type PartialUser = {
    [K in keyof User]?: User[K]
};

const user1: PartialUser = {
    name: "Sathya" // age & email optional
};
