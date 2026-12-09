/**
 * student.spec.js
 * Test file for Student Dashboard Page
 *
 * These tests validate the student dashboard functionality using Page Object Model
 * with Playwright expect assertions.
 */

const { test, expect } = require('@playwright/test');
const StudentPage = require('../pages/StudentPage');

// All tests will be executed in a single browser session (one context/page)
// Tests remain separate entries in the report but run within the same window.
test.describe('Student Dashboard Tests', () => {
  // Increase timeout for the entire describe to avoid hook timeouts on slower environments
  test.setTimeout(60000);
  let studentPage;
  let context;
  let page;

  /**
   * beforeAll - create a single browser context and page, navigate once
   */
  test.beforeAll(async ({ browser }) => {
    try {
      context = await browser.newContext();
      page = await context.newPage();
      studentPage = new StudentPage(page);
      await studentPage.navigateToPage();
    } catch (err) {
      console.error('Error in beforeAll:', err);
      throw err;
    }
  });

  /**
   * beforeEach - reset the form inputs so each test starts from a clean state
   */
  test.beforeEach(async () => {
    await studentPage.clearInputs();
  });

  /**
   * afterAll - close the context to clean up the session
   */
  test.afterAll(async () => {
    await context.close();
  });

  /**
   * Test 1: Verify Page Elements Visibility
   * Order: 1
   */
  test('should verify that all input fields and buttons are visible', async () => {
    console.log('\n========== Test 1: Verify Page Elements Visibility ==========');
    await expect(studentPage.nameTextbox).toBeVisible();
    await expect(studentPage.percentageTextbox).toBeVisible();
    await expect(studentPage.addButton).toBeVisible();
    console.log('✓ All elements are visible');
  });

  /**
   * Test 2: Add Student Record - PASS Status
   * Order: 2
   */
  test('should add a student record with PASS status (percentage >= 80)', async () => {
    // Test data
    const studentName = 'John';
    const studentPercentage = '85';
    const expectedStatus = 'PASS';

    console.log('\n========== Test 2: Add Student with PASS Status ==========');
    console.log(`Test Data: Name="${studentName}", Percentage="${studentPercentage}", Expected Status="${expectedStatus}"`);

    // Step 1: Enter student name
    console.log(`Step 1: Entering student name "${studentName}"...`);
    await studentPage.enterStudentName(studentName);
    console.log(`✓ Student name entered`);

    // Step 2: Enter percentage
    console.log(`Step 2: Entering percentage "${studentPercentage}"...`);
    await studentPage.enterPercentage(studentPercentage);
    console.log(`✓ Percentage entered`);

    // Step 3: Click Add button
    console.log(`Step 3: Clicking Add button...`);
    await studentPage.clickAdd();
    console.log(`✓ Add button clicked`);

    // Step 4: Verify table contains the entered name
    console.log(`Step 4: Verifying table contains name "${studentName}"...`);
    const enteredName = await studentPage.getEnteredName();
    console.log(`Table value retrieved: "${enteredName}"`);
    expect(enteredName).toContain(studentName);
    console.log(`✓ Name verification passed`);

    // Step 5: Verify table contains the entered percentage
    console.log(`Step 5: Verifying table contains percentage "${studentPercentage}"...`);
    const enteredPercentage = await studentPage.getEnteredPercentage();
    console.log(`Table value retrieved: "${enteredPercentage}"`);
    expect(enteredPercentage).toContain(studentPercentage);
    console.log(`✓ Percentage verification passed`);

    // Step 6: Verify status shows PASS
    console.log(`Step 6: Verifying status shows "${expectedStatus}"...`);
    const status = await studentPage.getStatus();
    expect(status).toContain(expectedStatus);
    console.log(`✓ Status verification passed - Status is "${status}"`);

    console.log(`========== Test 2 PASSED ==========`);
  });

  /**
   * Test 3: Add Student Record - FAIL Status
   * Order: 3
   */
  test('should add a student record with FAIL status (percentage < 80)', async () => {
    // Test data
    const studentName = 'Alice';
    const studentPercentage = '75';
    const expectedStatus = 'FAIL';

    console.log('\n========== Test 3: Add Student with FAIL Status ==========');
    console.log(`Test Data: Name="${studentName}", Percentage="${studentPercentage}", Expected Status="${expectedStatus}"`);

    // Step 1: Enter student name
    console.log(`Step 1: Entering student name "${studentName}"...`);
    await studentPage.enterStudentName(studentName);
    console.log(`✓ Student name entered`);

    // Step 2: Enter percentage
    console.log(`Step 2: Entering percentage "${studentPercentage}"...`);
    await studentPage.enterPercentage(studentPercentage);
    console.log(`✓ Percentage entered`);

    // Step 3: Click Add button
    console.log(`Step 3: Clicking Add button...`);
    await studentPage.clickAdd();
    console.log(`✓ Add button clicked`);

    // Step 4: Verify table contains the entered name
    console.log(`Step 4: Verifying table contains name "${studentName}"...`);
    const enteredName = await studentPage.getEnteredName();
    console.log(`Table value retrieved: "${enteredName}"`);
    expect(enteredName).toContain(studentName);
    console.log(`✓ Name verification passed`);

    // Step 5: Verify table contains the entered percentage
    console.log(`Step 5: Verifying table contains percentage "${studentPercentage}"...`);
    const enteredPercentage = await studentPage.getEnteredPercentage();
    console.log(`Table value retrieved: "${enteredPercentage}"`);
    expect(enteredPercentage).toContain(studentPercentage);
    console.log(`✓ Percentage verification passed`);

    // Step 6: Verify status shows FAIL
    console.log(`Step 6: Verifying status shows "${expectedStatus}"...`);
    const status = await studentPage.getStatus();
    expect(status).toContain(expectedStatus);
    console.log(`✓ Status verification passed - Status is "${status}"`);

    console.log(`========== Test 3 PASSED ==========`);
  });

  /**
   * Test 4: Add 3 Records and Delete FAIL Record
   * Order: 4
   */
  test('should add 3 records and delete the FAIL record', async () => {
    console.log('\n========== Test 4: Add 3 Records and Delete FAIL ==========');

    // Test data for 3 records
    const records = [
      { name: 'Abc', percentage: '90', expectedStatus: 'PASS' },
      { name: 'Def', percentage: '70', expectedStatus: 'FAIL' },
      { name: 'Ghi', percentage: '88', expectedStatus: 'PASS' }
    ];

    // Step 1: Add all 3 records
    console.log('\nStep 1: Adding 3 records...');
    for (const record of records) {
      console.log(`  Adding: ${record.name} - ${record.percentage}%`);
      await studentPage.enterStudentName(record.name);
      await studentPage.enterPercentage(record.percentage);
      await studentPage.clickAdd();
    }
    console.log('✓ All 3 records added');

    // Step 2: Verify all records and their statuses
    console.log('\nStep 2: Verifying all records and statuses...');
    const allRecords = await studentPage.getAllRecords();

    // Verify we have 3 records
    expect(allRecords.length).toBe(3);
    console.log(`✓ Verified 3 records in table`);

    // Verify each record's data and status
    for (let i = 0; i < records.length; i++) {
      const expectedRecord = records[i];
      const actualRecord = allRecords[i];

      console.log(`\n  Verifying Record ${i + 1}:`);
      console.log(`    Name: Expected="${expectedRecord.name}", Actual="${actualRecord.name}"`);
      expect(actualRecord.name).toContain(expectedRecord.name);

      console.log(`    Percentage: Expected="${expectedRecord.percentage}", Actual="${actualRecord.percentage}"`);
      expect(actualRecord.percentage).toContain(expectedRecord.percentage);

      console.log(`    Status: Expected="${expectedRecord.expectedStatus}", Actual="${actualRecord.status}"`);
      expect(actualRecord.status).toContain(expectedRecord.expectedStatus);
      console.log(`    ✓ Record ${i + 1} verified`);
    }
    console.log(`✓ All records verified with correct statuses`);

    // Step 3: Delete the FAIL record
    console.log('\nStep 3: Deleting FAIL record...');
    await studentPage.deleteFailRecord();
    console.log('✓ FAIL record deleted');

    // Step 4: Verify FAIL record is deleted
    console.log('\nStep 4: Verifying FAIL record is deleted...');
    const remainingRecords = await studentPage.getAllRecords();

    // Should have 2 records left
    expect(remainingRecords.length).toBe(2);
    console.log(`✓ Verified 2 records remain (FAIL record deleted)`);

    // Verify no FAIL records exist
    const hasFail = remainingRecords.some(record => record.status && record.status.includes('FAIL'));
    expect(hasFail).toBe(false);
    console.log(`✓ Verified no FAIL records remain in table`);

    // Verify remaining records are Abc and Ghi (both PASS)
    expect(remainingRecords[0].name).toContain('Abc');
    expect(remainingRecords[0].status).toContain('PASS');
    console.log(`  ✓ Record 1: Abc with PASS status remains`);

    expect(remainingRecords[1].name).toContain('Ghi');
    expect(remainingRecords[1].status).toContain('PASS');
    console.log(`  ✓ Record 2: Ghi with PASS status remains`);

    console.log(`========== Test 4 PASSED ==========`);
  });
});
