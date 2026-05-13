import { z } from 'zod';
import type { UpdateTaskMemberDto } from '../types/UpdateTaskMemberDto';
import { taskMemberRoleSchema } from './taskMemberRoleSchema';

export const updateTaskMemberDtoSchema = z.object({
	role: z.lazy(() => taskMemberRoleSchema).optional(),
}) as z.ZodType<UpdateTaskMemberDto>;
