import { z } from 'zod';
import type { GetTopProjectByOutcomeResponse } from '../types/GetTopProjectByOutcomeResponse';

export const getTopProjectByOutcomeResponseSchema = z.array(
	z.object({ amount: z.coerce.number(), project: z.coerce.string() }),
) as z.ZodType<GetTopProjectByOutcomeResponse>;
