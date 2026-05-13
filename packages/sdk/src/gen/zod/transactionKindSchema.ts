import { z } from 'zod';
import type { TransactionKind } from '../types/TransactionKind';

export const transactionKindSchema = z.enum([
	'Operational',
	'Investment',
	'Financial',
]) as z.ZodType<TransactionKind>;
