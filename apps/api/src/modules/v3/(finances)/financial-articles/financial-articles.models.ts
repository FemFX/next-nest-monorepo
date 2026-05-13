import { createZodDto } from '@anatine/zod-nestjs';
import {
	TransactionCategory,
	TransactionKind,
	TransactionType,
} from '@prisma/client';
import { getValues } from '../../../../v3/lib/enum';
import { z } from '../../../../v3/lib/z';
import { ArchivableSchema, BaseSchema, id } from '../../../../v3/schemas/base';

export const FinancialArticleSchema = BaseSchema.merge(ArchivableSchema)
	.extend({
		type: z.enum(getValues(TransactionType)).describe('Тип транзакции'),
		kind: z.enum(getValues(TransactionKind)).describe('Вид деятельности'),
		category: z
			.enum(getValues(TransactionCategory))
			.describe('Категория транзакции'),
		title: z.string().min(1).max(255).describe('Название'),
		description: z.string().max(5000).nullish().describe('Описание'),
		order: z.number().min(0).describe('Порядок сортировки'),
		parentId: id.nullish().describe('Id родителя'),
	})
	.describe('Финансовая статья')
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/TransactionType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
			kind: {
				$ref: '#/components/schemas/TransactionKind',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
			category: {
				$ref: '#/components/schemas/TransactionCategory',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class FinancialArticleEntity extends createZodDto(
	FinancialArticleSchema,
) {}

export const CreateFinancialArticleSchema = FinancialArticleSchema.pick({
	type: true,
	kind: true,
	category: true,
	title: true,
	description: true,
})
	.describe('Схема для создания финансовой статьи')
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/TransactionType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
			kind: {
				$ref: '#/components/schemas/TransactionKind',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
			category: {
				$ref: '#/components/schemas/TransactionCategory',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class CreateFinancialArticleDto extends createZodDto(
	CreateFinancialArticleSchema,
) {}

export const UpdateFinancialArticleSchema = CreateFinancialArticleSchema.merge(
	ArchivableSchema,
)
	.partial()
	.describe('Схема для обновления финансовой статьи')
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/TransactionType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
			kind: {
				$ref: '#/components/schemas/TransactionKind',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
			category: {
				$ref: '#/components/schemas/TransactionCategory',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class UpdateFinancialArticleDto extends createZodDto(
	UpdateFinancialArticleSchema,
) {}
export const ReorderFinancialArticleDtoSchema = FinancialArticleSchema.pick({
	order: true,
	id: true,
	category: true,
	parentId: true,
});
export class ReorderFinancialArticleDto extends createZodDto(
	ReorderFinancialArticleDtoSchema,
) {}
