const baseUrl = "https://staging.myapp.com";
let retryCount = 0;

console.log("Base URL:", baseUrl);
console.log("Retry count:", retryCount);

retryCount = retryCount + 1;          // let: new value allowed
console.log("Retry count after 1 retry:", retryCount);

baseUrl = "https://prod.myapp.com";   // trying to reassign a const
console.log("Base URL now:", baseUrl);