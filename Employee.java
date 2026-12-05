package com.ems.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Pattern;

@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Empno")
    private Integer empNo;

    @NotBlank(message = "Employee name is required")
    @Column(name = "EmpName", nullable = false, length = 100)
    private String empName;

    @NotNull(message = "Date of joining is required")
    @PastOrPresent(message = "Date of joining cannot be in the future")
    @Column(name = "DoJ", nullable = false)
    private LocalDate doj;

    @NotBlank(message = "Gender is required")
    @Pattern(regexp = "Male|Female|Other",
            message = "Gender must be Male, Female, or Other")
    @Column(name = "Gender", nullable = false, length = 10)
    private String gender;

    @NotNull(message = "Basic salary is required")
    @DecimalMin(value = "0.01", message = "Salary must be greater than zero")
    @Column(name = "Bsalary", nullable = false, precision = 10, scale = 2)
    private BigDecimal bsalary;

    // Default constructor
    public Employee() {
    }

    // Getters and Setters

    public Integer getEmpNo() {
        return empNo;
    }

    public void setEmpNo(Integer empNo) {
        this.empNo = empNo;
    }

    public String getEmpName() {
        return empName;
    }

    public void setEmpName(String empName) {
        this.empName = empName;
    }

    public LocalDate getDoj() {
        return doj;
    }

    public void setDoj(LocalDate doj) {
        this.doj = doj;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public BigDecimal getBsalary() {
        return bsalary;
    }

    public void setBsalary(BigDecimal bsalary) {
        this.bsalary = bsalary;
    }
}