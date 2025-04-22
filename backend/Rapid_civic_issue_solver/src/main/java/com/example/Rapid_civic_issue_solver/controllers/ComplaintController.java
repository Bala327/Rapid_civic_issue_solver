package com.example.Rapid_civic_issue_solver.controllers;

import java.nio.file.Files;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;  // ✅ Make sure this import is correct!
import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.Rapid_civic_issue_solver.models.Complaint;
import com.example.Rapid_civic_issue_solver.repositories.ComplaintRepository;

@CrossOrigin(origins = "http://localhost:3000") 
@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintRepository complaintRepository;
    private static final String UPLOAD_DIR = "uploads/";

    public ComplaintController(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    // ✅ Ensure uploads/ folder exists
    private void createUploadsDirectory() {
        try {
            Files.createDirectories(Paths.get(UPLOAD_DIR));
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    // ✅ Submit Complaint API (Handles Multipart File)
    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<?> registerComplaint(
            @RequestParam("name") String name,
            @RequestParam("phone") String phone,
            @RequestParam("type") String type,
            @RequestParam("privacy") String privacy,
            @RequestParam("description") String description,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        try {
            Complaint complaint = new Complaint();
            complaint.setName(name);
            complaint.setPhone(phone);
            complaint.setType(type);
            complaint.setPrivacy(privacy);
            complaint.setDescription(description);

            // ✅ Ensure the folder exists before saving the file
            createUploadsDirectory();

            // ✅ Save file if uploaded
            String filePath = null;
            if (file != null && !file.isEmpty()) {
                filePath = UPLOAD_DIR + file.getOriginalFilename();
                Files.copy(file.getInputStream(), Paths.get(filePath), StandardCopyOption.REPLACE_EXISTING);
                complaint.setMediaUrl(filePath);
            }

            // ✅ Save complaint in database
            Complaint savedComplaint = complaintRepository.save(complaint);

            return ResponseEntity.ok().body("{\"complaintId\": \"" + savedComplaint.getId() + "\", \"media_url\": \"" + filePath + "\"}");

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("{\"error\": \"Error saving complaint: " + e.getMessage() + "\"}");
        }
    }
    // ✅ Fetch Complaint by ID
    @GetMapping("/track/{complaintId}")
    public ResponseEntity<?> getComplaintById(@PathVariable Long complaintId) {
        System.out.println("Received request for Complaint ID: " + complaintId);  // ✅ Debugging

        Optional<Complaint> complaint = complaintRepository.findById(complaintId);

        if (complaint.isPresent()) {
            return ResponseEntity.ok(complaint.get());  // ✅ Returns complaint details
        } else {
            return ResponseEntity.status(404).body("{\"error\": \"Complaint not found\"}");
        }
    }
     // ✅ Fetch Complaints by Department (Fix for "No Complaints Available" issue)
     @GetMapping("/department/{departmentName}")
     public ResponseEntity<List<Complaint>> getComplaintsByDepartment(@PathVariable String departmentName) {
         List<Complaint> complaints = complaintRepository.findByDepartment(departmentName);
         return complaints.isEmpty() ? ResponseEntity.noContent().build() : ResponseEntity.ok(complaints);
     }
    

}
