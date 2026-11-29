package com.ems.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ems.dto.EmployeeDTO;
import com.ems.entity.Employee;
import com.ems.service.EmployeeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    // Constructor injection
    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Convert Entity to DTO
    private EmployeeDTO convertToDTO(Employee employee) {

        EmployeeDTO dto = new EmployeeDTO();

        dto.setEmpNo(employee.getEmpNo());
        dto.setEmpName(employee.getEmpName());
        dto.setDoj(employee.getDoj());
        dto.setGender(employee.getGender());
        dto.setBsalary(employee.getBsalary());

        return dto;
    }

    // Convert DTO to Entity
    private Employee convertToEntity(EmployeeDTO dto) {

        Employee employee = new Employee();

        employee.setEmpName(dto.getEmpName());
        employee.setDoj(dto.getDoj());
        employee.setGender(dto.getGender());
        employee.setBsalary(dto.getBsalary());

        return employee;
    }

    // 1. CREATE EMPLOYEE
    // POST /api/v1/employees
    @PostMapping
    public ResponseEntity<EmployeeDTO> createEmployee(
            @Valid @RequestBody EmployeeDTO dto) {

        Employee employee = convertToEntity(dto);

        Employee savedEmployee = employeeService.createEmployee(employee);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(convertToDTO(savedEmployee));
    }

    // 2. GET ALL EMPLOYEES
    // GET /api/v1/employees
    @GetMapping
    public ResponseEntity<List<EmployeeDTO>> getAllEmployees() {

        List<EmployeeDTO> employees = employeeService.getAllEmployees()
                .stream()
                .map(this::convertToDTO)
                .toList();

        return ResponseEntity.ok(employees);
    }

    // 3. GET EMPLOYEE BY ID
    // GET /api/v1/employees/{empNo}
    @GetMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> getEmployeeById(
            @PathVariable Integer empNo) {

        return employeeService.getEmployeeById(empNo)
                .map(employee -> ResponseEntity.ok(convertToDTO(employee)))
                .orElse(ResponseEntity.notFound().build());
    }

    // 4. UPDATE EMPLOYEE
    // PUT /api/v1/employees/{empNo}
    @PutMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> updateEmployee(
            @PathVariable Integer empNo,
            @Valid @RequestBody EmployeeDTO dto) {

        Employee employee = convertToEntity(dto);

        Employee updatedEmployee =
                employeeService.updateEmployee(empNo, employee);

        return ResponseEntity.ok(convertToDTO(updatedEmployee));
    }

    // 5. DELETE EMPLOYEE
    // DELETE /api/v1/employees/{empNo}
    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> deleteEmployee(
            @PathVariable Integer empNo) {

        employeeService.deleteEmployee(empNo);

        return ResponseEntity.noContent().build();
    }

    // 6. REPORT: EMPLOYEE NAME PREFIX
    // GET /api/v1/employees/reports/prefix?letter=S
    @GetMapping("/reports/prefix")
    public ResponseEntity<List<EmployeeDTO>> getEmployeesByPrefix(
            @RequestParam String letter) {

        List<EmployeeDTO> employees =
                employeeService.getEmployeesByPrefix(letter)
                .stream()
                .map(this::convertToDTO)
                .toList();

        return ResponseEntity.ok(employees);
    }

    // 7. REPORT: EXPERIENCE
    // GET /api/v1/employees/reports/experience?years=3
    @GetMapping("/reports/experience")
    public ResponseEntity<List<EmployeeDTO>> getEmployeesByExperience(
            @RequestParam int years) {

        if (years < 0) {
            return ResponseEntity.badRequest().build();
        }

        List<EmployeeDTO> employees =
                employeeService.getEmployeesByExperience(years)
                .stream()
                .map(this::convertToDTO)
                .toList();

        return ResponseEntity.ok(employees);
    }

    // 8. REPORT: MINIMUM SALARY
    // GET /api/v1/employees/reports/salary?minSalary=30000
    @GetMapping("/reports/salary")
    public ResponseEntity<List<EmployeeDTO>> getEmployeesByMinimumSalary(
            @RequestParam BigDecimal minSalary) {

        if (minSalary.compareTo(BigDecimal.ZERO) < 0) {
            return ResponseEntity.badRequest().build();
        }

        List<EmployeeDTO> employees =
                employeeService.getEmployeesByMinimumSalary(minSalary)
                .stream()
                .map(this::convertToDTO)
                .toList();

        return ResponseEntity.ok(employees);
    }
}