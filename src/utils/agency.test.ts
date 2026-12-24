import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseMetricValue,
  formatMetricAtProgress,
  filterCreatorsByNiche,
  validateInquiry,
  getRoleDisplayLabel,
  type CreatorProfile,
} from './agency';

test('parseMetricValue parses prefix, integer, and suffix accurately', () => {
  const result = parseMetricValue('85M+');
  assert.deepEqual(result, {
    prefix: '',
    target: 85,
    suffix: 'M+',
    decimals: 0,
    raw: '85M+',
  });

  const currency = parseMetricValue('$12.5M+');
  assert.deepEqual(currency, {
    prefix: '$',
    target: 12.5,
    suffix: 'M+',
    decimals: 1,
    raw: '$12.5M+',
  });

  assert.equal(parseMetricValue('No digits'), null);
});

test('formatMetricAtProgress eases cleanly and restores exact raw value at completion', () => {
  const parsed = parseMetricValue('$12M+')!;
  assert.equal(formatMetricAtProgress(parsed, 0), '$0M+');
  assert.equal(formatMetricAtProgress(parsed, 1), '$12M+');
  const mid = formatMetricAtProgress(parsed, 0.5);
  assert.equal(mid, '$10M+'); // 1 - 0.5^3 = 0.875 => floor(10.5) = 10
});

test('filterCreatorsByNiche filters by exact niche or returns all', () => {
  const sample: CreatorProfile[] = [
    {
      id: 'aarav',
      name: 'Aarav Kapoor',
      niche: 'Tech & Design',
      followersLabel: '1.4M+',
      platforms: 'YouTube · Instagram',
      location: 'Mumbai',
      summary: '',
      bio: '',
      imageUrl: '',
      imageAlt: '',
      engagementRate: '6.2%',
      avgCampaignViews: '420K',
      partners: [],
      specialties: [],
    },
    {
      id: 'maya',
      name: 'Maya Sen',
      niche: 'Lifestyle & Travel',
      followersLabel: '890K+',
      platforms: 'Instagram · YouTube',
      location: 'Paris / Delhi',
      summary: '',
      bio: '',
      imageUrl: '',
      imageAlt: '',
      engagementRate: '5.8%',
      avgCampaignViews: '310K',
      partners: [],
      specialties: [],
    },
  ];

  assert.equal(filterCreatorsByNiche(sample, 'All').length, 2);
  assert.equal(filterCreatorsByNiche(sample, 'Tech & Design').length, 1);
  assert.equal(filterCreatorsByNiche(sample, 'Tech & Design')[0].id, 'aarav');
  assert.equal(filterCreatorsByNiche(sample, 'Gaming & Culture').length, 0);
});

test('validateInquiry catches missing and invalid fields', () => {
  const emptyResult = validateInquiry({ name: '', email: '', role: '', message: '' });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.role);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateInquiry({
    name: 'Elena Vance',
    email: 'not-an-email',
    role: 'brand',
    message: 'Looking to partner with three creators in Q2.',
  });
  assert.equal(badEmail.isValid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);

  const valid = validateInquiry({
    name: 'Elena Vance',
    email: 'elena@maisonrose.com',
    role: 'brand',
    message: 'We would love to collaborate on our spring capsule launch.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('getRoleDisplayLabel formats inquiry role labels cleanly', () => {
  assert.equal(getRoleDisplayLabel('brand'), 'Brand / Advertiser');
  assert.equal(getRoleDisplayLabel('creator'), 'Content Creator');
  assert.equal(getRoleDisplayLabel(''), 'Inquiry');
});
