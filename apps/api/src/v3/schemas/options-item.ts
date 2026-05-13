import { createZodDto } from '@anatine/zod-nestjs';
import { z } from '../lib/z';

export const OptionsItemSchema = z.object({
	value: z.string().readonly().describe('Ключ'),
	content: z.string().readonly().describe('Значение'),
});

export class OptionsItemEntity extends createZodDto(OptionsItemSchema) {}
