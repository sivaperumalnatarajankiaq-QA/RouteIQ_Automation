@driver @validation
Feature: Driver personal information format rules
  These scenarios verify the format helper rules. They do not submit data to RouteIQ.
  UI validation must be connected to the live form after confirming selectors.

  @positive @DRV-POS-023
  Scenario: Accept a 12 digit numeric Aadhaar number
    When I check Aadhaar value "123456789012"
    Then the Aadhaar format result should be valid

  @negative @DRV-NEG-021
  Scenario: Reject an Aadhaar number shorter than 12 digits
    When I check Aadhaar value "12345678901"
    Then the Aadhaar format result should be invalid

  @negative @DRV-NEG-022
  Scenario: Reject an Aadhaar number longer than 12 digits
    When I check Aadhaar value "1234567890123"
    Then the Aadhaar format result should be invalid

  @positive @DRV-POS-024
  Scenario: Accept a driving licence in the specified format
    When I check driving licence value "TN-38-2020-0012345"
    Then the driving licence format result should be valid

  @negative @DRV-NEG-028
  Scenario: Reject a driving licence with missing separators
    When I check driving licence value "TN3820200012345"
    Then the driving licence format result should be invalid
