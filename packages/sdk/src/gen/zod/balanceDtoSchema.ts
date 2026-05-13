import { z } from 'zod';
import type { BalanceDto } from '../types/BalanceDto';

export const balanceDtoSchema = z.object({
	total: z.coerce.number(),
}) as z.ZodType<BalanceDto>;
