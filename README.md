# Ingestro Auto - Playwright Test Suite for Nuvo Importer

This project contains automated end-to-end tests for the Nuvo Importer application using Playwright. The test suite covers various configuration options, import flows, and UI interactions to ensure the importer works correctly under different scenarios.

## Project Overview

The test suite is designed to validate the functionality of the Nuvo Importer, a data import tool that allows users to upload Excel/CSV files, map columns, and import data with various configuration options.

### Key Features Tested

- **Configuration Modal**: Testing various settings like Modal mode, Developer Mode, Multiple File Upload, etc.
- **Import Flows**: Complete import process from file upload to data submission
- **UI Components**: Buttons, modals, steppers, and form elements
- **File Handling**: Single and multiple file uploads, sheet selection, column mapping
- **Custom Features**: Manual input, custom columns, examples, contextual engine

## Project Structure

```
ingestro-auto/
├── tests/                    # Test files
│   ├── importer-full-flows.spec.ts    # Main comprehensive test suite
│   ├── configurationOptions.spec.ts   # Configuration-specific tests
│   ├── new-grok.spec.ts               # Additional test scenarios
│   └── complete.spec.ts               # Complete flow tests
├── pages/                    # Page Object Models
│   ├── ImporterMainPage.ts   # Main importer page interactions
│   ├── ConfigureModal.ts     # Configuration modal interactions
│   └── basePage.ts           # Base page class (commented out)
├── flows/                    # Flow classes for reusable test logic
│   ├── importer.flow.ts      # Import flow automation
│   └── configuration.flow.ts # Configuration flow automation
├── utils/                    # Utility functions and constants
│   ├── constants.ts          # Test constants and URLs
│   ├── helpers.ts            # Helper functions
│   └── selectors.ts          # CSS selectors
├── fixtures/                 # Test data files
│   ├── product_data.xlsx     # Sample product data
│   └── dummy_data.xlsx       # Additional test data
└── playwright.config.ts      # Playwright configuration
```

## Prerequisites

Before running the tests, ensure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn**
- **Git** (for cloning the repository)

### System Requirements

- **Operating System**: Windows 10/11, macOS, or Linux
- **Browser**: Chromium (included with Playwright)
- **Memory**: At least 4GB RAM recommended
- **Storage**: 500MB free space for dependencies and test artifacts

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ingestro-auto
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- `@playwright/test`: The Playwright testing framework
- `@types/node`: TypeScript definitions for Node.js

### 3. Install Playwright Browsers

```bash
npx playwright install
```

This installs the Chromium browser used for testing.

### 4. Verify Installation

```bash
npx playwright --version
```

You should see the Playwright version displayed.

## Configuration

### Playwright Configuration

The `playwright.config.ts` file contains the main configuration:

- **Base URL**: `https://demo-staging.ingestro.com/`
- **Authentication**: Basic auth credentials for staging environment
- **Browser**: Chromium with custom viewport (1440x900)
- **Timeouts**: Extended timeouts for Shadow DOM interactions
- **Debugging**: Screenshots, videos, and traces enabled
- **Slow Motion**: 500ms delay between actions for stability

### Test Constants

Key constants are defined in `utils/constants.ts`:

- `APP_URL`: Full URL with authentication
- `LICENSE_KEY`: Required for advanced features
- `TARGET_DATA_MODEL`: Default data model for testing

## Running Tests

### Basic Test Execution

Run all tests:
```bash
npx playwright test
```

Run specific test file:
```bash
npx playwright test tests/importer-full-flows.spec.ts
```

Run tests in headed mode (visible browser):
```bash
npx playwright test --headed
```

### Test Execution Options

- **Debug Mode**: `npx playwright test --debug`
- **Specific Browser**: `npx playwright test --project=chromium`
- **Parallel Execution**: Controlled by `workers` in config (default: sequential)
- **Retry Failed Tests**: `npx playwright test --retry 2`

### Generating Reports

After test execution, view the HTML report:
```bash
npx playwright show-report
```

