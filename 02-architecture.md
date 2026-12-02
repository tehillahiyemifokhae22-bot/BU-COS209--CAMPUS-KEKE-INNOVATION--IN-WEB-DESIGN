# CampusKeke – System Architecture

## 1. Shape of System

For CampusKeke, we plan to use a modular monolithic architecture. This means that the system will be built as one application, it will have different sections for students, Keke drivers and administrators.

We chose this because the project is meant to serve Babcock University Students and Babcock University itself. Having everything in one application will make it easier for us to develop and manage the system.

## 2. Database Decision

We plan to use MySQL as the database for CampusKeke.

It will be used to keep records such as user details, driver information, the locations reported by drivers, their availability and whether their accounts have been approved by an administrator.

We intend to host the database online so that the application can access the information from different devices. We will decide on the hosting provider when we begin implementation.

## 3. Buy vs Build

### What we plan to use

- MySQL to manage and store the application's data.
- An existing web hosting service to make the application available online.
- Development tools to write, test and maintain our code.

### What we plan to build

Our group will develop the main features of CampusKeke, which are:

- Registration and login for users.
- Registration for Keke drivers.
- A feature for drivers to update their availability.
- A feature for drivers to report their current location.
- An admin section for approving driver accounts.
- A page where users can view available Keke drivers.

We decided to build these features ourselves because they are the main things the CampusKeke system needs to do for Babcock University.
