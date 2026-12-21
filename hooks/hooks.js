const { Before, After, Status } = require('@cucumber/cucumber');

Before(async function () {
  await this.launchBrowser();
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const safeName = scenario.pickle.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    const path = `screenshots/${safeName}-${Date.now()}.png`;
    const screenshot = await this.page.screenshot({ path, fullPage: true });
    this.attach(screenshot, 'image/png');
  }
  await this.closeBrowser();
});
