# Employee Management System

A modern, responsive web application built with React for managing employee tasks and project workflows.

## Features

### 🚀 Core Functionality
- **User Authentication**: Secure login system for employees and administrators
- **Task Management**: Complete task lifecycle management (New → Active → Completed/Failed)
- **Real-time Updates**: Instant UI updates without page reloads
- **Responsive Design**: Modern, mobile-friendly interface

### 👥 Employee Features
- **Dashboard**: Overview of task counts and current status
- **Task Acceptance**: Accept new tasks and move them to active status
- **Task Completion**: Mark tasks as completed or failed
- **Task Reset**: Reset completed tasks back to new status
- **Task Retry**: Retry failed tasks

### 🔧 Admin Features
- **Task Creation**: Create and assign new tasks to employees
- **Task Overview**: Monitor all employee task statuses
- **Employee Management**: View employee performance metrics

### 📊 Task Statuses
- **New**: Tasks awaiting acceptance
- **Active**: Tasks currently being worked on
- **Completed**: Successfully finished tasks
- **Failed**: Tasks that couldn't be completed

## Technology Stack

- **Frontend**: React 18 with modern hooks
- **State Management**: React Context API + Local State
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Storage**: LocalStorage with data validation

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd EmployeeMs
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Default Login Credentials

#### Admin Access
- **Email**: admin@example.com
- **Password**: 123

#### Employee Access
- **Email**: u@gmail.com
- **Password**: 123
- **Email**: employee2@example.com
- **Password**: 123
- **Email**: employee3@example.com
- **Password**: 123
- **Email**: employee4@example.com
- **Password**: 123
- **Email**: employee5@example.com
- **Password**: 123

### Task Management Workflow

1. **Admin creates a task** and assigns it to an employee
2. **Employee accepts the task** (status changes from "New" to "Active")
3. **Employee works on the task** and marks it as completed or failed
4. **Completed tasks can be reset** back to "New" status
5. **Failed tasks can be retried** (moved back to "New" status)

## Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── dashboard/      # Dashboard components
│   ├── others/         # Utility components
│   └── taskList/       # Task management components
├── context/            # React Context providers
├── utils/              # Utility functions and localStorage management
└── pages/              # Page components
```

## Key Components

- **AuthProvider**: Manages authentication state and user data
- **EmployeeDashboard**: Employee task management interface
- **AdminDashboard**: Administrative task creation and monitoring
- **Task Components**: Individual task status management components
- **LocalStorage Utils**: Data persistence and validation functions

## Data Persistence

The application uses localStorage for data persistence with:
- Automatic data validation and repair
- Consistent task status management
- Real-time task count updates
- Error handling and recovery

## Recent Improvements

### ✅ Fixed Issues
- **Task Status Updates**: Accept, reset, and retry functionality now works correctly
- **Page Reloads**: Eliminated unnecessary page refreshes for better UX
- **State Management**: Implemented proper React state management
- **Error Handling**: Added comprehensive error handling and user feedback
- **Data Validation**: Improved data integrity and consistency

### 🚀 New Features
- **Loading States**: Visual feedback during task operations
- **Double-click Prevention**: Prevents accidental multiple submissions
- **Real-time Updates**: Instant UI updates when tasks change status
- **Better Error Messages**: Clear feedback for failed operations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
