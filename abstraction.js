function employee(name, age, salary) {
    this.name = name;
    this.age = age;
    this.salary = salary;

    let monthlyBonus = 10000;

    let calculateSalary = function() {
        let finalSalry = salary + monthlyBonus;
        console.log('Final Salary: '+finalSalry);
    }

    this.empDetails = function(){
        console.log('Name:'+this.name+'| Age:'+ this.age);
        calculateSalary();
    }
}

let emp1 = new employee("Sourav", 25, 50000);
emp1.empDetails();