console.log("hello World");
var haspermission = true;
var i = 10;
var pi = 3.14;
var username = "Hari"; //type inference
var arr = [100, 200, 300, 400];
function greet(name) {
    console.log(haspermission);
    console.log(i);
    console.log(pi);
    console.log(username);
    console.log(arr);
    console.log(arr[0]);
    return "Hello ".concat(name);
}
var msg = greet("jack");
console.log(msg);
