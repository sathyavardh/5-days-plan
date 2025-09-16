// 02) Describe the unknown type and how it differs from any, and when to use it.
// Commands to run TypeScript: 
// tsc index.ts      -> Compiles TypeScript to JavaScript
// node index.js     -> Runs the compiled JavaScript
// cd 02\ Unknown    -> Navigate to the folder

/*
Interview Answer:

unknown vs any in TypeScript:

- any: Can hold any value and disables type checking. Unsafe because you can perform any operation on it, which may fail at runtime.
- unknown: Can hold any value, but TypeScript enforces type checks before using it, making it safer.

When to use:
- Use unknown for values from external sources (APIs, user input) when the type is not yet known.
- Forces explicit type checking before performing operations, unlike any.
*/

let inputValue:unknown;

//function type expression for arrow function 
type ProcessInput=(value:unknown)=>void;
const processInput:ProcessInput=(value:unknown)=>{
    if(typeof value === "string"){
        console.log("String: "+value.length);
    }else if(typeof value === "number"){
        console.log("Number: ", value*value);
    }else{
        console.log("Unsupported Type");
    }
}

processInput("Hello");
processInput(10);
processInput(true);
processInput({ name: "Sathya" });
