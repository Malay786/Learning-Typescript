let user: {name:string, age:number, isAdmin:boolean} = {
    name: "malay",
    age: 20,
    isAdmin: true
}

// Interfaces - an interface is a bluprint for an object's shape
interface User {
    name:string,
    age:number,
    isAdmin:boolean
}

let newUser: User = {
    name:"kaushal",
    age:23,
    isAdmin:false
}

interface Product {
    readonly id:number,
    name:string,
    price?:number
}
let newProduct: Product = {
    id:1564845,
    name:"shampoo"
}
console.log(newProduct)

interface Person {
    name:string,
    age:number,
}

interface Employee extends Person {
    role: string,
}

let emp: Employee = {
    name: "Malay",
    age:22,
    role: "Admin"    
}
