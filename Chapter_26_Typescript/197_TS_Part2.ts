let unknown: unknown = "Hello, TypeScript!";

if (typeof unknown === "string") {
    console.log("Hi");
}

let message: string = "Hello";
let username: string;
let userId: number;
//function annotation
function greet(name: string): string {
    return `Hello, ${name}!`;
}

//Arrow function annotation
const multiply = (a: number, b: number): number => a * b;
//Object annotation
let user: { name: string; age: number } = {
    name: "Alice",
    age: 30
};

function sayHello(msg: string): void {
    console.log(msg);
}
//function annotation
function greet(name: string): string {
    return `Hello, ${name}!`;
}

//never -function never returns a value(throws an error or infinite loop
function throwError(message: string): never {
    throw new Error(message);
}
function infiniteLoop(): never {
    while (true) { }
}