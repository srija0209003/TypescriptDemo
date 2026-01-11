let t1:[number,boolean,string]
t1 =[1,false,"hello"]
t1.push(2,true,"Greetings")
 
console.log(t1)
 
let t2:readonly[number,boolean,string]
t2=[1,false,"hello"]
console.log(t2)
 
let t3:[n1:number,n2:string]=[11,"jack"]
console.log(t3)