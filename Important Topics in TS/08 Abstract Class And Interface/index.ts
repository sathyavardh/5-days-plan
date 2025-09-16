// Abstract Class vs Interface (Interview Prep)
//
// - Abstract Class: Can have implementation + abstract methods. Used for shared code + enforcing rules. Supports fields. Single inheritance only.
// - Interface: Pure contract, no implementation. Used for defining shapes/APIs. Supports multiple inheritance.
//
// 👉 Use Abstract Class when you need common logic + blueprint.
// 👉 Use Interface when you only need structure or multiple contracts.


// Abstract Class
abstract class Animal {
  abstract makeSound(): void;  // must be implemented
  move() { console.log("Moving..."); } // shared logic
}

class Dog extends Animal {
  makeSound() { console.log("Woof!"); }
}

const d = new Dog();
d.makeSound(); // Woof!
d.move();      // Moving...



// Interface
interface Flyable { fly(): void; }
interface Swimmable { swim(): void; }

class Duck implements Flyable, Swimmable {
  fly() { console.log("Flying..."); }
  swim() { console.log("Swimming..."); }
}

// Access Modifiers
class Person {
  public name: string;   // accessible everywhere
  private age: number;   // only inside Person
  protected gender: string; // inside Person + subclasses

  constructor(name: string, age: number, gender: string) {
    this.name = name;
    this.age = age;
    this.gender = gender;
  }
}

class Student extends Person {
  showGender() {
    console.log(this.gender); // ✅ allowed (protected)
    // console.log(this.age); // ❌ not allowed (private)
  }
}



/*
Advanced Type System Concepts:

1)Explain the difference between interface and type in TypeScript, and provide scenarios where one is preferred over the other.
2)Describe the unknown type and how it differs from any. When would you use unknown?
Explain the never type and its practical applications in control flow analysis and exhaustive checking.
Discuss the concept of "structural typing" (or duck typing ) in TypeScript and how it impacts type compatibility.



How do Generics work in TypeScript? Provide an example of a generic function or class and explain its benefits.
Explain Type Guards and how they are used to narrow down types within conditional blocks.
What are Mapped Types in TypeScript? Provide an example of how you might use them to transform existing types.
Discuss Conditional Types and their utility in creating more flexible and dynamic type definitions.
Explain the keyof operator and the typeof operator in the context of TypeScript's type system.

Module System and Project Configuration:
Describe the purpose of the tsconfig.json file and some key compiler options you would configure for a production application.
Explain the difference between CommonJS, ES Modules, and AMD, and how TypeScript handles them.
Discuss the role of declaration files (.d.ts) and how they are used for integrating third-party JavaScript libraries.

Object-Oriented Programming (OOP) in TypeScript:
Explain the concepts of Abstract Classes and Interfaces in TypeScript, and when to use each.
How do Access Modifiers (public, private, protected) work in TypeScript classes?
Discuss the concept of Mixins in TypeScript and how they can be implemented to achieve code reuse.
*/