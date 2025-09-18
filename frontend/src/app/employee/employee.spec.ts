import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { EmployeeComponent } from './employee';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';

describe('EmployeeComponent', () => {
  let component: EmployeeComponent;
  let fixture: ComponentFixture<EmployeeComponent>;
  let employeeService: EmployeeService;

  const mockEmployees: Employee[] = [
    { id: 1, name: 'Test1', address: 'Addr1', salary: 1000 },
    { id: 2, name: 'Test2', address: 'Addr2', salary: 2000 }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HttpClientTestingModule, FormsModule, EmployeeComponent ],
      providers: [ EmployeeService ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeComponent);
    component = fixture.componentInstance;
    employeeService = TestBed.inject(EmployeeService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should get employees on init', () => {
    spyOn(employeeService, 'getEmployees').and.returnValue(of(mockEmployees));
    fixture.detectChanges();
    expect(component.employees.length).toBe(2);
    expect(employeeService.getEmployees).toHaveBeenCalled();
  });

  it('should add an employee', () => {
    const newEmployee: Employee = { id: 3, name: 'Test3', address: 'Addr3', salary: 3000 };
    spyOn(employeeService, 'addEmployee').and.returnValue(of(newEmployee));
    component.newEmployee = newEmployee;
    component.addEmployee();
    expect(component.employees.length).toBe(1);
    expect(component.employees[0]).toEqual(newEmployee);
    expect(employeeService.addEmployee).toHaveBeenCalledWith(newEmployee);
  });
});