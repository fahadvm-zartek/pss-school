import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveHomeSection } from './resolve-home-section';

test('all main navigation items resolve to homepage sections', () => {
  const expected = {
    Home: 'home-section',
    'About Us': 'about-section',
    Academics: 'academics-section',
    Admissions: 'admissions-section',
    'Campus Life': 'campus-life-section',
    Events: 'events-section',
    Contact: 'contact-section',
  };
  for (const [label, id] of Object.entries(expected)) {
    assert.equal(resolveHomeSection(label), id);
  }
});

test('hero cards and existing about/calendar links reach their matching sections', () => {
  assert.equal(resolveHomeSection('ACADEMIC EXCELLENCE'), 'academics-section');
  assert.equal(resolveHomeSection('OUR CAMPUS'), 'campus-life-section');
  assert.equal(resolveHomeSection('ALL-ROUND DEVELOPMENT'), 'campus-life-section');
  assert.equal(resolveHomeSection('About Our School & History'), 'about-section');
  assert.equal(resolveHomeSection('Academic Calendar'), 'events-section');
});

test('enquiry and unrelated links remain separate actions', () => {
  assert.equal(resolveHomeSection('Admission Enquiry'), undefined);
  assert.equal(resolveHomeSection('Privacy Policy'), undefined);
  assert.equal(resolveHomeSection(' contact '), 'contact-section');
});
