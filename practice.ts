function add(a:number, b:number):number {
    return a+b;
}
console.log(add(3,5))

function greet(name:string = "malay", age:number = 22):string {
    return `Welcome ${name}! You are ${age} years old`
}
console.log(greet("dewari", 156))

class Animal {
    type:string;
    sound:string;

    constructor(type:string, sound:string) {
        this.type = type;
        this.sound = sound;
    }

    sounds() {
        console.log(`${this.type} makes ${this.sound} sound`)
    }
}

const dog = new Animal("dog", "barking");
dog.sounds();