-- Reference schema. Spring Boot's Hibernate ddl-auto=update will create
-- these tables automatically on first run (see DataSeeder.java for the
-- default admin/employee seed data) - this file is here for anyone who
-- prefers to run migrations by hand or inspect the shape of the schema.

CREATE DATABASE IF NOT EXISTS employee_db
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE employee_db;

CREATE TABLE IF NOT EXISTS employees (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name    VARCHAR(100)   NOT NULL,
    last_name     VARCHAR(100)   NOT NULL,
    department    VARCHAR(100)   NOT NULL,
    salary        DECIMAL(12,2)  NOT NULL,
    created_at    TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admins (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    username       VARCHAR(100) NOT NULL UNIQUE,
    password_hash  VARCHAR(60)  NOT NULL
);
