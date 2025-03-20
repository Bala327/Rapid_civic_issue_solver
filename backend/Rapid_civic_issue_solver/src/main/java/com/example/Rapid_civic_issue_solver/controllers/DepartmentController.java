package com.example.Rapid_civic_issue_solver.controllers;

import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.Rapid_civic_issue_solver.models.Department;
import com.example.Rapid_civic_issue_solver.repositories.DepartmentRepository;

@CrossOrigin(origins = "http://localhost:3000")  // ✅ Allow frontend requests
@RestController
@RequestMapping("/api/departments")  // ✅ API Base Path
public class DepartmentController {

    private final DepartmentRepository departmentRepository;

    public DepartmentController(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    // ✅ Fix Department Login API
    @PostMapping("/login")
    public ResponseEntity<?> departmentLogin(@RequestParam String departmentId, @RequestParam String password) {
        Optional<Department> department = departmentRepository.findById(departmentId);

        if (department.isPresent()) {
            Department dept = department.get();
            if (dept.getPassword().equals(password)) {  // ✅ Validate password
                return ResponseEntity.ok("{\"message\": \"Login successful\", \"department\": \"" + dept.getDepartmentName() + "\"}");
            } else {
                return ResponseEntity.status(401).body("{\"error\": \"Invalid password\"}");
            }
        } else {
            return ResponseEntity.status(404).body("{\"error\": \"Department ID not found\"}");
        }
    }
}
