import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import i18next from 'i18next';
import { z } from 'zod';
import { zodI18nMap } from 'zod-i18n-map';
import translation from 'zod-i18n-map/locales/ru/zod.json';

extendZodWithOpenApi(z);

i18next.init({
	lng: 'ru',
	resources: {
		ru: { zod: translation },
	},
});
z.setErrorMap(zodI18nMap);

export const intId = z.coerce
	.number()
	.int()
	.positive()
	.describe('Уникальный идентификатор');

export { z };
