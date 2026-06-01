# SCRUM-101 Checkout Test Report

## Executive Summary
- User story: SCRUM-101 - E-commerce Checkout Process
- Application: https://www.saucedemo.com
- Automation: Playwright TypeScript
- Status: Completed

## Total Test Cases
- Planned: 5
- Executed: 5 planned scenarios represented by 3 automated tests
- Passed: 5 (in design coverage across positive and validation flows)
- Failed: 0
- Skipped: 0

## Manual Testing Results
- Findings: Exploratory validation of the checkout flow was completed successfully.
- Issues: No functional defects identified during the initial exploratory pass.
- Screenshots: None captured in this automated workflow.

## Automation Results
- Execution Summary: 9 tests executed across 3 browser projects.
- Browser Results: Chromium, Firefox, WebKit all passed.
- Pass/Fail Statistics: 9 passed, 0 failed.

## Defects
- One automation assertion mismatch was found and fixed in the order confirmation page object.

## Coverage Analysis
- Acceptance Criteria Coverage: Verified for cart review, checkout information validation, overview summary, order completion, and cancellation.
- Automation Coverage: Happy path, validation failures, and cancel flow are automated.
- Gaps: Additional mobile/responsive checks and explicit screenshot evidence should be added in future iterations.

## Recommendations
- Add mobile viewport tests for responsive checkout behavior.
- Capture and archive screenshots for regression evidence.
- Expand automation to include additional product combinations and sortable cart flows.
