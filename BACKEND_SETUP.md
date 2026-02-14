
# Full Stack Setup Guide: React + Spring Boot + MySQL

## Part 1: MySQL Workbench (The Database)

**Action:** Open MySQL Workbench, create a new connection (usually `localhost:3306`), and run the following SQL script to create your database and tables.

```sql
CREATE DATABASE scholarly_db;
USE scholarly_db;

-- 1. Create Users Table
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(100),
    role VARCHAR(20),
    enrollment_number VARCHAR(50),
    qualification VARCHAR(100),
    income DOUBLE,
    gpa VARCHAR(10),
    department VARCHAR(100)
);

-- 2. Create Scholarships Table
CREATE TABLE scholarships (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255),
    description TEXT,
    amount DOUBLE,
    deadline VARCHAR(20),
    category VARCHAR(50),
    eligibility TEXT,
    is_active BOOLEAN
);

-- 3. Create Applications Table
CREATE TABLE applications (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50),
    scholarship_id VARCHAR(50),
    status VARCHAR(20),
    applied_date VARCHAR(20),
    aadhaar_number VARCHAR(20),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (scholarship_id) REFERENCES scholarships(id)
);

-- 4. Insert Mock Data (Optional)
INSERT INTO scholarships VALUES ('s1', 'Merit Excellence Award', 'Top performers grant', 25000, '2024-12-15', 'Merit', 'GPA > 8.0', true);
```

---

## Part 2: Spring Boot Project (The Backend Logic)

**Action:** Go to [start.spring.io](https://start.spring.io/) to generate your project.
*   **Project:** Maven
*   **Language:** Java
*   **Dependencies to Add:** Spring Web, Spring Data JPA, MySQL Driver, Lombok (optional).

### 1. Configure Database Connection
Open `src/main/resources/application.properties` in your Java project and add this:

```properties
spring.application.name=scholarly
server.port=8080

# Database Connection
spring.datasource.url=jdbc:mysql://localhost:3306/scholarly_db
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Settings
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

### 2. Create Java Files (In VS Code / IntelliJ)

**Directory:** `src/main/java/com/scholarly/model`

**User.java** (Updated with @Entity for Database)
```java
package com.scholarly.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {
    @Id
    private String id;
    private String name;
    private String email;
    private String password;
    private String role; 
    private String enrollmentNumber;
    
    // Profile Data embedded for simplicity
    private String qualification;
    private double income;
    private String gpa;
    private String department;

    // Generate Getters and Setters here
}
```

**Scholarship.java**
```java
package com.scholarly.model;

import jakarta.persistence.*;

@Entity
@Table(name = "scholarships")
public class Scholarship {
    @Id
    private String id;
    private String name;
    private String description;
    private double amount;
    private String deadline;
    private String category;
    private String eligibility;
    private boolean isActive;

    // Generate Getters and Setters here
}
```

**Application.java**
```java
package com.scholarly.model;

import jakarta.persistence.*;

@Entity
@Table(name = "applications")
public class Application {
    @Id
    private String id;
    private String userId;
    private String scholarshipId;
    private String status; 
    private String appliedDate;
    private String aadhaarNumber;

    // Generate Getters and Setters here
}
```

### 3. Create Repositories (Data Access Layer)

**Directory:** `src/main/java/com/scholarly/repository`

**UserRepository.java**
```java
package com.scholarly.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.scholarly.model.User;

public interface UserRepository extends JpaRepository<User, String> {
    User findByEmail(String email);
}
```

**ScholarshipRepository.java**
```java
package com.scholarly.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.scholarly.model.Scholarship;

public interface ScholarshipRepository extends JpaRepository<Scholarship, String> {
}
```

**ApplicationRepository.java**
```java
package com.scholarly.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.scholarly.model.Application;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, String> {
    List<Application> findByUserId(String userId);
}
```

### 4. Create Controllers (API Endpoints)

**Directory:** `src/main/java/com/scholarly/controller`

**AuthController.java**
```java
package com.scholarly.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.scholarly.model.User;
import com.scholarly.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public User login(@RequestBody User loginDetails) {
        User user = userRepository.findByEmail(loginDetails.getEmail());
        if (user != null && user.getPassword().equals(loginDetails.getPassword())) {
            return user;
        }
        return null; // Handle error appropriately
    }

    @PostMapping("/register")
    public User register(@RequestBody User newUser) {
        return userRepository.save(newUser);
    }
}
```

**ScholarshipController.java**
```java
package com.scholarly.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.scholarly.model.Scholarship;
import com.scholarly.repository.ScholarshipRepository;

@RestController
@RequestMapping("/api/scholarships")
@CrossOrigin(origins = "http://localhost:3000")
public class ScholarshipController {

    @Autowired
    private ScholarshipRepository scholarshipRepository;

    @GetMapping
    public List<Scholarship> getAllScholarships() {
        return scholarshipRepository.findAll();
    }
}
```

**ApplicationController.java**
```java
package com.scholarly.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.scholarly.model.Application;
import com.scholarly.repository.ApplicationRepository;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:3000")
public class ApplicationController {

    @Autowired
    private ApplicationRepository applicationRepository;

    @GetMapping
    public List<Application> getApplications(@RequestParam(required = false) String userId) {
        if (userId != null) {
            return applicationRepository.findByUserId(userId);
        }
        return applicationRepository.findAll();
    }

    @PostMapping
    public Application submitApplication(@RequestBody Application app) {
        return applicationRepository.save(app);
    }

    @PutMapping("/{id}/status")
    public void updateStatus(@PathVariable String id, @RequestBody Application statusUpdate) {
        Application app = applicationRepository.findById(id).orElse(null);
        if (app != null) {
            app.setStatus(statusUpdate.getStatus());
            applicationRepository.save(app);
        }
    }
}
```
