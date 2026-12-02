// this is called annotation

let number:number;
let names:string;

names = "rohit";
number = 34;


console.log(names +" " + number);

// this is called inference

let n = 20;
let j = "jk"



console.log(n +" " + j);


// union


let items: Array<string | number> = [1,"rohit",];


// tupels

let locations : [number,number] = [440.45,-45.5];

// object types

let user : {
    name:string,
    email:string,
    age:number,
}

user = {
    name:"rohit",
    email:"rohiy@gmail.comn",
    age:30,
}


// type aliases

// type U = {
//     name:string,
//     email:string,
//     age:number,
// }

// let users:U = {
//     name:"rohit",
//     email:"rohiy@gmail.comn",
//     age:30,
// }


// interface User {
//     age:number
// }

// let userss : User 

// extending interface most of the time objects 
// interface User {
//     readonly _id: string,
//     name:string,
//     email:string
// }

// interface Admin extends User {
//     role:"admin",
//     permission: string[],
// }

// let users : Admin

// type User = {
//     readonly _id : string,
//     name:string
// }

// type Admin = User & {
//     role:"admin",
//     permission : string[],
//     name:number
// }
// let users : Admin
// users.name = "rohit";



// let data:unknown = JSON.parse('{"status":"ok"}');

// if(typeof data === "string" && data != null){
    
// }

interface User {
    name : string,
    role:"admin" | "manager"
}

const users = {
    name:"rohit",
    role:"admin"
} satisfies User

