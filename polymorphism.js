class Animal{
    constructor(name){
        this.name = name;
    }

    eats(){
        console.log(`${this.name} eats food.`);
    }
}

class Cat extends Animal{
    eats(){
        super.eats();
        console.log(`${this.name} eats fish.`);
    }
}

let animal = new Cat("American Shorthair");
animal.eats();