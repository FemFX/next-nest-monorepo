import { CounterpartyCategory, CounterpartyType } from '@prisma/client';
import { Zod } from '@sinclair/typemap';
import { BaseEntity, t } from 'src/libs/typebox';
import { getValues } from '../../../../v3/lib/enum';
import { z } from '../../../../v3/lib/z';
import { BaseSchema } from '../../../../v3/schemas/base';

const properties = {
	type: t.Reference<CounterpartyType>('CounterpartyType', {
		description: 'Тип контрагента',
		examples: Object.values(CounterpartyType),
	}),
	categories: t.Array(
		t.Reference<CounterpartyCategory>('CounterpartyCategory', {
			description: 'Категория контрагента',
			examples: Object.values(CounterpartyCategory),
		}),
		{
			description: 'Категории контрагента',
			examples: [Object.values(CounterpartyCategory)],
		},
	),
	title: t.String({
		description: 'Уникальное название контрагента',
		examples: ['ООО "Компания"', 'ИП Иван Иванов', 'Иван Иванов'],
		minLength: 1,
		maxLength: 255,
	}),
	inn: t.Nullable(
		t.String({
			description: 'ИНН контрагента',
			examples: ['123456789012', '1234567890'],
			maxLength: 12,
		}),
	),
	notes: t.Nullable(
		t.String({ description: 'Дополнительные заметки', maxLength: 25_000 }),
	),
	fullName: t.Nullable(
		t.String({
			description: 'Полное наименование контрагента (для юридических лиц)',
			examples: ['Общество с ограниченной ответственностью "Компания"'],
			maxLength: 255,
		}),
	),
	shortName: t.Nullable(
		t.String({
			description: 'Краткое наименование контрагента (для юридических лиц)',
			examples: ['ООО "Компания"'],
			maxLength: 255,
		}),
	),
	kpp: t.Nullable(
		t.String({
			description: 'КПП контрагента (для юридических лиц)',
			examples: ['123456789'],
			maxLength: 9,
		}),
	),
	ogrn: t.Nullable(
		t.String({
			description: 'ОГРН или ОГРНИП контрагента (для юридических лиц и ИП)',
			examples: ['1234567890123', '123456789012345'],
			maxLength: 15,
		}),
	),
	okpo: t.Nullable(
		t.String({
			description: 'ОКПО контрагента (для юридических лиц и ИП)',
			examples: ['12345678', '1234567890'],
			maxLength: 10,
		}),
	),
	name: t.Nullable(
		t.String({
			description: 'Имя физического лица (Для физических лиц и ИП)',
			examples: ['Иван'],
			maxLength: 255,
		}),
	),
	surname: t.Nullable(
		t.String({
			description: 'Фамилия физического лица (Для физических лиц и ИП)',
			examples: ['Иванов'],
			maxLength: 255,
		}),
	),
	patronymic: t.Nullable(
		t.String({
			description: 'Отчество физического лица (Для физических лиц и ИП)',
			examples: ['Иванович'],
			maxLength: 255,
		}),
	),
	passportSeries: t.Nullable(
		t.String({
			description: 'Серия паспорта физического лица (Для физических лиц и ИП)',
			examples: ['4510'],
			maxLength: 4,
			minLength: 4,
		}),
	),
	passportNumber: t.Nullable(
		t.String({
			description: 'Номер паспорта физического лица (Для физических лиц и ИП)',
			examples: ['123456'],
			maxLength: 6,
			minLength: 6,
		}),
	),
	passportIssueDate: t.Nullable(
		t.Date({
			description: 'Дата выдачи паспорта (Для физических лиц и ИП)',
		}),
	),
	passportIssuedBy: t.Nullable(
		t.String({
			description: 'Кем выдан паспорт (Для физических лиц и ИП)',
			examples: ['ОВД г. Москвы'],
			maxLength: 255,
		}),
	),
	passportDepartmentCode: t.Nullable(
		t.String({
			description: 'Код подразделения (Для физических лиц и ИП)',
			examples: ['770001'],
			maxLength: 6,
		}),
	),
	email: t.Nullable(
		t.String({
			description: 'Электронная почта контрагента',
			examples: ['example@domain.com'],
			maxLength: 255,
		}),
	),
	phone: t.Nullable(
		t.String({
			description: 'Номер телефона контрагента',
			examples: ['+79991234567'],
			maxLength: 255,
		}),
	),
	website: t.Nullable(
		t.String({
			description: 'Веб-сайт контрагента',
			examples: ['https://company.com'],
			maxLength: 255,
		}),
	),
	legalAddress: t.Nullable(
		t.String({
			description: 'Юридический адрес контрагента',
			maxLength: 255,
			examples: ['г. Москва, ул. Ленина, д. 1'],
		}),
	),
	postalAddress: t.Nullable(
		t.String({
			description: 'Почтовый адрес контрагента',
			maxLength: 255,
			examples: ['г. Москва, ул. Пушкина, д. 2'],
		}),
	),
	actualAddress: t.Nullable(
		t.String({
			description: 'Фактический адрес контрагента',
			maxLength: 255,
			examples: ['г. Москва, ул. Гагарина, д. 3'],
		}),
	),
	isArchived: t.Boolean({
		description: 'Указывает, заархивирован ли этот контрагент',
	}),
};

