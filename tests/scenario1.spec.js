const { test, expect } = require("@playwright/test");

const HomePage = require("../pages/HomePage");
const CareersLandingPage = require("../pages/CareersLandingPage");
const JobSearchHomePage = require("../pages/JobSearchHomePage");
const JobResultsPage = require("../pages/JobResultsPage");
const JobDetailsPage = require("../pages/JobDetailsPage");
const SavedJobsComponent = require("../pages/components/SavedJobsComponent");

test("Scenario 1: Search for a job", async ({ page }) => {
  const homePage = new HomePage(page);
  const careersPage = new CareersLandingPage(page);
  const searchPage = new JobSearchHomePage(page);
  const resultsPage = new JobResultsPage(page);
  const detailsPage = new JobDetailsPage(page);
  const savedJobs = new SavedJobsComponent(page);

  // Home page
  await homePage.openHomePage();

  await homePage.acceptCookies();

  await homePage.clickJobsTab();

  // Careers page
  await careersPage.clickExploreJobs();

  let searchTerm = "Manager";

  // Search Manager
  await searchPage.fillSearchInput(searchTerm);

  await searchPage.clickSearchJobs(searchTerm);

  // popup may appear on results page
  await resultsPage.acceptCookiesIfVisible();

  // fallback if no Manager jobs
  if (await resultsPage.hasNoResults()) {
    await page.goBack();

    searchTerm = "Designer";

    await searchPage.fillSearchInput(searchTerm);

    await searchPage.acceptCookiesIfVisible();

    await searchPage.clickSearchJobs();

    await resultsPage.acceptCookiesIfVisible();
  }

  // Open first job
  await resultsPage.openFirstJob();

  // popup may appear on details page
  await detailsPage.acceptCookiesIfVisible();

  // Validate title
  const jobTitle = await detailsPage.getJobTitle();

  expect(jobTitle.toLowerCase())
    .toContain(searchTerm.toLowerCase());

  // Save job
  await detailsPage.clickSave();

  // Validate counter
  const savedJobsText = await savedJobs.getSavedJobsText();

  expect(savedJobsText).toContain("(1)");

  // Open saved jobs
  await savedJobs.openSavedJobs();

  // Validate saved title
  const savedTitle = await savedJobs.getSavedJobTitle();

  expect(savedTitle).toContain(jobTitle);
});