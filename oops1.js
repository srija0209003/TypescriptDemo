var Person = /** @class */ (function () {
    function Person(pname, pcity) {
        this.age = 10;
        this.name = pname;
        this.city = pcity;
    }
    // public constructor(private name:string,private city:string){}
    Person.prototype.getDetails = function () {
        return this.name + this.city + this.age;
    };
    return Person;
}());
var p = new Person("Jack", "Chennai");
p.age = 11;
console.log(p.getDetails());
