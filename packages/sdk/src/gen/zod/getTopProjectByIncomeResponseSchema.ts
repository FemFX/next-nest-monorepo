import { z } from 'zod';
import type { GetTopProjectByIncomeResponse } from '../types/GetTopProjectByIncomeResponse';

export const getTopProjectByIncomeResponseSchema = z.array(
	z.object({ amount: z.coerce.number(), project: z.coerce.string() }),
) as z.ZodType<GetTopProjectByIncomeResponse>;
