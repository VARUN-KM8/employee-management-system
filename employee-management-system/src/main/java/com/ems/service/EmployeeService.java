package com.ems.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import com.ems.entity.Employee;

public interface EmployeeService {

    // Create employee
    Employee createEmployee(Employee employee);

    // Get all employees
    List<Employee> getAllEmployees();

    // Get employee by employee number
    Optional<Employee> getEmployeeById(Integer empNo);

    // Update employee
    Employee updateEmployee(Integer empNo, Employee employee);

    // Delete employee
    void deleteEmployee(Integer empNo);

    // Report: employees whose names start with a letter
    List<Employee> getEmployeesByPrefix(String letter);

    // Report: employees with minimum years of experience
    List<Employee> getEmployeesByExperience(int years);

    // Report: employees with salary greater than or equal to minimum
    List<Employee> getEmployeesByMinimumSalary(BigDecimal minSalary);
}