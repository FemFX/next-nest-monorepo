import { z } from 'zod';
import { configurationKeySchema } from '../configurationKeySchema';
import { setSettingValueDtoSchema } from '../setSettingValueDtoSchema';
import { settingEntitySchema } from '../settingEntitySchema';

export const setSettingValuePathParamsSchema = z.object({
	key: z.lazy(() => configurationKeySchema),
});

export const setSettingValue200Schema = z.lazy(() => settingEntitySchema);

export const setSettingValueMutationRequestSchema = z.lazy(
	() => setSettingValueDtoSchema,
);

export const setSettingValueMutationResponseSchema = z.lazy(
	() => settingEntitySchema,
);
