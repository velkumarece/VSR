package com.Jonas.springbootbackend.repository;

import com.Jonas.springbootbackend.model.SignalInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepository extends JpaRepository<SignalInfo, Long>{
    
    
}
