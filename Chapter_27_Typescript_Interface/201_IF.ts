interface TestCase {
    id: number;
    name: string;
    status: string;
    duration: number;
}
let test1: TestCase = {
    id: 1,
    name: "Login Test",
    status: "Passed",
    duration: 1000
};
let test2: TestCase = {
    id: 2,
    name: "Signup Test",
    status: "Failed",
    duration: 1500
}
console.log("Test Case 1:", test1, test1.id, test1.name, test1.status, test1.duration);
console.log("Test Case 2:", test2, test2.id, test2.name, test2.status, test2.duration); 
