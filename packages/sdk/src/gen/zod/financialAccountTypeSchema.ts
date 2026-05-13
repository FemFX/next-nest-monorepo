import { z } from 'zod';
import type { FinancialAccountType } from '../types/FinancialAccountType';

export const financialAccountTypeSchema = z.enum([
	'Individual',
	'Settlement',
	'Cash',
]) as z.ZodType<FinancialAccountType>;
