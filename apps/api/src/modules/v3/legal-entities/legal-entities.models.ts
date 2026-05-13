import { createZodDto } from '@anatine/zod-nestjs';
import { z } from '../../../v3/lib/z';
import { BaseSchema } from '../../../v3/schemas/base';

export const CompanyLegalEntitySchema = BaseSchema.extend({
	title: z
		.string()
		.min(1, 'Название не может быть пустым')
		.max(255, 'Название не может превышать 255 символов')
		.describe('Название юридического лица'),
	description: z.string().max(5000).nullish().describe('Описание'),

	fullName: z.string().min(1).max(255).nullish().describe('Полное название'),
	shortName: z.string().min(1).max(255).nullish().describe('Краткое название'),

	inn: z
		.string()
		.regex(/^\d{10}|\d{12}$/, 'ИНН должен состоять из 10 или 12 цифр')
		.describe('ИНН'),
	kpp: z
		.string()
		.regex(/^\d{9}$/, 'КПП должен состоять из 9 цифр')
		.nullish()
		.describe('КПП'),

	email: z.string().email().nullish().describe('Электронная почта'),
	phone: z
		.string()
		.regex(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/, 'Некорректный номер телефона')
		.nullish()
		.describe('Телефон'),
	website: z.string().url().max(255).nullish().describe('Веб-сайт'),

	legalAddress: z
		.string()
		.min(1)
		.max(255)
		.nullish()
		.describe('Юридический адрес'),
	postalAddress: z
		.string()
		.min(1)
		.max(255)
		.nullish()
		.describe('Почтовый адрес'),
	actualAddress: z
		.string()
		.min(1)
		.max(255)
		.nullish()
		.describe('Фактический адрес'),

	directorName: z.string().min(1).max(255).nullish().describe('Имя подписанта'),
	directorSurname: z
		.string()
		.min(1)
		.max(255)
		.nullish()
		.describe('Фамилия подписанта'),
	directorPatronymic: z
		.string()
		.min(1)
		.max(255)
		.nullish()
		.describe('Отчество подписанта'),
}).describe('Юридическое лицо');

export class CompanyLegalEntity extends createZodDto(
	CompanyLegalEntitySchema,
) {}

export const CreateCompanyLegalEntitySchema = CompanyLegalEntitySchema.pick({
	title: true,
	description: true,
	fullName: true,
	shortName: true,
	inn: true,
	kpp: true,
	email: true,
	phone: true,
	website: true,
	legalAddress: true,
	postalAddress: true,
	actualAddress: true,
	directorName: true,
	directorSurname: true,
	directorPatronymic: true,
}).describe('Схема для создания юридического лица');

export class CreateCompanyLegalEntityDto extends createZodDto(
	CreateCompanyLegalEntitySchema,
) {}

export const UpdateCompanyLegalEntitySchema =
	CreateCompanyLegalEntitySchema.partial().describe(
		'Схема для обновления юридического лица',
	);

export class UpdateCompanyLegalEntityDto extends createZodDto(
	UpdateCompanyLegalEntitySchema,
) {}
