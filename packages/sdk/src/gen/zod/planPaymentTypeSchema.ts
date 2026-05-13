import { z } from 'zod';
import type { PlanPaymentType } from '../types/PlanPaymentType';

export const planPaymentTypeSchema = z.enum([
	'Income',
	'Outcome',
]) as z.ZodType<PlanPaymentType>;
