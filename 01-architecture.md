# CampusKeke Architecture Structure
# 1. CampusKeke Architectural layers and steps
We will use a 3 layer architecture for CampusKeke

# a. Presentation layer
This layer is responsible for the displaying of information, it is the interactive part of the system. It includes the login page, map(to check the location of kekes), user and keke drivers dashboard.

# b. Application layer
This part helps handle main operations. It checks for the availability of kekes, it manages users accounts and processes requests.

# c. Data layer
This part is responsible for soring, retrieving, managing information like user and keke driver details, locations of available kekes.

# How the layers work together
If a user opens CampusKeke
The presentation layer sends a request to the application layer. 
The application layer retrives the required information from the data layer and the result is sent back to the presentation layer.

# What the Backend will contain
1. Authentication:This handles the users and drivers registeration and login.
2. Availability managment: This updates the availability status of kekes
3. User management: stores information and manages users account
4. Keke management: stores information on the keke driver and manages their account.
5. Location management
6. Database: Stores application information
7. API: Connects the frontend and the backend together.

# Technology to be used
a. Frontend: Html, CSS and Javascript.
b. Backend: Node.js and Express
c. Database: MongoDB
d. API: REST API