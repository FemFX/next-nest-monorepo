import { z } from 'zod';
import type { TransactionCategory } from '../types/TransactionCategory';

export const transactionCategorySchema = z.enum([
	'Revenue',
	'DirectCosts',
	'IndirectCosts',
	'BeforeNetProfit',
	'AfterNetProfit',
	'Other',
	'Exclude',
]) as z.ZodType<TransactionCategory>;
