package com.example.Rapid_civic_issue_solver.services;

import org.springframework.stereotype.Service;

import com.example.Rapid_civic_issue_solver.models.Complaint;
import com.example.Rapid_civic_issue_solver.repositories.ComplaintRepository;

@Service
public class ComplaintService {
    
    private final ComplaintRepository repository;
    
    public ComplaintService(ComplaintRepository repository) {
        this.repository = repository;
    }

    // ✅ AI Categorization (Mock for now)
    public String categorizeComplaint(String description) {
        if (description.toLowerCase().contains("road")) return "Road Department";
        if (description.toLowerCase().contains("garbage")) return "Sanitation";
        if (description.toLowerCase().contains("water")) return "Water Department";
        return "General";
    }

    // ✅ Save Complaint with AI Categorization
    public Complaint saveComplaint(Complaint complaint) {
        String department = categorizeComplaint(complaint.getDescription());
        complaint.setDepartment(department);  // ✅ Now it works!
        return repository.save(complaint);
    }
}
