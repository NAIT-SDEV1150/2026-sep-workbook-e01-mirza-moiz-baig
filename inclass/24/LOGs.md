# Unit Testing Fundamentals

*At the end of this lesson, you should be able to*

1. Explain the role of automated testing in software development.
1. List the benefits of automated tests.
1. List common kinds of automated tests, including unit, integration, end-to-end, and manual exploratory testing.
1. Explain the basic tenets of test-driven development.
1. Set up a basic Vitest test environment for Node-based JavaScript modules.
1. Write unit tests for JavaScript modules using `describe`, `it` or `test`, `expect`, and the Arrange-Act-Assert pattern.
1. Execute and interpret test results for spec development, debugging, and regression checking.
1. Explain the concept and value of test coverage.
1. Explain what test coverage measures and why coverage numbers do not prove that code is correct.

### conclusion
Automated tests are code that checks other code. A unit test checks one small unit in isolation, usually a function or module. Integration tests check whether multiple pieces work together. End-to-end tests check a user-like workflow through a running application. Manual exploratory testing still matters because humans notice confusing behavior that a scripted test may not describe.

Vitest test names should describe behavior, not implementation. Prefer test names like “throws for an invalid discount rate” over “calls applyDiscount.” Students should learn that a useful failure message points to a specific expectation.

The TDD loop is:

Red: write a failing test that describes the behavior you want.
Green: write the simplest code that makes the test pass.
Refactor: improve the code while keeping the tests passing.
Coverage reports show which lines, branches, and functions executed during the test run. High coverage can still miss important cases if the expectations are weak, so coverage is a prompt for better questions rather than a final grade for quality.