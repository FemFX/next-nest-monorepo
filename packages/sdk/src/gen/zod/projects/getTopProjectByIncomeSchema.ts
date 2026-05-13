import { z } from 'zod';
import { getTopProjectByIncomeResponseSchema } from '../getTopProjectByIncomeResponseSchema';

export const getTopProjectByIncome200Schema = z.lazy(
	() => getTopProjectByIncomeResponseSchema,
);

export const getTopProjectByIncomeQueryResponseSchema = z.lazy(
	() => getTopProjectByIncomeResponseSchema,
);
