function add(a:number,b:number){
    return a + b;
}
let ans = add(5,2);
console.log(ans)
let k:number
k=100;
console.log(k)
//avoid any
// function add(a:any,b:any){
//     return a + b;
// }
// add(5,2);
// let i:number
// i=100;
 
//Javascriot object notation
 
const data =JSON.parse('{"rollno":10,"name":"Ana","marks":"80"}');
//here it converts string to object
//const data:any =JSON.parse('{"rollno":10,"name":"Ana","marks":"80"}');
 
console.log(data.rollno,data.name,data.marks);
const stringdata = JSON.stringify(data);
//here it converts object to string
console.log(stringdata)
//unknown --it must be type-checked before use
//can't access prop of an unknown val
//you can't call or construct values of type unknown
//if you are working with simple obj use any
//when migrate from JS to TS, in a typesafeway
let temp :any = 1
temp ="hello"
 
let t:unknown;
t="hello"
 
function processData(val:unknown){
    if(typeof val == "string"){
        console.log(val.length)
    }
    else if(Array.isArray(val)){
        console.log(val.length)
    }
}
processData("Hello");
 
let a:number[]=[10,20,3,4,5,12,333,444,4441,11];
processData(a);
 
//never type
function m1(message:string):never{
    throw new Error(message);
}
//let x:never = true ---->will give an error