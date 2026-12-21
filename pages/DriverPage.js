class DriverPage {
  constructor(page) {
    this.page = page;
    this.driverMenu = page.getByRole('link', { name: /driver management/i });
    this.addDriverButton = page.getByRole('button', { name: /add driver/i });
    this.aadhaar = page.getByLabel(/aadhaar/i);
    this.licence = page.getByLabel(/driving licence number|licence number/i);
    this.search = page.getByPlaceholder(/search driver/i);
  }
  async openDriverManagement() { await this.driverMenu.click(); }
  async openAddDriver() { await this.addDriverButton.click(); }
  async fillIdentity({ aadhaar, licence }) {
    if (aadhaar !== undefined) await this.aadhaar.fill(aadhaar);
    if (licence !== undefined) await this.licence.fill(licence);
  }
  async save() {
    await this.page.getByRole('button', { name: /add driver|save/i }).last().click();
  }
  async searchDriver(value) { await this.search.fill(value); }
}
module.exports = { DriverPage };
