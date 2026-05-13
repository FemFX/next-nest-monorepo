import { z } from 'zod';
import { updateTaskMembersDtoSchema } from '../updateTaskMembersDtoSchema';
import { updateTaskMembersResponseSchema } from '../updateTaskMembersResponseSchema';

export const updateTaskMembers200Schema = z.lazy(
	() => updateTaskMembersResponseSchema,
);

export const updateTaskMembersMutationRequestSchema = z.lazy(
	() => updateTaskMembersDtoSchema,
);

export const updateTaskMembersMutationResponseSchema = z.lazy(
	() => updateTaskMembersResponseSchema,
);
