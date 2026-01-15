# Project setup and test run instructions

## Prerequisites

- Node.js (>= 14) and npm installed

## Install dependencies

```bash
npm install
```

## Environment

- create a file `cypress.env.json` in `root` from `cypress.env.json.example`
- Add your OpenWeather API key to `cypress.env.json` as `APIkey`.

## Run tests (interactive)

```bash
npx cypress open
```

## Run tests (headless)

```bash
npx cypress run --spec "cypress/e2e/APITest.cy.js"
```
## Run tests (headed)

```bash
npx cypress run --spec "cypress/e2e/OpenWeatherHomeUI.cy.js"  --headed
```

