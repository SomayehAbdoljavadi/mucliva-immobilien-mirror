import { describe, expect, it } from 'vitest';
import { checklistInputSchema, checklistSchema, checklistEventSchema } from '@/lib/valuation-checklist';

const input = { description: 'A tenanted 85 m² apartment in Schwabing, built in 1985.', language: 'en', consent: true, website: '', challenge: 'signed-token' };
const checklist = { summary: 'Tenanted apartment.', groups: [{ title: 'Documents', items: [{ task: 'Gather floor plans', reason: 'Confirm the stated 85 m² area.' }] }, { title: 'Tenancy', items: [{ task: 'Review lease documents', reason: 'Prepare the tenancy information.' }] }], questions: ['What heating system is installed?'] };

describe('seller checklist validation', () => {
  it('accepts a seller description and both supported languages', () => {
    expect(checklistInputSchema.parse(input).language).toBe('en');
    expect(checklistInputSchema.parse({ ...input, language: 'de' }).language).toBe('de');
  });
  it('requires explicit AI processing consent', () => {
    expect(checklistInputSchema.safeParse({ ...input, consent: false }).success).toBe(false);
  });
  it('rejects filled honeypots', () => {
    expect(checklistInputSchema.safeParse({ ...input, website: 'spam' }).success).toBe(false);
  });
  it('bounds descriptions to 30–3000 trimmed characters', () => {
    expect(checklistInputSchema.safeParse({ ...input, description: ' '.repeat(40) }).success).toBe(false);
    expect(checklistInputSchema.safeParse({ ...input, description: 'x'.repeat(29) }).success).toBe(false);
    expect(checklistInputSchema.safeParse({ ...input, description: 'x'.repeat(30) }).success).toBe(true);
    expect(checklistInputSchema.safeParse({ ...input, description: 'x'.repeat(3000) }).success).toBe(true);
    expect(checklistInputSchema.safeParse({ ...input, description: 'x'.repeat(3001) }).success).toBe(false);
  });
  it('rejects arbitrary model instructions and extra fields in the input', () => {
    expect(checklistInputSchema.safeParse({ ...input, model: 'other-model' }).success).toBe(false);
  });
  it('validates structured results before displaying them', () => {
    expect(checklistSchema.safeParse(checklist).success).toBe(true);
    expect(checklistSchema.safeParse({ ...checklist, groups: [] }).success).toBe(false);
    expect(checklistSchema.safeParse({ ...checklist, price: 500000 }).success).toBe(false);
  });
  it('validates final stream messages and rejects incomplete results', () => {
    expect(checklistEventSchema.safeParse({ type: 'done', checklist }).success).toBe(true);
    expect(checklistEventSchema.safeParse({ type: 'done', checklist: { summary: 'Incomplete' } }).success).toBe(false);
  });
});