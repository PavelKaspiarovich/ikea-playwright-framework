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
  console.log("Opening IKEA home page");

  await homePage.openHomePage();

  await homePage.acceptCookies();

  console.log("Opening Jobs page");

  await homePage.clickJobsTab();

  // Careers page
  console.log("Opening job search page");

  await careersPage.clickExploreJobs();

  let searchTerm = "Manager";

  // Search Manager
  console.log(`Searching jobs by keyword: ${searchTerm}`);

  await searchPage.fillSearchInput(searchTerm);

  await searchPage.clickSearchJobs(searchTerm);

  // popup may appear on results page
  await resultsPage.acceptCookiesIfVisible();

  // fallback if no Manager jobs
  if (await resultsPage.hasNoResults()) {
    console.log("No Manager jobs found. Switching to Designer");

    await page.goBack();

    searchTerm = "Designer";

    await searchPage.fillSearchInput(searchTerm);

    await searchPage.acceptCookiesIfVisible();

    await searchPage.clickSearchJobs();

    await resultsPage.acceptCookiesIfVisible();
  }

  // Open first job
  console.log("Opening first job from search results");

  await resultsPage.openFirstJob();

  // popup may appear on details page
  await detailsPage.acceptCookiesIfVisible();

  // Validate title
  console.log("Validating job title");

  const jobTitle = await detailsPage.getJobTitle();

  expect(jobTitle.toLowerCase())
    .toContain(searchTerm.toLowerCase());

  // Save job
  console.log("Saving selected job");

  await detailsPage.clickSave();

  // Validate counter
  console.log("Validating saved jobs counter");

  const savedJobsText = await savedJobs.getSavedJobsText();

  expect(savedJobsText).toContain("(1)");

  // Open saved jobs
  console.log("Opening saved jobs dropdown");

  await savedJobs.openSavedJobs();

  // Validate saved title
  console.log("Validating saved job title");

  const savedTitle = await savedJobs.getSavedJobTitle();

  expect(savedTitle).toContain(jobTitle);

  console.log("Scenario 1 completed successfully");
});