const { When, Then } = require('@cucumber/cucumber');
const { isValidAadhaar, isValidLicence } = require('../support/validators');

When('I check Aadhaar value {string}', function (value) {
  this.validationResult = isValidAadhaar(value);
});
Then('the Aadhaar format result should be valid', function () {
  if (!this.validationResult) throw new Error('Expected a valid 12-digit numeric Aadhaar format.');
});
Then('the Aadhaar format result should be invalid', function () {
  if (this.validationResult) throw new Error('Expected Aadhaar format validation to fail.');
});
When('I check driving licence value {string}', function (value) {
  this.validationResult = isValidLicence(value);
});
Then('the driving licence format result should be valid', function () {
  if (!this.validationResult) throw new Error('Expected SS-RR-YYYY-NNNNNNN licence format.');
});
Then('the driving licence format result should be invalid', function () {
  if (this.validationResult) throw new Error('Expected licence format validation to fail.');
});
