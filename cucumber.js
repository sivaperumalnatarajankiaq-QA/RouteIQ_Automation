module.exports = {
  default: {
    requireModule: ['dotenv/config'],
    require: ['support/world.js', 'hooks/hooks.js', 'step-definitions/**/*.js'],
    paths: ['features/**/*.feature'],
    format: ['progress', 'json:reports/cucumber-report.json'],
    publishQuiet: true,
    parallel: 1,
    retry: 0
  }
};
