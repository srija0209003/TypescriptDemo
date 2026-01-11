class Customer{
    custid:number
    custname:string
    custcity:string
}

interface Icustomer{
        NewCustomer(c:Customer):void;
        EditCustomer(id:number,c:Customer):void;
        DeleteCustomer(id:number):void;
        SearchCustomer(id:number):Customer;
        SearchCustomerByName(name:string):Customer;
        ShowAll():Customer[];
}

// abstract class se{

// }
// class b extends se{

// }
class CustomerService implements Icustomer{
   
    customers:Customer[]=[
        {custcity:"Gold",custid:12,custname:"sera"},
         {custcity:"Go",custid:13,custname:"se"},
          {custcity:"old",custid:14,custname:"era"}
    ];
     ShowAll(): Customer[] {
        return this.customers
    }
    NewCustomer(c: Customer): void {
        this.customers.push(c)
    }
    EditCustomer(id: number,c:Customer): void {
        let f:Customer=this.customers.find(c=>c.custid==id);
        console.log(f);    
        f.custname=c.custname;
        f.custcity=c.custcity;
    }
    DeleteCustomer(id: number): void {
        
        const index = this.customers.findIndex(c => c.custid === id);
            if (index !== -1) {
                this.customers.splice(index, 1);
            }

    }
    SearchCustomer(id: number): Customer {
        return this.customers.find(c=>c.custid==id)
    }
    SearchCustomerByName(name: string): Customer {
        return this.customers.find(c=>c.custname==name)
    }
   
}

let service:CustomerService=new CustomerService();
console.log(service.ShowAll());
console.log(service.SearchCustomer(12))
console.log(service.SearchCustomerByName("sera"))

let c1:Customer=new Customer()
c1.custid=4;
c1.custname="Hari";
c1.custcity="Pune";
console.log("Adding new customer");
service.NewCustomer(c1);

console.log(service.ShowAll());