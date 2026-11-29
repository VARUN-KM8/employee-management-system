package com.ems.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ems.entity.Employee;
import com.ems.repository.EmployeeRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
@Transactional
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;

    // Constructor injection
    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // Create employee
    @Override
    public Employee createEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    // Get all employees
    @Override
    @Transactional(readOnly = true)
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // Get employee by employee number
    @Override
    @Transactional(readOnly = true)
    public Optional<Employee> getEmployeeById(Integer empNo) {
        return employeeRepository.findById(empNo);
    }

    // Update employee
    @Override
    public Employee updateEmployee(Integer empNo, Employee employee) {

        Employee existingEmployee = employeeRepository.findById(empNo)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Employee not found with ID: " + empNo));

        existingEmployee.setEmpName(employee.getEmpName());
        existingEmployee.setDoj(employee.getDoj());
        existingEmployee.setGender(employee.getGender());
        existingEmployee.setBsalary(employee.getBsalary());

        return employeeRepository.save(existingEmployee);
    }

    // Delete employee
    @Override
    public void deleteEmployee(Integer empNo) {

        if (!employeeRepository.existsById(empNo)) {
            throw new EntityNotFoundException(
                    "Employee not found with ID: " + empNo);
        }

        employeeRepository.deleteById(empNo);
    }

    // Report: employees whose names start with a letter
    @Override
    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByPrefix(String letter) {
        return employeeRepository.findByEmpNameStartingWithIgnoreCase(letter);
    }

    // Report: employees with minimum years of experience
    @Override
    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByExperience(int years) {

        LocalDate cutoffDate = LocalDate.now().minusYears(years);

        return employeeRepository.findByDojBefore(cutoffDate);
    }

    // Report: employees with salary greater than or equal to minimum salary
    @Override
    @Transactional(readOnly = true)
    public List<Employee> getEmployeesByMinimumSalary(BigDecimal minSalary) {
        return employeeRepository.findByBsalaryGreaterThanEqual(minSalary);
    }
}