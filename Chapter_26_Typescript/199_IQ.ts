function buildEndpoint(baseUrl: string, path: string): string {
    return `${baseUrl}/${path}`;
}
function isSuccessCode(statusCode: number): boolean {
    return statusCode >= 200 && statusCode < 300;
}
function logTestStep(stepName: string, status: string): void {
    console.log(`Step: ${stepName}, Status: ${status}`);
}
console.log(buildEndpoint("https://api.example.com", "users"));
console.log(isSuccessCode(200));
console.log(isSuccessCode(404));
logTestStep("Login Test", "Passed");
