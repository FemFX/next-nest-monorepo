import { createZodDto } from '@anatine/zod-nestjs';
import { z } from '../../../v3/lib/z';
import { ArchivableSchema, BaseSchema } from '../../../v3/schemas/base';

export const UnitMeasureSchema = BaseSchema.merge(ArchivableSchema).extend({
	title: z
		.string()
		.min(1)
		.max(50)
		.trim()
		.describe('Название')
		.openapi({
			examples: ['Штука'],
		}),
	alias: z
		.string()
		.min(1)
		.max(50)
		.trim()
		.describe('Краткое название')
		.openapi({
			examples: ['шт.'],
		}),
});

export class UnitMeasureEntity extends createZodDto(UnitMeasureSchema) {}

export const CreateUnitMeasureSchema = UnitMeasureSchema.pick({
	title: true,
	alias: true,
});

export class CreateUnitMeasureDto extends createZodDto(
	CreateUnitMeasureSchema,
) {}

export const UpdateUnitMeasureSchema =
	CreateUnitMeasureSchema.merge(ArchivableSchema).partial();

export class UpdateUnitMeasureDto extends createZodDto(
	UpdateUnitMeasureSchema,
) {}
