import { z } from 'zod';
import type { GetTaskTitleResponse } from '../types/GetTaskTitleResponse';

export const getTaskTitleResponseSchema = z.object({
	title: z.coerce.string(),
}) as z.ZodType<GetTaskTitleResponse>;
