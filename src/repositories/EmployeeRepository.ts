import { Employee } from "../models/Employee.js";

export class EmployeeRepository {
    // Handle the collection --> Employees:Employee[]
    private _employees: Employee[] = []

    public getById(id: number): Employee | undefined {
        const result = this._employees.find(function (element) {
            return element.id === id
        })
        return result
    }

    public add(newEmployee: Employee): void {
        console.log("Adding new Emoloyee", newEmployee)
        const result = this.getById(newEmployee.id)
        if (result !== undefined) {
            throw new Error("Id is already used")
        }
        else {
            this._employees.push(newEmployee)
            console.log("Employee Data saved sucesfully in Array")
        }
    }

    private _generateEmpId(): number {
        let id = 1;
        while (this.getById(id) !== undefined) {
            id++; //Id is used and we will use the next number as id
        }
        return id;
    }

    public createEmployee(name: string, salary: number): Employee {
        const id = this._generateEmpId();
        const emp = new Employee(id, name, salary)
        this.add(emp)
        return emp;
    }

    public updateSalary(id: number, newsalary: number): void {
        const emp = this.getById(id);
        if (emp === undefined) {

            throw new Error(`Employee not found with id: ${id}`)
        }
        else {
            emp.salary = newsalary
            console.log(`Salary Updated for the Employee`, emp)
        }
    }

    public getAllEmployees(): Employee[] {
        return [...this._employees]; // always written the shallow copy
    }
}

