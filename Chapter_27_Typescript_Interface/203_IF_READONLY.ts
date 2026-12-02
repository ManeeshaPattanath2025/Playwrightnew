interface APIResponse {
    readonly statuscode: number;
    body: string;
    headers?: object;
    responseTime?: number;
}
//readponly property cannot be modified after initialization
let response1: APIResponse = {
    statuscode: 200,
    body: "Success",
}
console.log("status:", response1.statuscode);
console.log("body:", response1.body);
console.log("headers:", response1.headers);
console.log("responseTime:", response1.responseTime);
//response.statuscode = 404; // This line will cause a compilation error because statuscode is readonly
response1.body = "hi"; // This line is valid because body is not readonly