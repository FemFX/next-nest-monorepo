import { z } from 'zod';
import type { Role } from '../types/Role';

/**
 * @description Роль пользователя в системе
 */
export const roleSchema = z
	.enum([
		'Owner',
		'Admin',
		'Manager',
		'Foreman',
		'Engineer',
		'Estimator',
		'Architect',
		'Supplier',
		'Accountant',
		'Director',
	])
	.describe(
		'\u0420\u043E\u043B\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0435',
	) as z.ZodType<Role>;
