# Playwright tests
To run the tests you will need to configure the following in a `.env` file
```
TEST_USER="<username>"
TEST_PASSWORD="<password>>"
TEST_BASE_URL="<front-end-url>/artsentry"
```

## Run tests
```bash
npx playwright test
```

to run the test with gui mode use
```bash
npx playwright test --headed
```

for debugging tests use
```bash
npx playwright test --ui
```

# Project Structure
Tests are located under the `tests` directory. There are a few tests here to demonstrate how playwright handles our application. These tests
are just a sample and are not asserting on things that may be necessary. The tests are also flaky so they will fail sometimes.