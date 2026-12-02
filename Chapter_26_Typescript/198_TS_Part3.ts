function sayhello(msg: string): void {
    console.log(msg);
}
//Function annotation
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
