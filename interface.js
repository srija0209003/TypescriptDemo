class Customer {
}
class CustomerService {
    constructor() {
        this.customers = [
            { custcity: "Gold", custid: 12, custname: "sera" },
            { custcity: "Go", custid: 13, custname: "se" },
            { custcity: "old", custid: 14, custname: "era" }
        ];
    }
    ShowAll() {
        return this.customers;
    }
    NewCustomer(c) {
        this.customers.push(c);
    }
    EditCustomer(id) {
        throw new Error("Method not implemented.");
    }
    DeleteCustomer(id) {
        const index = this.customers.findIndex(c => c.custid === id);
        if (index !== -1) {
            this.customers.splice(index, 1);
        }
    }
    SearchCustomer(id) {
        return this.customers.find(c => c.custid == id);
    }
    SearchCustomerByName(name) {
        return this.customers.find(c => c.custname == name);
    }
}
let service = new CustomerService();
console.log(service.ShowAll());
console.log(service.SearchCustomer(1));
console.log(service.SearchCustomerByName("sera"));
//console.log(service.EditCustomer(1))
