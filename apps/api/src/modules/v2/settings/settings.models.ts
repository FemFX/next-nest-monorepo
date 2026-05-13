import { ConfigurationKey } from '@prisma/client';
import { t } from 'src/libs/typebox';

const properties = {
	key: t.Reference<ConfigurationKey>('ConfigurationKey'),
	value: t.String({ description: 'Значение' }),
};

export const SettingEntity = t.Object({
	key: properties.key,
	value: properties.value,
});

export const SetSettingValueDto = t.Partial(
	t.Object({
		value: properties.value,
	}),
);
