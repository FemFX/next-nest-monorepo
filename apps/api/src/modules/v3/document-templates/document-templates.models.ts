import { createZodDto } from '@anatine/zod-nestjs';
import { DocumentTemplateScope, Prisma } from '@prisma/client';
import { Zod } from '@sinclair/typemap';
import {
	CreateFileDto,
	FileEntity,
	fileInclude,
	mapFile,
} from 'src/modules/v2/(storage)/files/files.models';
import { getValues } from '../../../v3/lib/enum';
import { z } from '../../../v3/lib/z';
import { ArchivableSchema, BaseSchema, id } from '../../../v3/schemas/base';
import { UserSchema } from '../users/users.models';

export const configurationDocumentTemplateInclude = {
	file: { include: fileInclude },
} satisfies Prisma.ConfigurationDocumentTemplateInclude;

export type ConfigurationDocumentTemplateEntityProps =
	Prisma.ConfigurationDocumentTemplateGetPayload<{
		include: typeof configurationDocumentTemplateInclude;
	}>;

export const ConfigurationDocumentTemplateSchema = BaseSchema.merge(
	ArchivableSchema,
)
	.extend({
		scope: z
			.enum(getValues(DocumentTemplateScope))
			.describe('Раздел документов'),
		title: z.string().min(1).max(255).describe('Название'),
		file: Zod(FileEntity).omit({ owner: true }).extend({
			owner: UserSchema.nullable(),
		}),
	})
	.openapi({
		properties: {
			scope: {
				$ref: '#/components/schemas/DocumentTemplateScope',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class ConfigurationDocumentTemplateEntity extends createZodDto(
	ConfigurationDocumentTemplateSchema,
) {}

export function mapConfigurationDocumentTemplate({
	file,
	...props
}: ConfigurationDocumentTemplateEntityProps): ConfigurationDocumentTemplateEntity {
	return {
		...props,
		file: mapFile(file),
	}; // as ConfigurationDocumentTemplateEntity;
}

export const GenerateProjectAgreementSchema = Zod(CreateFileDto).extend({
	contractTemplateId: id.optional().describe('Идентификатор шаблона контракта'),
	agreementTemplateId: id
		.optional()
		.describe('Идентификатор шаблона соглашения'),
});

export class GenerateProjectAgreementDto extends createZodDto(
	GenerateProjectAgreementSchema,
) {}

export const CreateConfigurationDocumentTemplateSchema =
	ConfigurationDocumentTemplateSchema.pick({
		title: true,
		scope: true,
	})
		.extend({
			file: Zod(CreateFileDto).extend({
				projectDocumentationId: id
					.describe('Идентификатор проектной документацией проекта')
					.optional(),
			}),
		})
		.openapi({
			properties: {
				scope: {
					$ref: '#/components/schemas/DocumentTemplateScope',
					type: undefined,
					enum: undefined,
					description: undefined,
				},
			},
		});

export class CreateConfigurationDocumentTemplateDto extends createZodDto(
	CreateConfigurationDocumentTemplateSchema,
) {}

export const UpdateConfigurationDocumentTemplateSchema =
	CreateConfigurationDocumentTemplateSchema.omit({
		file: true,
	})
		.merge(ArchivableSchema)
		.partial()
		.openapi({
			properties: {
				scope: {
					$ref: '#/components/schemas/DocumentTemplateScope',
					type: undefined,
					enum: undefined,
					description: undefined,
				},
			},
		});

export class UpdateConfigurationDocumentTemplateDto extends createZodDto(
	UpdateConfigurationDocumentTemplateSchema,
) {}
