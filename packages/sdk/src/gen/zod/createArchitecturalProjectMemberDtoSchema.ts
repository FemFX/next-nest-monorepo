import { z } from 'zod';
import type { CreateArchitecturalProjectMemberDto } from '../types/CreateArchitecturalProjectMemberDto';

export const createArchitecturalProjectMemberDtoSchema = z.object({
	userId: z.coerce.number(),
}) as z.ZodType<CreateArchitecturalProjectMemberDto>;
