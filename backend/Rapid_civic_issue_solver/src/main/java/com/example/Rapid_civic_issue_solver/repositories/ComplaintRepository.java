package com.example.Rapid_civic_issue_solver.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.Rapid_civic_issue_solver.models.Complaint;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
}

