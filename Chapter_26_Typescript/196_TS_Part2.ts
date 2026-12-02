//primitive types
let name: string = "Logintest";
let age: number = 30;
let pi: number = 3.14;
let distance_to_moon: bigint = 38440000000n;
console.log(distance_to_moon);
let nothing: null = null;
let notDefined: undefined = undefined;
let isActive: boolean = true;

//array types
let numbers: number[] = [1, 2, 3, 4, 5];
let names:Array<string> = ["Alice", "Bob", "Charlie"];

//Any(avoid when possible)
let anything: any = "Hello, TypeScript!";
//unknown type
let unknownValue: unknown = "Hello, TypeScript!";
let count:number=42;
console.log("message:",anything);
console.log("count:",count);
console.log("isActive:",isActive);