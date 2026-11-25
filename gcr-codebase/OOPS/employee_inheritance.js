
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(this.name, "is working in", this.department);
    }
}

class Manager extends Employee {
    work() {
        console.log(this.name, "is managing the", this.department, "department");
    }
}

let emp1 = new Employee("Rahul", "IT");
let emp2 = new Manager("Priya", "HR");

emp1.work();
emp2.work();
