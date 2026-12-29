import { describe, expect, it } from 'vitest';
import { referenceStatistics, filterReferences, referenceProperties, referenceSettings, visibleReferenceCount } from '@/lib/references';
import { en as translations } from '@/lib/translations';
import { alternatesFor } from '@/lib/i18n-routes';
describe('Professional references', () => {
 it('keeps fifteen distinct sold records with ten Munich references', () => {
  expect(referenceProperties).toHaveLength(15);
  expect(referenceProperties.map(p => p.id)).toEqual(Array.from({ length: 15 }, (_, i) => String(i + 1).padStart(2, '0')));
  expect(referenceProperties.every(p => p.status === 'sold')).toBe(true);
  expect(filterReferences('', 'munich')).toHaveLength(10);
  expect(filterReferences('', 'surrounding')).toHaveLength(5);
  expect(referenceSettings.aggregateVolume).toBe(6848000);
 });
 it('combines type and location filters without merging properties', () => {
  expect(filterReferences('house', 'surrounding').map(p => p.id)).toEqual(['05', '06']);
  expect(filterReferences('apartment', 'Neufahrn').map(p => p.id)).toEqual(['04', '13']);
  expect(filterReferences('other', 'Garching').map(p => p.id)).toEqual(['01']);
  expect(filterReferences('house', 'munich')).toHaveLength(0);
  expect(filterReferences('', 'munich').filter(p => p.district === 'Bogenhausen').map(p => p.id)).toEqual(['10', '14']);
 });
 it('shows six more per click up to all fifteen records', () => {
  expect(referenceProperties.slice(0, visibleReferenceCount(6))).toHaveLength(6);
  expect(referenceProperties.slice(0, visibleReferenceCount(12))).toHaveLength(12);
  expect(referenceProperties.slice(0, visibleReferenceCount(18))).toHaveLength(15);
 });
 it('uses five representative and ten distinct generated images, no confidential fields', () => {
  expect(referenceProperties.filter(p => p.images[0]?.classification === 'representative').map(p => p.id)).toEqual(['05','06','11','12','15']);
  expect(referenceProperties.filter(p => p.images[0]?.classification === 'ai_generated')).toHaveLength(10);
  expect(new Set(referenceProperties.map(p => p.images[0]?.src)).size).toBe(15);
  expect(referenceProperties.every(p => !('price' in p) && !('address' in p))).toBe(true);
  expect(referenceProperties.filter(p => p.featured).map(p => p.id)).toEqual(['05','06','12']);
 });
 it('renders the approved German totals immediately without intermediate values', () => {
  expect(referenceStatistics('de').map(s => s.text)).toEqual(['15', '6,8 Mio. €', '10']);
 });
 it('renders the approved English totals and labels', () => {
  expect(referenceStatistics('en').map(s => s.text)).toEqual(['15', '€6.8 million', '10']);
 });
 it('balances the portfolio without changing IDs or homepage selections', () => {
  expect(filterReferences().map(p => p.id)).toEqual(['01','02','03','04','05','06','07','08','09','10','11','13','12','14','15']);
  expect(referenceProperties.filter(p => p.featured).map(p => p.id)).toEqual(['05','06','12']);
 });
 it('titles the first reference without inventing a property type', () => {
  expect(referenceProperties[0]?.propertyType).toBe('Immobilie in Garching');
  expect(translations['Immobilie in Garching']).toBe('Property in Garching');
 });
 it('maps both language versions', () => {
  expect(alternatesFor('/referenzen')).toEqual({ de: '/referenzen', en: '/en/references' });
  expect(alternatesFor('/en/references')).toEqual({ de: '/referenzen', en: '/en/references' });
 });
});
