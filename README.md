# ParaBank Automation Framework

Automation framework for testing the ParaBank registration and login flow using Playwright, TypeScript, Cucumber BDD, and Page Object Model (POM).

## Covered Scenarios

- User Registration
- User Login
- Account Overview Validation
- Account Balance Capture


## Tech Stack

- Playwright
- TypeScript
- Cucumber (BDD)
- Page Object Model (POM)


## Project Structure

features/
├── signup-login.feature
└── step-definitions/
    └── signup-login.steps.ts

pages/
├── registerPage.ts
├── loginPage.ts
└── accountPage.ts

screenshots/
reports/

## Installation

npm install

## Execute Test

npm test

## Reports

HTML report will be generated under:

reports/report.html

## Screenshot 

Execution screenshot will be generated under:

screenshots/account-overview.png