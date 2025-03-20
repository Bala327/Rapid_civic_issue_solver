package com.example.Rapid_civic_issue_solver.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.Rapid_civic_issue_solver.models.Department;

@Repository
public interface DepartmentRepository extends JpaRepository<Department, String> {
    Optional<Department> findById(String departmentId); // ✅ Find department by ID
}
