import { z } from 'zod';
import type { GetSettingsResponse } from '../types/GetSettingsResponse';
import { configurationKeySchema } from './configurationKeySchema';

export const getSettingsResponseSchema = z.array(
	z.object({
		key: z.lazy(() => configurationKeySchema),
		value: z.coerce
			.string()
			.describe('\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435'),
	}),
) as z.ZodType<GetSettingsResponse>;
