# Issue Tracker

## Overview
The Issue Tracker is a web application designed to help users manage and track issues effectively. It consists of a Python backend serving REST APIs and an Angular frontend for user interaction.

## Project Structure
The project is organized into two main directories: `backend` and `frontend`.

### Backend
- **app.py**: Entry point of the backend application. Initializes the Flask app and sets up routes.
- **models/**: Contains the data models for the application.
  - **issue.py**: Defines the Issue model with properties such as id, title, status, priority, assignee, createdAt, and updatedAt.
- **routes/**: Contains the API routes for handling issues.
  - **issues.py**: Defines endpoints for health check, retrieving all issues, retrieving a single issue, creating a new issue, and updating an existing issue.
- **utils/**: Contains utility functions for database operations.
  - **database.py**: Contains the Issue model and in-memory database implementation.
- **requirements.txt**: Lists the dependencies required for the backend application.

### Frontend
- **src/**: Contains the source code for the Angular application.
  - **app/**: Contains the main application components and services.
    - **components/**: Contains UI components for displaying and managing issues.
      - **issue-list/**: Component for listing issues with search, filter, sort, and pagination functionality.
      - **issue-form/**: Component for creating and editing issues with form validation.
      - **issue-detail/**: Component for displaying detailed issue information.
    - **services/**: Contains services for making HTTP requests to the backend API.
      - **issue.service.ts**: Service for all issue-related API calls.
    - **models/**: Defines the structure of issue objects.
      - **issue.model.ts**: TypeScript interfaces for Issue and IssueResponse.
  - **app.component.ts**: Root component of the application.
  - **app.module.ts**: Root module of the Angular application with routing configuration.
  - **main.ts**: Main entry point for the Angular application.
  - **index.html**: Main HTML file for the Angular application.
  - **styles.css**: Global styles for the application.
  - **environments/**: Contains environment configuration files.
- **angular.json**: Configuration file for the Angular project.
- **package.json**: Configuration file for npm, listing dependencies and scripts.
- **tsconfig.json**: Configuration file for TypeScript.
- **tsconfig.app.json**: Application-specific TypeScript configuration.

## Features

### Backend Features
- Health check endpoint
- Full CRUD operations for issues
- Search functionality by title
- Filtering by status, priority, and assignee
- Sorting support with ascending/descending order
- Pagination with configurable page size
- In-memory database with sample data
- Auto-generated IDs and timestamps

### Frontend Features
- Responsive issue list with table view
- Search box for title-based searching
- Dropdown filters for status, priority, and assignee
- Column sorting with visual indicators
- Pagination controls
- Create new issue form with validation
- Edit existing issues
- Detailed issue view
- Angular routing for navigation
- HTTP client integration

## API Endpoints
- **GET /health**: Health check endpoint returning `{"status": "ok"}`.
- **GET /issues**: Retrieve all issues with support for:
  - `search`: Search by title
  - `status`: Filter by status
  - `priority`: Filter by priority  
  - `assignee`: Filter by assignee
  - `sortBy`: Sort field (id, title, status, priority, assignee, updated_at)
  - `sortOrder`: Sort direction (asc, desc)
  - `page`: Page number for pagination
  - `pageSize`: Number of items per page
- **GET /issues/:id**: Retrieve a single issue by ID.
- **POST /issues**: Create a new issue (auto-generates id, createdAt, updatedAt).
- **PUT /issues/:id**: Update an existing issue by ID (auto-updates updatedAt).

## Installation

### Prerequisites
- Python 3.7+
- Node.js 12+
- npm

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install the required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Start the backend server:
   ```bash
   python app.py
   ```
   
   The API will be available at `http://localhost:5000`

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install the required dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```
   
   The application will be available at `http://localhost:4200`

## Usage
1. Start both the backend and frontend servers as described above.
2. Access the application in your web browser at `http://localhost:4200`.
3. Use the frontend interface to:
   - View the list of issues in a table format
   - Search for issues by title
   - Filter issues by status, priority, or assignee
   - Sort issues by clicking column headers
   - Navigate through pages using pagination controls
   - Create new issues using the "Create Issue" button
   - Edit existing issues using the "Edit" button
   - View detailed issue information by clicking on a row

## Technology Stack

### Backend
- Python 3
- Flask (Web framework)
- Flask-CORS (Cross-origin requests)

### Frontend
- Angular 12
- TypeScript
- RxJS
- Angular Router
- Angular Forms (Reactive Forms)
- Angular HTTP Client

## Sample Data
The application comes with pre-seeded sample issues including:
- Login page issues
- Feature requests
- Bug fixes
- Performance improvements
- Documentation updates

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.