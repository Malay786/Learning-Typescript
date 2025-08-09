class Person{
    name:string;
    age:number;

    constructor(name:string, age:number) {
        this.name = name;
        this.age = age;
    }

    // methods inside a class
    greet() {
        `Hello , my name is ${this.name} and i am ${this.age} years old`
    }
}

// creating an object
const person = new Person("john", 45);
person.greet()