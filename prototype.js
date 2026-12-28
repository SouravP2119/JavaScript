let empDetails = function(name, age){
    this.name = name;
    this.age =age;
};

empDetails.prototype.getName = function(){
    return this.name;
};

empDetails.prototype.getAge = function(){
    return this.age;
};

let emp1 = new empDetails("Sourav", 25);
let emp2 = new empDetails("John", 30);

console.log(emp1.getName());
console.log(emp2.getAge());