interface APIResponse {
    body: string;
    headers?: object;
    responseTime?: number;
}
//response with only required property
let reponse1: APIResponse = {
    body: "Success",
}
//response with all properties
let reponse2: APIResponse = {
    body: "Error",
    headers: { "Content-Type": "application/json" },
    responseTime: 200
}
console.log("Response 1:", reponse1, reponse1.body, reponse1.headers, reponse1.responseTime);
console.log("Response 2:", reponse2, reponse2.body, reponse2.headers, reponse2.responseTime);   