export const CounterpartySchema = BaseSchema.extend({
	type: z.enum(getValues(CounterpartyType)).describe('Тип контрагента'),
	categories: z
		.array(z.enum(getValues(CounterpartyCategory)))
		.describe('Категории контрагента')
		.openapi({
			items: {
				$ref: '#/components/schemas/CounterpartyCategory',
			},
			type: undefined,
			enum: undefined,
			description: undefined,
		}),
	title: Zod(properties.title),
	inn: Zod(properties.inn),
	notes: Zod(properties.notes),
	fullName: Zod(properties.fullName),
	shortName: Zod(properties.shortName),
	kpp: Zod(properties.kpp),
	ogrn: Zod(properties.ogrn),
	okpo: Zod(properties.okpo),
	name: Zod(properties.name),
	surname: Zod(properties.surname),
	patronymic: Zod(properties.patronymic),
	passportSeries: Zod(properties.passportSeries),
	passportNumber: Zod(properties.passportNumber),
	passportIssueDate: Zod(properties.passportIssueDate),
	passportIssuedBy: Zod(properties.passportIssuedBy),
	passportDepartmentCode: Zod(properties.passportDepartmentCode),
	email: Zod(properties.email),
	phone: Zod(properties.phone),
	website: Zod(properties.website),
	legalAddress: Zod(properties.legalAddress),
	postalAddress: Zod(properties.postalAddress),
	actualAddress: Zod(properties.actualAddress),
	isArchived: Zod(properties.isArchived),
})
	.describe('Контрагент')
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/CounterpartyType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export const CounterpartyEntity = t.Composite([
	BaseEntity,
	t.Object({
		type: properties.type,
		categories: properties.categories,
		title: properties.title,
		inn: properties.inn,
		notes: properties.notes,
		fullName: properties.fullName,
		shortName: properties.shortName,
		kpp: properties.kpp,
		ogrn: properties.ogrn,
		okpo: properties.okpo,
		name: properties.name,
		surname: properties.surname,
		patronymic: properties.patronymic,
		passportSeries: properties.passportSeries,
		passportNumber: properties.passportNumber,
		passportIssueDate: properties.passportIssueDate,
		passportIssuedBy: properties.passportIssuedBy,
		passportDepartmentCode: properties.passportDepartmentCode,
		email: properties.email,
		phone: properties.phone,
		website: properties.website,
		legalAddress: properties.legalAddress,
		postalAddress: properties.postalAddress,
		actualAddress: properties.actualAddress,
		isArchived: properties.isArchived,
	}),
]);

export const CreateCounterpartyDto = t.Composite([
	t.Object({
		type: properties.type,
		title: properties.title,
		categories: t.Optional(properties.categories),
		inn: t.Optional(properties.inn),
		notes: t.Optional(properties.notes),
		fullName: t.Optional(properties.fullName),
		shortName: t.Optional(properties.shortName),
		kpp: t.Optional(properties.kpp),
		ogrn: t.Optional(properties.ogrn),
		okpo: t.Optional(properties.okpo),
		name: t.Optional(properties.name),
		surname: t.Optional(properties.surname),
		patronymic: t.Optional(properties.patronymic),
		passportSeries: t.Optional(properties.passportSeries),
		passportNumber: t.Optional(properties.passportNumber),
		passportIssueDate: t.Optional(properties.passportIssueDate),
		passportIssuedBy: t.Optional(properties.passportIssuedBy),
		passportDepartmentCode: t.Optional(properties.passportDepartmentCode),
		email: t.Optional(properties.email),
		phone: t.Optional(properties.phone),
		website: t.Optional(properties.website),
		legalAddress: t.Optional(properties.legalAddress),
		postalAddress: t.Optional(properties.postalAddress),
		actualAddress: t.Optional(properties.actualAddress),
	}),
]);

export const UpdateCounterpartyDto = t.Partial(
	t.Object({
		type: properties.type,
		categories: properties.categories,
		title: properties.title,
		inn: properties.inn,
		notes: properties.notes,
		fullName: properties.fullName,
		shortName: properties.shortName,
		kpp: properties.kpp,
		ogrn: properties.ogrn,
		okpo: properties.okpo,
		name: properties.name,
		surname: properties.surname,
		patronymic: properties.patronymic,
		passportSeries: properties.passportSeries,
		passportNumber: properties.passportNumber,
		passportIssueDate: properties.passportIssueDate,
		passportIssuedBy: properties.passportIssuedBy,
		passportDepartmentCode: properties.passportDepartmentCode,
		email: properties.email,
		phone: properties.phone,
		website: properties.website,
		legalAddress: properties.legalAddress,
		postalAddress: properties.postalAddress,
		actualAddress: properties.actualAddress,
		isArchived: properties.isArchived,
	}),
);
