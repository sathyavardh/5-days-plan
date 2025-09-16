// 1) Explain the difference between interface and type in TypeScript, and when to use each.
// Commands to run TypeScript: 
// tsc index.ts      -> Compiles TypeScript to JavaScript
// node index.js     -> Runs the compiled JavaScript
// cd 01\ Basics     -> Navigate to the folder (use backslash or quotes for spaces)

/*
Interview Answer:

Interface vs Type in TypeScript:

- interface: Defines the shape of objects (properties and methods). Supports declaration merging and is commonly used for object-oriented design.

- type: Can define objects, primitives, unions, intersections, tuples, and more. Flexible but does not support declaration merging.

When to use:

- Use interface for objects, classes, and APIs when extension or merging might be needed.
- Use type for unions, intersections, tuples, or more complex type compositions.
*/


interface Student {
    id: number;
    name: string;
    cls: number;
}

interface HighSchoolStudent extends Student {
    stream: "Science" | "Commerce" | "Arts";
}

type Teacher = {
    id: number;
    name: string;
    subjects: string[]
}

function printDetails(person: Teacher | HighSchoolStudent): void {
    if ("stream" in person) {
        console.log(`Highschool student - ${person.name} - ${person.cls} - ${person.stream}`);
    } else {
        console.log(`Teacher - ${person.name} - ${person.subjects.join(", ")}`);
    }
}

const s1: HighSchoolStudent = { id: 1, name: "Sathya", cls: 12, stream: "Science" };
const t1: Teacher = { id: 101, name: "Mr. Rao", subjects: ["Math"] };
const t2: Teacher = { id: 102, name: "Mrs. Priya", subjects: ["Physics", "Chemistry"] };

printDetails(s1);

printDetails(t1);

printDetails(t2);
