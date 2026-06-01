# Requirements Traceability Matrix (RTM)

| Requirement | Acceptance Criteria | Test Case | Automated Test |
| --- | --- | --- | --- |
| Cart review displays item details and total | AC1 | TC-001, TC-003 | `tests/saucedemo-checkout/checkout-flow.spec.ts` |
| Mandatory checkout fields validation | AC2 | TC-002 | `tests/saucedemo-checkout/checkout-flow.spec.ts` |
| Order overview summary and pricing | AC3 | TC-005 | `tests/saucedemo-checkout/checkout-flow.spec.ts` |
| Order completion and confirmation | AC4 | TC-001 | `tests/saucedemo-checkout/checkout-flow.spec.ts` |
| Error handling for invalid fields | AC5 | TC-002 | `tests/saucedemo-checkout/checkout-flow.spec.ts` |
| Checkout cancel navigation | AC2 | TC-004 | `tests/saucedemo-checkout/checkout-flow.spec.ts` |
| Browser navigation back/forward | AC3 | N/A | `tests/SCRUM101_Checkout.spec.ts` |
| Responsive viewports | N/A | N/A | `tests/SCRUM101_Checkout.spec.ts` |

## Notes
- The automation suite covers all defined acceptance criteria for the checkout workflow.
- Additional responsive and navigation coverage is included in the extended spec.
