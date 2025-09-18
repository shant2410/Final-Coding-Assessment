
using EmployeeApi.Models;

namespace EmployeeApi.Services
{
    public interface IEmpService
    {
        Task<List<Employee>> GetEmployees();
        Task<Employee> AddEmployee(Employee employee);
    }
}
