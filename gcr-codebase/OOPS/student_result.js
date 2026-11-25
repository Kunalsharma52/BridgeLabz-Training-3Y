
class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        let total = this.marks.reduce((sum, mark) => sum + mark, 0);
        let average = total / this.marks.length;

        let grade;

        if (average >= 80) {
            grade = "A";
        } else if (average >= 60) {
            grade = "B";
        } else if (average >= 40) {
            grade = "C";
        } else {
            grade = "F";
        }

        return { average, grade };
    }
}

let s1 = new Student("Rahul", [85, 90, 80]);
let s2 = new Student("Priya", [65, 70, 60]);
let s3 = new Student("Aman", [30, 35, 40]);

console.log(s1.name, s1.calculateAverage());
console.log(s2.name, s2.calculateAverage());
console.log(s3.name, s3.calculateAverage());
