import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROGRAMS_2025,
  computeImpactTotals,
  convertEurToCurrency,
  filterProgramsByCountry,
  formatCurrencyLocale,
  formatNumberLocale,
  validateDonationForm,
  validateFinancialSplit,
  validatePartnerForm,
  validateVolunteerForm,
} from './impactData';

test('2025 programme metrics sum exactly across CZ, IL, and All', () => {
  const cz = computeImpactTotals('cz', PROGRAMS_2025);
  const il = computeImpactTotals('il', PROGRAMS_2025);
  const all = computeImpactTotals('all', PROGRAMS_2025);

  assert.equal(cz.children, 3240);
  assert.equal(il.children, 3380);
  assert.equal(all.children, 6620);
  assert.equal(cz.children + il.children, all.children);

  assert.equal(cz.families, 1760);
  assert.equal(il.families, 1840);
  assert.equal(all.families, 3600);

  assert.equal(cz.volunteerHours, 18100);
  assert.equal(il.volunteerHours, 16800);
  assert.equal(all.volunteerHours, 34900);

  assert.equal(cz.hotMeals, 52400);
  assert.equal(il.hotMeals, 42600);
  assert.equal(all.hotMeals, 95000);

  assert.equal(cz.schoolKits, 2220);
  assert.equal(il.schoolKits, 1780);
  assert.equal(all.schoolKits, 4000);

  assert.equal(cz.counsellorSessions, 1380);
  assert.equal(il.counsellorSessions, 4720);
  assert.equal(all.counsellorSessions, 6100);
});

test('2025 financial breakdown sums strictly to 100% and €1,650,000', () => {
  const result = validateFinancialSplit();
  assert.equal(result.percentSum, 100);
  assert.equal(result.amountSum, 1650000);
  assert.equal(result.isValid, true);
});

test('country filter includes matching programmes', () => {
  assert.equal(filterProgramsByCountry('all').length, 5);
  assert.equal(filterProgramsByCountry('cz').length, 5);
  assert.equal(filterProgramsByCountry('il').length, 5);
});

test('currency conversion and locale formatting work for EN, CS, HE', () => {
  assert.equal(convertEurToCurrency(25, 'EUR'), 25);
  assert.equal(convertEurToCurrency(25, 'CZK'), 625);
  assert.equal(convertEurToCurrency(25, 'ILS'), 100);

  assert.match(formatNumberLocale(6620, 'en'), /6,620/);
  assert.match(formatCurrencyLocale(100, 'ILS', 'he'), /100/);
  assert.match(formatCurrencyLocale(625, 'CZK', 'cs'), /625/);
});

test('form validators reject invalid inputs and accept valid inputs', () => {
  const badDonation = validateDonationForm({
    amount: 0,
    fullName: '',
    email: 'bad-email',
    agreedHonestyNote: false,
  });
  assert.equal(badDonation.valid, false);
  assert.ok(badDonation.errors.amount);
  assert.ok(badDonation.errors.fullName);
  assert.ok(badDonation.errors.email);
  assert.ok(badDonation.errors.agreedHonestyNote);

  const goodDonation = validateDonationForm({
    amount: 45,
    fullName: 'Jana Novotná',
    email: 'jana@example.org',
    agreedHonestyNote: true,
  });
  assert.equal(goodDonation.valid, true);

  const badPartner = validatePartnerForm({
    companyName: '',
    contactName: 'A',
    email: 'none',
    partnershipType: '',
  });
  assert.equal(badPartner.valid, false);

  const goodVolunteer = validateVolunteerForm({
    fullName: 'Daniel Cohen',
    email: 'daniel@example.org',
    country: 'il',
    role: 'homework-mentor',
    safeguardingConsent: true,
  });
  assert.equal(goodVolunteer.valid, true);
});
