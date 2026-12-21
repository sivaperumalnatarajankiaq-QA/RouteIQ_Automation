class LoginPage {
  constructor(page) {
    this.page = page;
    this.orgCode = page.getByLabel(/organization code/i);
    this.email = page.getByLabel(/work email|email/i);
    this.password = page.getByLabel(/password/i);
    this.signInButton = page.getByRole('button', { name: /sign in/i });
  }
  async open() {
    if (!process.env.BASE_URL || process.env.BASE_URL.includes('replace-with')) {
      throw new Error('Set BASE_URL in .env to the RouteIQ QA URL.');
    }
    await this.page.goto(process.env.BASE_URL);
  }
  async signIn(org, email, password) {
    await this.orgCode.fill(org);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.signInButton.click();
  }
}
module.exports = { LoginPage };
