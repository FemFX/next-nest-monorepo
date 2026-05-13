import { z } from 'zod';
import type { SwapProjectWorkDto } from '../types/SwapProjectWorkDto';

export const swapProjectWorkDtoSchema = z.object({
	order1: z.coerce.number(),
	order2: z.coerce.number(),
}) as z.ZodType<SwapProjectWorkDto>;
