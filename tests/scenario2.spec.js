const { test, expect } = require("@playwright/test");

const HomePage = require("../pages/HomePage");
const CareersLandingPage = require("../pages/CareersLandingPage");
const JobSubscriptionPage = require("../pages/JobSubscriptionPage");

const { generateRandomEmail } = require("../utils/mailHelper");

test("Scenario 2: Subscribe for a job", async ({ page }) => {
  const homePage = new HomePage(page);
  const careersPage = new CareersLandingPage(page);
  const subscriptionPage = new JobSubscriptionPage(page);

  const email = generateRandomEmail();

  console.log("Opening IKEA home page");

  await homePage.openHomePage();

  await homePage.acceptCookies();

  console.log("Opening Jobs page");

  await homePage.clickJobsTab();

  console.log("Opening job subscriptions page");

  await careersPage.clickExploreJobs();

  await subscriptionPage.acceptCookiesIfVisible();

  console.log("Submitting job subscription");

  await subscriptionPage.subscribeForJob(
    email,
    "Administration & Support Services",
    "Lithuania",
  );

  console.log("Validating subscription success message");

  const successText = await subscriptionPage.getSuccessMessage();

  expect(successText).toContain("submitted successfully");

  console.log("Scenario 2 completed successfully");
});