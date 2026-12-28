# Sauce Demo login tests

Playwright + TypeScript. Tested on Windows 10 with Node.js 26.15.1.

## How to run

```
npm install
npx playwright install chromium
npx playwright test --project=chromium --workers=1 --reporter=list
```

## Test cases

1. standard_user logs in.
2. locked_out_user is refused and the error message is checked.
3. A wrong password is refused and the error message is checked.

Test timeout is 2 minutes, because the browser can start slowly on some computers.

## AI use

Claude helped write the test code and this README. I set up the project and ran the tests.