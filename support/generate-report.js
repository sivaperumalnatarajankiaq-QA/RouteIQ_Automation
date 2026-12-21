const reporter = require('multiple-cucumber-html-reporter');
const fs = require('fs');
if (!fs.existsSync('reports/cucumber-report.json')) {
  console.error('No Cucumber JSON report found. Run npm test first.');
  process.exit(1);
}
reporter.generate({
  jsonDir: 'reports',
  reportPath: 'reports/html',
  pageTitle: 'RouteIQ Driver Automation',
  reportName: 'Driver Management Test Execution',
  displayDuration: true,
  metadata: { browser: { name: 'chromium' }, platform: { name: process.platform } }
});
