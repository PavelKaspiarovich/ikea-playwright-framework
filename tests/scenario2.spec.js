const { test, expect } = require('@playwright/test');

const HomePage = require('../pages/HomePage');
const CareersLandingPage = require('../pages/CareersLandingPage');
const JobSearchHomePage = require('../pages/JobSearchHomePage');
const { generateRandomEmail } = require('../utils/mailHelper');

test('Scenario 2: Subscribe for a job', async ({ page }) => {

    const homePage = new HomePage(page);
    const careersPage = new CareersLandingPage(page);
    const searchPage = new JobSearchHomePage(page);

    const email = generateRandomEmail();

    await homePage.openHomePage();
    await homePage.acceptCookies();
    await homePage.clickJobsTab();

    await careersPage.clickExploreJobs();

    await searchPage.acceptCookiesIfVisible();

    await searchPage.subscribeForJob(
        email,
        'Administration & Support Services',
        'Lithuania'
    );

    const successText = await searchPage.getSuccessMessage();

    expect(successText).toContain('submitted successfully');
});