# Student Automation Framework

A complete Playwright JavaScript automation framework using Page Object Model (POM) pattern for testing the Student Dashboard application.

## Project Overview

This framework demonstrates best practices for web automation testing with:
- **Page Object Model Pattern**: Encapsulation of page interactions
- **Async/Await**: Proper asynchronous handling
- **No Hardcoded Waits**: Using Playwright's built-in wait strategies
- **Reusable Methods**: Clean, maintainable test code
- **Playwright Expect Assertions**: Modern assertion methods

## Project Structure

```
StudentAutomation/
├── pages/
│   └── StudentPage.js          # Page Object for Student Dashboard
├── tests/
│   └── student.spec.js         # Test cases for Student Dashboard
├── utils/                      # Utility files (if needed)
├── playwright.config.js        # Playwright configuration
├── package.json               # Project dependencies and scripts
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. Navigate to the project directory:
```bash
cd StudentAutomation
```

2. Install dependencies:
```bash
npm install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run tests in Chrome browser only
```bash
npm run test:chrome
```

### Debug tests
```bash
npm run test:debug
```

### View test report
```bash
npm run test:report
```

## Test Application

**URL**: https://student-devcode.vercel.app/dashboard.html

## Locators Used

| Element | Locator |
|---------|---------|
| Name Textbox | `//input[1]` |
| Percentage Textbox | `//input[2]` |
| Add Button | `//body/button` |
| Table Name Cell | `//table/tbody/tr[2]/td[1]` |
| Table Percentage Cell | `//table/tbody/tr[2]/td[2]` |

## Page Object Methods

### StudentPage.js

- `navigateToPage()` - Navigate to the student dashboard
- `enterStudentName(name)` - Enter student name in the textbox
- `enterPercentage(percentage)` - Enter percentage value
- `clickAdd()` - Click the Add button
- `getEnteredName()` - Get the student name from the table
- `getEnteredPercentage()` - Get the percentage from the table

## Test Cases

### 1. Add Student Record Test
- Opens the dashboard
- Enters student name "John"
- Enters percentage "85"
- Clicks Add button
- Verifies the table contains "John"
- Verifies the table contains "85"

### 2. Verify Page Elements Visibility
- Validates that all input fields and buttons are visible

### 3. Multiple Student Entries Test
- Demonstrates reusability of page object methods
- Tests with different student data

## Key Features

✅ **Page Object Model Pattern**: Separation of test logic and page interactions  
✅ **No Hardcoded Waits**: Uses Playwright's intelligent wait mechanisms  
✅ **Proper Async/Await**: All async operations properly handled  
✅ **Reusable Methods**: Clean, meaningful method names  
✅ **Modern Assertions**: Playwright expect assertions  
✅ **Comprehensive Comments**: Well-documented code  
✅ **Multiple Browser Support**: Chromium, Firefox, WebKit  
✅ **Failure Screenshots**: Automatic screenshots on test failure  
✅ **HTML Reports**: Detailed test execution reports  

## Playwright Configuration

The framework is configured with:
- **Multiple browsers**: Chromium, Firefox, and WebKit
- **Parallel test execution**: Tests run in parallel for faster execution
- **Screenshots on failure**: Automatic capture of screenshots when tests fail
- **Detailed HTML reports**: Generated in `playwright-report/` directory
- **Trace collection**: On-first-retry trace collection for debugging

## Best Practices Implemented

1. **Encapsulation**: All page interactions are encapsulated in StudentPage class
2. **Reusability**: Common methods are created for repeated actions
3. **Maintainability**: Locators are defined once and referenced multiple times
4. **Readability**: Clear method names and comprehensive comments
5. **Reliability**: Proper waits instead of hard-coded delays
6. **Scalability**: Easy to extend with more page objects and tests

## Troubleshooting

If you encounter issues:

1. **Playwright installation issues**: Delete `node_modules` and `package-lock.json`, then run `npm install` again
2. **Tests not finding elements**: Verify the URL and locators in StudentPage.js
3. **Network timeouts**: Increase timeout in playwright.config.js

## Future Enhancements

- Add test data utilities
- Implement retry mechanisms for flaky tests
- Create multiple page objects for different pages
- Add API testing alongside UI testing
- Implement custom report generation

## License

ISC

## Author

Created as part of Playwright JavaScript automation framework training

