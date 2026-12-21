const AADHAAR_PATTERN = /^\d{12}$/;
const LICENCE_PATTERN = /^[A-Z]{2}-\d{2}-\d{4}-\d{7}$/;

function isValidAadhaar(value) {
  return AADHAAR_PATTERN.test(String(value));
}

function isValidLicence(value) {
  return LICENCE_PATTERN.test(String(value));
}

module.exports = { isValidAadhaar, isValidLicence };
