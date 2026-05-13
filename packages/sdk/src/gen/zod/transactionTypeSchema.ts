import { z } from 'zod';
import type { TransactionType } from '../types/TransactionType';

export const transactionTypeSchema = z.enum([
	'Income',
	'Outcome',
	'Transfer',
]) as z.ZodType<TransactionType>;
