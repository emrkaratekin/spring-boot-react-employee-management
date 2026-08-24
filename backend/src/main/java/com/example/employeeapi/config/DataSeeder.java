package com.example.employeeapi.config;

import com.example.employeeapi.model.AdminUser;
import com.example.employeeapi.model.Employee;
import com.example.employeeapi.repository.AdminUserRepository;
import com.example.employeeapi.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

/**
 * Seeds a default admin account and a few sample employees on first run,
 * so the app is usable immediately after `mvn spring-boot:run` without a
 * separate manual SQL step. Safe to run every startup: it only inserts
 * when the tables are empty.
 *
 * Default login: admin / admin123
 * Change this password (or delete the row) before using this anywhere
 * beyond local development.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(AdminUserRepository adminUserRepository,
                       EmployeeRepository employeeRepository,
                       PasswordEncoder passwordEncoder) {
        this.adminUserRepository = adminUserRepository;
        this.employeeRepository = employeeRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (adminUserRepository.count() == 0) {
            AdminUser admin = new AdminUser("admin", passwordEncoder.encode("admin123"));
            adminUserRepository.save(admin);
            System.out.println(">> Seeded default admin login: admin / admin123 (please change this)");
        }

        if (employeeRepository.count() == 0) {
            employeeRepository.save(new Employee("John", "Smith", "Engineering", new BigDecimal("65000.00")));
            employeeRepository.save(new Employee("Emily", "Davis", "Marketing", new BigDecimal("52000.00")));
            employeeRepository.save(new Employee("Michael", "Brown", "Finance", new BigDecimal("58000.00")));
        }
    }
}
