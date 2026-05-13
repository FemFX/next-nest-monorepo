import { z } from 'zod';
import { optionsItemEntitySchema } from '../optionsItemEntitySchema';

export const getCompanyLegalEntityOptions200Schema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);

export const getCompanyLegalEntityOptionsQueryResponseSchema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);
