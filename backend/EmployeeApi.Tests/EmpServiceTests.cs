
using EmployeeApi.Data;
using EmployeeApi.Models;
using EmployeeApi.Services;
using Microsoft.EntityFrameworkCore;
using Moq;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Xunit;

namespace EmployeeApi.Tests
{
    public class EmpServiceTests
    {
        [Fact]
        public async Task GetEmployees_ReturnsListOfEmployees()
        {
            // Arrange
            var options = new DbContextOptionsBuilder<EmployeeDbContext>()
                .UseInMemoryDatabase(databaseName: "EmployeeDb_Get")
                .Options;

            using (var context = new EmployeeDbContext(options))
            {
                context.Employees.Add(new Employee { Id = 1, Name = "Test1", Address = "Addr1", Salary = 1000 });
                context.Employees.Add(new Employee { Id = 2, Name = "Test2", Address = "Addr2", Salary = 2000 });
                context.SaveChanges();
            }

            using (var context = new EmployeeDbContext(options))
            {
                var service = new EmpService(context);

                // Act
                var result = await service.GetEmployees();

                // Assert
                Assert.Equal(2, result.Count);
            }
        }

        [Fact]
        public async Task AddEmployee_AddsEmployeeToDatabase()
        {
            // Arrange
            var options = new DbContextOptionsBuilder<EmployeeDbContext>()
                .UseInMemoryDatabase(databaseName: "EmployeeDb_Add")
                .Options;

            var newEmployee = new Employee { Name = "Test3", Address = "Addr3", Salary = 3000 };

            using (var context = new EmployeeDbContext(options))
            {
                var service = new EmpService(context);

                // Act
                await service.AddEmployee(newEmployee);
            }

            // Assert
            using (var context = new EmployeeDbContext(options))
            {
                Assert.Equal(1, context.Employees.Count());
                Assert.Equal("Test3", context.Employees.Single().Name);
            }
        }
    }
}
