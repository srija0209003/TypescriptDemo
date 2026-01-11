function getArea(shape) {
    switch (shape.kind) {
        case "Circle":
            return Math.PI * shape.radius * shape.radius;
        case "Square":
            return Math.pow(shape.sidelength, 2);
        case "Triangle":
            return 1 / 2 * shape.breadth * shape.height;
        default:
            // const exahaustiveCheck:never = shape
            // return exahaustiveCheck
            throw new Error("Invalid");
            break;
    }
}
var s = { kind: "Square", sidelength: 4 };
var c = { kind: "Circle", radius: 5 };
var p = { kind: "Triangle", breadth: 7, height: 9 };
//const p:unknown(kind:"abc");
console.log("The Area of Circle is:" + getArea(c));
console.log("The Area of Square is:" + getArea(s));
console.log("The Area of Triangle is: " + getArea(p));
var age = undefined; //variable declared but not assigned a value
var email = null; //no value no obj
console.log(age);
console.log(email);
var u = { id: 1 };
var u1 = { id: 2, weburl: "www.abc.com" };
function f1(price, coupon) {
    console.log("price=" + price);
    console.log("Coupon=" + coupon);
}
f1(10);
f1();
