import { z } from 'zod';
import type { GetProjectTitleResponse } from '../types/GetProjectTitleResponse';

export const getProjectTitleResponseSchema = z.object({
	title: z.coerce.string(),
}) as z.ZodType<GetProjectTitleResponse>;
