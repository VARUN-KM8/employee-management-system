package com.ems.repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ems.entity.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {

    // Report 1: Employees whose names start with a letter
    List<Employee> findByEmpNameStartingWithIgnoreCase(String letter);

    // Report 2: Employees who joined before a given date
    List<Employee> findByDojBefore(LocalDate cutoffDate);

    // Report 3: Employees whose salary is greater than or equal to a value
    List<Employee> findByBsalaryGreaterThanEqual(BigDecimal salary);
}