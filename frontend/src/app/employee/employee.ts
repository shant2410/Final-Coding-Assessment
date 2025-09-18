
import { Component, OnInit } from '@angular/core';
import { Employee } from '../models/employee';
import { EmployeeService } from '../services/employee.service';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.html',
  styleUrls: ['./employee.css'],
  standalone: true,
  imports: [FormsModule, HttpClientModule, CommonModule]
})
export class EmployeeComponent implements OnInit {

  employees: Employee[] = [];
  newEmployee: Employee = { id: 0, name: '', address: '', salary: 0 };

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.getEmployees();
  }

  getEmployees(): void {
    this.employeeService.getEmployees()
      .subscribe(employees => this.employees = employees);
  }

  addEmployee(): void {
    this.employeeService.addEmployee(this.newEmployee)
      .subscribe(employee => {
        this.employees.push(employee);
        this.newEmployee = { id: 0, name: '', address: '', salary: 0 };
      });
  }
}