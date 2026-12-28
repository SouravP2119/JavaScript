class Employee {
    setEmployeeDetails(name, id, email) {
        this.name = name;
        this.id = id;
        this.email = email;
    }
    getEmpname(){
        return this.name;
    }
    getEmpid(){
        return this.id;
    }
    getEmpemail(){
        return this.email;
    }
}
let emp = new Employee();
emp.setEmployeeDetails("Sourav", 1, "sourav@example.com");
console.log(emp.getEmpname());
console.log(emp.getEmpid());
console.log(emp.getEmpemail());