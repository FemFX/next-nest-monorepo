import { z } from 'zod';
import type { SetSettingValueDto } from '../types/SetSettingValueDto';

export const setSettingValueDtoSchema = z.object({
	value: z.coerce
		.string()
		.describe('\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435')
		.optional(),
}) as z.ZodType<SetSettingValueDto>;
