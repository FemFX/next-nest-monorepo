import { z } from 'zod';
import type { GetTotalSizeResponse } from '../types/GetTotalSizeResponse';

export const getTotalSizeResponseSchema = z.object({
	size: z
		.union([z.union([z.coerce.string(), z.coerce.number()]), z.null()])
		.optional(),
}) as z.ZodType<GetTotalSizeResponse>;
