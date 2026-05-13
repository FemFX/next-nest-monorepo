import { z } from 'zod';
import type { UpdateArchitecturalProjectMemberDto } from '../types/UpdateArchitecturalProjectMemberDto';

export const updateArchitecturalProjectMemberDtoSchema = z.object({
	userId: z.coerce.number().optional(),
}) as z.ZodType<UpdateArchitecturalProjectMemberDto>;
