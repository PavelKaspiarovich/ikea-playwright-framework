const { test, expect } = require('@playwright/test');

const HomePage = require('../pages/HomePage');
const CareersLandingPage = require('../pages/CareersLandingPage');
const JobSearchHomePage = require('../pages/JobSearchHomePage');
const JobResultsPage = require('../pages/JobResultsPage');
const JobDetailsPage = require('../pages/JobDetailsPage');

test('Scenario 1: Search for a job', async ({ page }) => {

    const homePage = new HomePage(page);
    const careersPage = new CareersLandingPage(page);
    const searchPage = new JobSearchHomePage(page);
    const resultsPage = new JobResultsPage(page);
    const detailsPage = new JobDetailsPage(page);

    // Home page
    await homePage.openHomePage();
    await homePage.acceptCookies();
    await homePage.clickJobsTab();

    // Careers page
    await careersPage.clickExploreJobs();

    // Search Manager
    await searchPage.searchJob('Manager');

    // popup may appear after typing
    await searchPage.acceptCookiesIfVisible();

    await searchPage.clickSearchJobs();

    // popup may appear on results page
    await resultsPage.acceptCookiesIfVisible();

    // fallback if no Manager jobs
    if (await resultsPage.hasNoResults()) {
        await page.goBack();

        await searchPage.searchJob('Designer');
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
    expect(jobTitle).toMatch(/Manager|Designer/i);

    // Save job
    await detailsPage.clickSave();

    // Validate counter
    const savedJobsText = await detailsPage.getSavedJobsText();
    expect(savedJobsText).toContain('(1)');

    // Open saved jobs
    await detailsPage.openSavedJobs();

    // Validate saved title
    const savedTitle = await detailsPage.getSavedJobTitle();
    expect(savedTitle).toContain(jobTitle);

});