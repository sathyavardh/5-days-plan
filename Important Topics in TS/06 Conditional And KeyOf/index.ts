// 06) Explain Conditional Types and the keyof/typeof operators in TypeScript.
// Commands to run TypeScript: 
// tsc index.ts      -> Compiles TypeScript to JavaScript
// node index.js     -> Runs the compiled JavaScript
// cd 06\ ConditionalAndKeyof    -> Navigate to the folder

/*
Interview Answer:

Conditional Types:
- Syntax: T extends U ? X : Y
- Allows types to be chosen based on conditions.
- Enables flexible, reusable utilities (e.g., Flatten<T>, Extract<T, U>).
- Used heavily in built-in TypeScript utility types (Exclude, ReturnType, etc.).

keyof Operator:
- Produces a union of keys of a given type.
- Useful for restricting function arguments to valid property names.
- Example: keyof User → "id" | "name" | "age".

typeof Operator (in type context):
- Extracts the type of a value or variable for reuse.
- Example: type PersonType = typeof person;
- Often combined with keyof for type-safe key lookups (keyof typeof obj).

Together:
- Conditional types + keyof + typeof allow building type-safe, flexible, and reusable APIs.
*/

type IsString<T> = T extends string ? "yes" : "no";

type A = IsString<string>;  // "yes"
type B = IsString<number>; 

interface User {
  id: number;
  name: string;
  age: number;
}


function getValue<T, K extends keyof T>(obj:T, key:K){
    return obj[key];
}

const user: User = { id: 1, name: "Sathya", age: 22 };
getValue(user, "name"); // 
getValue(user, "email"); //

const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2025
};

type CarKeys = keyof typeof car;
// "brand" | "model" | "year"


const person = {
  id: 1,
  name: "Sathya"
};

type PersonType = typeof person;
// { id: number; name: string }
