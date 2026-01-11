var Supplier = /** @class */ (function () {
    function Supplier() {
    }
    return Supplier;
}());
if (typeof value == "number") {
    return "Searching by id" + value;
}
else {
    return "Searching by name" + value;
}
var s = new Supplier();
console.log(s.search(10));
console.log(s.search("Hi"));
