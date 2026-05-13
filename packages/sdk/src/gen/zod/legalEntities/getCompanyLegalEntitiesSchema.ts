import { z } from 'zod';
import { companyLegalEntitySchema } from '../companyLegalEntitySchema';

export const getCompanyLegalEntities200Schema = z.array(
	z.lazy(() => companyLegalEntitySchema),
);

export const getCompanyLegalEntitiesQueryResponseSchema = z.array(
	z.lazy(() => companyLegalEntitySchema),
);
