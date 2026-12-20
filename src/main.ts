import { Employee } from "./models/Employee.js";
import { EmployeeRepository } from "./repositories/EmployeeRepository.js";

const empRepo = new EmployeeRepository();

// Add first employee manually
const empOne = new Employee(101, "Jatin", 70000);
empRepo.addEmployee(empOne);

// Create remaining employees
empRepo.createEmployee("Uday", 50000);
empRepo.createEmployee("Amit", 45000);
empRepo.createEmployee("Rohit", 67000);
empRepo.createEmployee("Ajay", 80000);
empRepo.createEmployee("Ritu", 50000);

// Display all employees
console.log(empRepo.getAllEmployees());