Reports include:
- Test results and screenshots
- Video recordings of failures
- Trace files for debugging

## Test Flows Overview

### 1. Configuration Modal Tests

These tests validate the configuration modal functionality:

- **Modal Mode**: Enables/disables modal display
- **Embed Upload Area**: Shows/hides upload area
- **Template Controls**: Excel/CSV template download buttons
- **Manual Input**: Allows manual data entry
- **Developer Mode**: Enables advanced features
- **Multiple File Upload**: Supports multiple file selection
- **Custom Columns**: Allows adding custom columns
- **Header Detection**: Automatic header detection
- **Examples**: Shows example data rows

### 2. Import Flow Tests

The main import process consists of several steps:

#### Basic Import Flow
1. **Upload**: File selection and upload
2. **Sheet Selection**: Choose worksheet from Excel file
3. **Header Selection**: (Optional) Define header row
4. **Match Columns**: Map file columns to target schema
5. **Review Entries**: Preview and validate data
6. **Complete Import**: Final submission

#### Advanced Flows
- **Multiple File Upload**: Upload and process multiple files
- **Join Sheets**: Combine data from multiple sheets
- **Custom Columns**: Add new columns during review
- **Contextual Engine**: AI-powered column matching
- **Manual Entry**: Input data manually

### 3. UI Interaction Tests

- **Button Visibility**: Verify UI elements appear/disappear based on config
- **Modal Interactions**: Open/close configuration modal
- **Form Validation**: License key and input validation
- **File Preview**: Sheet preview and column mapping
- **Progress Indicators**: Stepper and loading states

## Test Data

### Fixture Files

- **product_data.xlsx**: Sample product catalog with multiple sheets
- **dummy_data.xlsx**: Additional test data for multi-file scenarios

### Test Accounts

The tests use staging environment credentials:
- **URL**: `https://demo-staging.ingestro.com/`
- **Username**: `nuvo-staging`
- **Password**: `q7!XiQz&dRt9h!hR`

## Debugging and Troubleshooting

### Common Issues

1. **Spinner Not Disappearing**
   - The app uses Shadow DOM, tests wait up to 60 seconds for spinners
   - If tests fail, check network connectivity

2. **File Upload Failures**
   - Ensure fixture files exist in `fixtures/` directory
   - Check file paths are resolved correctly

3. **Authentication Issues**
   - Verify staging environment is accessible
   - Check credentials in `playwright.config.ts`

4. **Timeout Errors**
   - Increase timeout values in config for slow networks
   - Use `--debug` flag to step through tests

### Debug Tools

- **Traces**: Automatically captured, view with `npx playwright show-trace`
- **Screenshots**: Taken on failures, stored in `test-results/`
- **Videos**: Recorded for first retry, useful for debugging
- **Slow Motion**: 500ms delays help identify timing issues

## Development Guidelines

### Adding New Tests

1. **Page Objects**: Extend existing page classes in `pages/`
2. **Test Structure**: Follow the pattern in existing spec files
3. **Constants**: Add new values to `utils/constants.ts`
4. **Flows**: Create reusable flows in `flows/` directory

### Best Practices

- Use descriptive test names
- Wait for elements explicitly
- Handle Shadow DOM carefully
- Include assertions for all critical paths
- Use fixtures for test data

## CI/CD Integration

The project is configured for CI execution:

- **Parallel**: Set to `false` to avoid auth conflicts
- **Retries**: 2 retries on CI, 0 locally
- **Artifacts**: Screenshots, videos, and traces on failure
- **Reporting**: HTML reports generated automatically

## Contributing

1. Follow the existing code structure
2. Add tests for new features
3. Update documentation for changes
4. Ensure all tests pass before committing

## License

This project is proprietary to Ingestro. All rights reserved.

## Support

For issues or questions:
- Check the troubleshooting section
- Review Playwright documentation
- Contact the development team

---

**Note**: This test suite is designed for the Nuvo Importer staging environment. Production deployments may require configuration adjustments.