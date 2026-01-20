# Ingestro Auto - Playwright Test Suite

Automated E2E tests for Nuvo Importer covering configuration options, import flows, and UI interactions.

## Quick Start

```bash
npm install
npm run install:browsers
npm run test:report  # Run tests + auto-generate HTML report
```

## Project Structure

- `tests/` - Test specifications
- `pages/` - Page Object Models
- `flows/` - Reusable test flows
- `utils/` - Constants and helpers
- `fixtures/` - Test data files

## Prerequisites

- Node.js 16+
- npm or yarn

## Running Tests

### Basic Commands
```bash
npm test              # Run all tests
npm run test:headed   # Run with browser visible
npm run test:debug    # Debug mode
npm run test:ui       # Playwright UI mode
npm run report        # View latest HTML report
```

### Test Reports
- **Auto-generated**: HTML reports saved to `test-results/html-report/`
- **View report**: `npm run report` or open `test-results/html-report/index.html`
- **Contents**: Test results, screenshots, videos, traces, and performance data

### Test Flows Covered
- Configuration modal settings (Modal, Developer Mode, Multiple Upload, etc.)
- Complete import process (Upload → Sheet Selection → Column Mapping → Review → Submit)
- UI interactions and validations
- File handling (single/multiple uploads)
- Custom features (Manual input, Custom columns, Contextual engine)

## Configuration

- **Base URL**: `https://demo-staging.ingestro.com/`
- **Browser**: Chromium with slow motion (500ms) for stability
- **Authentication**: Basic auth for staging environment
- **Artifacts**: Screenshots, videos, and traces enabled

## CI/CD

```yaml
- name: Run Tests
  run: npm run test:ci
- name: Upload Results
  uses: actions/upload-artifact@v3
  with:
    name: test-results
    path: test-results/
```

## Development

- Add new tests in `tests/` directory
- Use Page Objects in `pages/` for UI interactions
- Create reusable flows in `flows/`
- Test data in `fixtures/`

## Troubleshooting

- **Spinner issues**: Tests wait up to 60s for Shadow DOM loading
- **File uploads**: Ensure fixture files exist
- **Auth failures**: Check staging environment access
- **Timeouts**: Increase values in `playwright.config.ts`

## License

Proprietary to Ingestro. All rights reserved.