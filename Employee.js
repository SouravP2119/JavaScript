class Employee {
    constructor(name,id,email){
        this.name = name;
        this.id = id;
        this.email = email;
    }
}

let emp1 = new Employee("Sourav",1,"sourav@example.com");
let emp2 = new Employee("John",2,"john@example.com");

console.log(emp1.name);
console.log(emp2);