interface Circle{
    kind:"Circle",
    radius:number
}
interface Square{
    kind:"Square",
    sidelength:number
}
interface Triangle{
    kind:"Triangle",
    breadth:number,
    height:number
}
 
type Shape= Circle|Square|Triangle
 
 
function getArea(shape:Shape):number{
    switch (shape.kind) {
        case "Circle":
            return Math.PI * shape.radius *shape.radius;
        case "Square":
            return shape.sidelength ** 2;
        case "Triangle":
            return 1/2 * shape.breadth * shape.height
           
        default:
            // const exahaustiveCheck:never = shape
            // return exahaustiveCheck
            throw new Error("Invalid")
            break;
    }
}
 
const s:Square = {kind:"Square",sidelength:4}
const c:Circle = {kind:"Circle",radius: 5}
const p:Triangle = {kind:"Triangle",breadth:7,height:9}
//const p:unknown(kind:"abc");
console.log("The Area of Circle is:"+ getArea(c))
console.log("The Area of Square is:" + getArea(s))
console.log("The Area of Triangle is: " + getArea(p))
 
let age:number|undefined=undefined;//variable declared but not assigned a value
let email:string| null = null;//no value no obj
 
console.log(age)
console.log(email)
 
interface user{
    id:number,
    weburl?:string
}
 
let u:user={id:1}
let u1:user={id:2,weburl:"www.abc.com"}
 
function f1(price?:number,coupon?:string){
    console.log("price="+price)
    console.log("Coupon=" +coupon);
}
 
f1(10);
f1()
 