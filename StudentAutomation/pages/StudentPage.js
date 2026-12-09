/**
 * StudentPage.js
 * Page Object Model for Student Dashboard Page
 *
 * This class encapsulates all interactions with the student dashboard page
 * following best practices for Page Object Model pattern.
 */

class StudentPage {
  /**
   * Constructor to initialize the page with Playwright page instance
   * @param {Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;

    // Locators - Using XPath selectors as specified in requirements
    this.nameTextbox = page.locator('//input[1]');
    this.percentageTextbox = page.locator('//input[2]');
    this.addButton = page.locator('//body/button');
    // Use dynamic locators to always target the last row added to the table
    this.tableNameCell = () => this.page.locator('//table/tbody/tr[last()]/td[1]');
    this.tablePercentageCell = () => this.page.locator('//table/tbody/tr[last()]/td[2]');
    this.tableStatusCell = () => this.page.locator('//table/tbody/tr[last()]/td[3]');
  }

  /**
   * Navigate to the student dashboard page
   * @returns {Promise<void>}
   */
  async navigateToPage() {
    console.log('Navigating to dashboard page...');
    await this.page.goto('/dashboard.html');
    // Wait for the page to be fully loaded - wait for the name input field to be visible
    console.log('Waiting for page elements to be visible...');
    await this.nameTextbox.waitFor({ state: 'visible', timeout: 10000 });
    console.log('✓ Page loaded successfully');
    // Clear the inputs to start fresh
    await this.clearInputs();
  }

  /**
   * Clear the input fields to reset the form
   * @returns {Promise<void>}
   */
  async clearInputs() {
    console.log('Clearing form inputs...');
    await this.nameTextbox.clear();
    await this.percentageTextbox.clear();
    console.log('✓ Form inputs cleared');
  }

  /**
   * Enter student name in the name textbox
   * @param {string} name - Student name to enter
   * @returns {Promise<void>}
   */
  async enterStudentName(name) {
    await this.nameTextbox.fill(name);
  }

  /**
   * Enter percentage in the percentage textbox
   * @param {string} percentage - Percentage value to enter
   * @returns {Promise<void>}
   */
  async enterPercentage(percentage) {
    await this.percentageTextbox.fill(percentage);
  }

  /**
   * Click the Add button to add a student record
   * @returns {Promise<void>}
   */
  async clickAdd() {
    console.log('Clicking Add button...');
    await this.addButton.click();
    // Wait for the table name cell to appear in the table after clicking add button
    console.log('Waiting for table row to appear...');
    await this.tableNameCell().waitFor({ state: 'visible', timeout: 5000 });
    console.log('Table row appeared successfully');
  }

  /**
   * Get the entered student name from the table
   * @returns {Promise<string>} - The student name from table
   */
  async getEnteredName() {
    const locator = this.tableNameCell();
    await locator.waitFor({ state: 'visible' });
    return await locator.textContent();
  }

  /**
   * Get the entered percentage from the table
   * @returns {Promise<string>} - The percentage value from table
   */
  async getEnteredPercentage() {
    const locator = this.tablePercentageCell();
    await locator.waitFor({ state: 'visible' });
    return await locator.textContent();
  }

  /**
   * Get the status (PASS or FAIL) from the table
   * Status is determined by percentage: >= 80 = PASS, < 80 = FAIL
   * @returns {Promise<string>} - The status value from table (PASS or FAIL)
   */
  async getStatus() {
    console.log('Retrieving status from table...');
    const locator = this.tableStatusCell();
    await locator.waitFor({ state: 'visible', timeout: 5000 });
    const status = await locator.textContent();
    console.log(`Status retrieved: "${status}"`);
    return status;
  }

  /**
   * Find and delete the record with FAIL status
   * Dynamically searches through table rows to find the one with FAIL and clicks its delete button
   * @returns {Promise<void>}
   */
  async deleteFailRecord() {
    console.log('Finding and deleting FAIL record...');

    // Get all rows in the table body
    const rows = this.page.locator('//table/tbody/tr');
    const rowCount = await rows.count();
    console.log(`Total rows in table: ${rowCount}`);

    // Iterate through each row to find the one with FAIL status
    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const statusCell = row.locator('.//td[3]'); // 3rd column is status
      const statusText = await statusCell.textContent();

      console.log(`Row ${i + 1} status: "${statusText}"`);

      if (statusText && statusText.includes('FAIL')) {
        console.log(`Found FAIL record in row ${i + 1}, deleting...`);
        // Click delete button in column 4 of this row
        const deleteButton = row.locator('.//td[4]/button');
        await deleteButton.click();
        console.log(`✓ FAIL record deleted successfully`);
        return;
      }
    }

    console.log('WARNING: No FAIL record found in table');
  }

  /**
   * Get all visible records from the table
   * @returns {Promise<Array>} - Array of records with name, percentage, and status
   */
  async getAllRecords() {
    console.log('Retrieving all records from table...');

    const rows = this.page.locator('//table/tbody/tr');
    const rowCount = await rows.count();
    const records = [];

    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const nameCell = row.locator('.//td[1]');
      const percentageCell = row.locator('.//td[2]');
      const statusCell = row.locator('.//td[3]');

      const name = await nameCell.textContent();
      const percentage = await percentageCell.textContent();
      const status = await statusCell.textContent();

      records.push({
        name: name?.trim(),
        percentage: percentage?.trim(),
        status: status?.trim(),
        rowIndex: i + 1
      });
    }

    console.log(`Retrieved ${records.length} records`);
    records.forEach(record => {
      console.log(`  Row ${record.rowIndex}: ${record.name} - ${record.percentage}% - ${record.status}`);
    });

    return records;
  }
}

module.exports = StudentPage;

