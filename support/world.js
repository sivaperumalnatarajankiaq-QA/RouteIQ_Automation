const { setWorldConstructor, World } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

class RouteIQWorld extends World {
  async launchBrowser() {
    this.browser = await chromium.launch({ headless: process.env.HEADLESS !== 'false' });
    this.context = await this.browser.newContext({ viewport: { width: 1440, height: 900 } });
    this.page = await this.context.newPage();
    this.page.setDefaultTimeout(Number(process.env.DEFAULT_TIMEOUT || 15000));
  }
  async closeBrowser() {
    await this.context?.close();
    await this.browser?.close();
  }
}
setWorldConstructor(RouteIQWorld);
