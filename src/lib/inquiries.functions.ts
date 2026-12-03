import { createServerFn } from '@tanstack/react-start';
import { inquirySchema } from './inquiry-schema';
import { createChallenge, processInquiry } from './inquiries.server';

export const getInquiryChallenge = createServerFn({ method: 'GET' }).handler(async () => {
  const challenge = await createChallenge();
  if (!challenge) throw new Error('Das Formular ist momentan nicht verfügbar.');
  return challenge;
});

export const submitInquiry = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => processInquiry(data));
