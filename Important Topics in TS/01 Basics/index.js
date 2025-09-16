function printDetails(person) {
    if ("stream" in person) {
        console.log("Highschool student - ".concat(person.name, " - ").concat(person.cls, " - ").concat(person.stream));
    }
    else {
        console.log("Teacher - ".concat(person.name, " - ").concat(person.subjects.join(", ")));
    }
}
var s1 = { id: 1, name: "Sathya", cls: 12, stream: "Science" };
var t1 = { id: 101, name: "Mr. Rao", subjects: ["Math"] };
var t2 = { id: 102, name: "Mrs. Priya", subjects: ["Physics", "Chemistry"] };
printDetails(s1);
printDetails(t1);
printDetails(t2);
