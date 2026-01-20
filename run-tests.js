#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Ingestro Auto Test Suite...\n');

// Run the tests
try {
  console.log('📋 Running tests...');
  execSync('npx playwright test', { stdio: 'inherit' });
  console.log('✅ Tests completed successfully!\n');
} catch (error) {
  console.log('❌ Tests failed, but continuing to generate report...\n');
}

// Check if report was generated
const reportDir = path.join(__dirname, 'test-results', 'html-report');
const indexFile = path.join(reportDir, 'index.html');

if (fs.existsSync(indexFile)) {
  console.log('📊 HTML Report generated successfully!');
  console.log(`📁 Report location: ${reportDir}`);
  console.log(`🌐 To view report: npx playwright show-report`);
  console.log(`   Or open: ${indexFile}\n`);

  // Get report stats
  try {
    const dataFile = path.join(reportDir, 'data.json');
    if (fs.existsSync(dataFile)) {
      const reportData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
      const stats = reportData.stats || {};

      console.log('📈 Test Results Summary:');
      console.log(`   • Total Tests: ${stats.total || 0}`);
      console.log(`   • Passed: ${stats.expected || 0}`);
      console.log(`   • Failed: ${stats.unexpected || 0}`);
      console.log(`   • Skipped: ${stats.skipped || 0}`);
      console.log(`   • Flaky: ${stats.flaky || 0}`);
    }
  } catch (e) {
    // Ignore stats parsing errors
  }

} else {
  console.log('⚠️  No HTML report found. Check test execution.\n');
}

console.log('🎯 Test execution complete!');
console.log('💡 Tip: Use "npm run report" to view the latest report anytime.\n');