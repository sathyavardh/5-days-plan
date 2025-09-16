//primitives : number, string, boolean
//more complex types: arrays, objects
//Function types and parameters
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var x;
x = 10;
var st;
st = "abc";
var isBool = true;
//more complex types
var hobbies;
hobbies = ['running', 'cycling'];
hobbies.map(function (hb) {
    console.log(hb);
});
var person;
person = {
    name: 'max',
    age: 23
};
var people;
//Type Inference
var myName = "hello"; //it automattically takes the type
// myName = 23; it gives a error
//Union Types - one or more type
var match = "yes";
match = 1;
var peoples;
//Functions and Types
function add(a, b) {
    return a + b;
}
// function print(val:any):void{
//     console.log(val);
// }
//Generics
function insertAtBeginning(arr, val) {
    var newArr = __spreadArray([val], arr, true);
    return newArr;
}
var demoArray = [3, 4, 5];
var updatedArr = insertAtBeginning(demoArray, 4);
var stringArr = insertAtBeginning(['a', 'b', 'c'], 'm');
console.log(updatedArr);
