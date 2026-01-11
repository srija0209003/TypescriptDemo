var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Products = /** @class */ (function () {
    function Products(pid, pname, unitprice) {
        this.prodid = pid;
        this.prodname = pname;
        this.price = unitprice;
    }
    return Products;
}());
var ElectronicProducts = /** @class */ (function (_super) {
    __extends(ElectronicProducts, _super);
    // private suppliername:string;
    // private suppcity:string;
    // private suppmobileno:number;
    // private supplierno:number;
    function ElectronicProducts(pid, pname, unitprice, vendorname) {
        var _this = _super.call(this, pid, pname, unitprice) || this;
        _this.vname = vendorname;
        return _this;
    }
    ElectronicProducts.prototype.acceptData = function (a, b) {
        var a1;
        var b1;
        if (typeof a === "number" && typeof b === "number") {
            a1 = a.toString();
            b1 = b.toString();
        }
        else {
            a1 = a.toString();
            b1 = b.toString();
        }
        return a1 + "  " + b1;
    };
    ElectronicProducts.prototype.printAllDetails = function () {
        console.log(this.prodid);
        console.log(this.prodname);
        console.log(this.price);
        console.log(this.vname);
    };
    return ElectronicProducts;
}(Products));
var ep = new ElectronicProducts(1, "Laptop", 50000, "Dell");
ep.printAllDetails();
console.log(ep.acceptData("MySupplierName", "Pune"));
console.log(ep.acceptData(1234567890, 1));
