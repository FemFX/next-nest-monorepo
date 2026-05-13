import { z } from 'zod';
import type { GetArchitecturalProjectMembersResponse } from '../types/GetArchitecturalProjectMembersResponse';

export const getArchitecturalProjectMembersResponseSchema = z.array(
	z.object({
		architecturalProjectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		userId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			),
		assignedAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F',
			),
		updatedAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
			),
	}),
) as z.ZodType<GetArchitecturalProjectMembersResponse>;
