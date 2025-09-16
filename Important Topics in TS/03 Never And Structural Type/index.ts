// 03) Explain the never type and structural typing in TypeScript.
// Commands to run TypeScript: 
// tsc index.ts      -> Compiles TypeScript to JavaScript
// node index.js     -> Runs the compiled JavaScript
// cd 03\ NeverAndStructural    -> Navigate to the folder

/*
Interview Answer:

never type:
- Represents values that never occur (e.g., functions that throw errors or never return).
- Useful for control flow analysis and exhaustive checking in switch/case statements to ensure all cases are handled.

Structural typing:
- Type compatibility is based on the shape of objects, not explicit inheritance.
- Objects with matching properties are compatible even if extra properties exist.
- Enables flexible assignment and duck typing in TypeScript.
*/


type Shape = "circle" | "square" | "triangle";

type DescribeShape = (shape: Shape) => void;

const describeShape: DescribeShape = (shape: string) => {
    switch(shape){
        case "circle": console.log(shape); break;
        case "square": console.log(shape); break;
        case "triangle": console.log(shape); break;
        default: 
            const _exhaustiveCheck: never = shape;
            return _exhaustiveCheck;
    }
}

describeShape("eclipse");



interface Person{
    name: string,
    age: number
}

const myUser = {
    name: "sathya",
    age: 22,
    clg:"KEC"
}

const p:Person = myUser;