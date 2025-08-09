let username:string = "malay"

let age:number = 10

let isAdmin:boolean = false

//error
// let age2:number = "twenty three" 

function add(a:number, b:number):number {
    return a+b;
}

console.log(add(3,8));

function greet(name:string = "malay"):string {
    return `Welcome! ${name}`
}

console.log(greet("sakshi"))

function log(message?: string):void {
    console.log(message?? "NOthing to say")
}

log()

// sometimes you dont have to write the return type - typescript can infer it
function multiply(a:number, b:number) {
    return a*b;
}
console.log(multiply(4,5))
