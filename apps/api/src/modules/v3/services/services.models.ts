import { createZodDto } from '@anatine/zod-nestjs';
import { ServiceType } from '@prisma/client';
import { z } from '../../../v3/lib/z';
import { ArchivableSchema, BaseSchema } from '../../../v3/schemas/base';

const IframePayloadSchema = z.object({
	url: z
		.string()
		// .url()
		.refine(
			(url) =>
				!url.startsWith('file://') &&
				!url.startsWith('data:') &&
				!url.startsWith('javascript:'),
			'Invalid URL scheme',
		),
});

export const ServiceSchema = BaseSchema.extend({
	title: z.string().min(1).max(50).trim().describe('Название'),
	type: z.nativeEnum(ServiceType).describe('Тип'),
	payload: z.string(),
	secret: z.string().describe('Секрет'),
	ttl: z.coerce.number().positive().describe('Время жизни в минутах'),
});

export const ServiceEntitySchema = ServiceSchema.transform((val, ctx) => {
	try {
		const parsedPayload = JSON.parse(val.payload);

		if (val.type === ServiceType.Iframe) {
			const iframePayload = IframePayloadSchema.safeParse(parsedPayload);
			if (!iframePayload.success) {
				ctx.addIssue({
					code: z.ZodIssueCode.custom,
					message: 'Invalid Iframe payload',
				});
				return z.NEVER;
			}
			return {
				...val,
				payload: iframePayload.data.url,
			};
		}

		return {
			...val,
			payload: parsedPayload,
		};
	} catch (e) {
		ctx.addIssue({
			code: z.ZodIssueCode.custom,
			message: 'Invalid JSON in payload',
		});
		return z.NEVER;
	}
});

export class ServiceEntity extends createZodDto(ServiceEntitySchema) {}

export const CreateServiceSchema = ServiceSchema.pick({
	title: true,
	type: true,
	payload: true,
	secret: true,
});

export class CreateServiceDto extends createZodDto(CreateServiceSchema) {}

export const UpdateServiceSchema =
	CreateServiceSchema.merge(ArchivableSchema).partial();

export class UpdateServiceDto extends createZodDto(UpdateServiceSchema) {}
