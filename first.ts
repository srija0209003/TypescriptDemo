console.log("hello World");
let haspermission:boolean=true;
let i:number=10;
let pi:number=3.14
let username="Hari";//type inference
let arr:number[]=[100,200,300,400];
 
function greet(name:string):string{
    console.log(haspermission);
    console.log(i)
    console.log(pi)
    console.log(username)
    console.log(arr)
     console.log(arr[0])
    return `Hello ${name}`;
 
}
 
const msg :string=greet("jack");
console.log(msg);