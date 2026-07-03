# Playwright Assignment

## Overview

This project demonstrates basic web automation using Playwright.

Website under test:
https://practice.expandtesting.com/

## Test Scenarios

### 1. Login with Valid Credentials
- Navigate to login page
- Enter username and password
- Click Login
- Verify successful login

### 2. Dropdown Selection
- Navigate to dropdown page
- Select an option
- Verify the selected option

### 3. Checkbox Interaction
- Navigate to checkboxes page
- Check a checkbox
- Verify it is checked

### 4. Hover Action
- Navigate to hovers page
- Hover over a profile image
- Verify the user caption is displayed

## Locator Strategies Used

- By Role
- By Label
- By Text
- CSS Selector

## User Actions Demonstrated

- Click
- Fill
- Hover
- Select Dropdown

## Installation

```bash
npm install
```

## Run Tests

```bash
npm test
```

Run in headed mode

```bash
npm run test:headed
```

## Technologies Used

- Playwright
- JavaScript
- Node.js