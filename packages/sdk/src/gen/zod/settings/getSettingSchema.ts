import { z } from 'zod';
import { configurationKeySchema } from '../configurationKeySchema';
import { settingEntitySchema } from '../settingEntitySchema';

export const getSettingPathParamsSchema = z.object({
	key: z.lazy(() => configurationKeySchema),
});

export const getSetting200Schema = z.lazy(() => settingEntitySchema);

export const getSettingQueryResponseSchema = z.lazy(() => settingEntitySchema);
