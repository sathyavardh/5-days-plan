//primitives : number, string, boolean
//more complex types: arrays, objects
//Function types and parameters

let x:number;
x=10;

let st:string;
st="abc";

let isBool:boolean = true;

//more complex types

let hobbies:string[];

hobbies=['running', 'cycling'];

hobbies.map((hb)=>{
    console.log(hb);
})


let person:{
    name: string,
    age: number;
}

person={
    name: 'max',
    age: 23
}

let people:{
    name: string,
    age: number;
}[];


//Type Inference

let myName = "hello" //it automattically takes the type
// myName = 23; it gives a error


//Union Types - one or more type

let match: string|number = "yes";
match = 1;

//Type alias -> use type alias instead of repeating the type definition

type Person={
    name:string;
    dept: string;
}

let peoples: Person[];

//Functions and Types
function add(a:number, b:number): number|string {
    return a+b;
}

// function print(val:any):void{
//     console.log(val);
// }


//Generics

function insertAtBeginning<T>(arr: T[], val:T){
    const newArr = [val, ...arr];
    return newArr;
}

const demoArray = [3,4,5];

const updatedArr = insertAtBeginning(demoArray, 9); //by using generics we can get type instead of any 
const stringArr = insertAtBeginning(['a','b','c'],'m');

console.log(updatedArr);