# CampusKeke – System Architecture

## 1. Shape of System

CampusKeke will use a modular monolithic architecture. The system will operate as one application with separate sections for users, Keke drivers and administrators.

This approach is suitable because the project is designed for Babcock University and does not initially require several independent applications.

## 2. Database Decision

The proposed database for CampusKeke is MySQL.

MySQL will store user details, driver information, reported locations, availability status and account approval records.

The database will be hosted online so that users can access updated information through the application using different devices. The group will select a suitable hosting provider during implementation.

## 3. Buy vs Build

### What we will use

- MySQL for database management.
- An existing web hosting service for deployment.
- Existing development tools for writing and testing the application.

### What we will build

- User registration and login.
- Driver registration.
- Driver availability updates.
- Driver location updates.
- Administrator approval of driver accounts.
- Display of available Keke drivers.

The group will develop these features because they are the main functions of CampusKeke and are designed around the transportation needs of Babcock University.
