package com.example.Rapid_civic_issue_solver.controllers;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Rapid_civic_issue_solver.models.Complaint;
import com.example.Rapid_civic_issue_solver.repositories.ComplaintRepository;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin("*") // ✅ Allow frontend access
public class ComplaintController {

    @Autowired
    private ComplaintRepository complaintRepository;

    // ✅ Add a new complaint
    

    // ✅ Get all complaints
    @GetMapping
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    // ✅ Get a complaint by ID
    @GetMapping("/{id}")
    public Optional<Complaint> getComplaintById(@PathVariable Long id) {
        return complaintRepository.findById(id);
    }

    // ✅ Update complaint status
    @PutMapping("/{id}")
    public Complaint updateComplaint(@PathVariable Long id, @RequestBody Complaint updatedComplaint) {
        return complaintRepository.findById(id).map(complaint -> {
            complaint.setStatus(updatedComplaint.getStatus());
            return complaintRepository.save(complaint);
        }).orElseThrow(() -> new RuntimeException("Complaint not found!"));
    }
}
