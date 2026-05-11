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

  await homePage.openHomePage();

  await homePage.acceptCookies();

  await homePage.clickJobsTab();

  await careersPage.clickExploreJobs();

  await subscriptionPage.acceptCookiesIfVisible();

  await subscriptionPage.subscribeForJob(
    email,
    "Administration & Support Services",
    "Lithuania",
  );

  const successText = await subscriptionPage.getSuccessMessage();

  expect(successText).toContain("submitted successfully");
});