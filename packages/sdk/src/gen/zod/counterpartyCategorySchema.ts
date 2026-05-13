import { z } from 'zod';
import type { CounterpartyCategory } from '../types/CounterpartyCategory';

export const counterpartyCategorySchema = z.enum([
	'Client',
	'Supplier',
	'Subcontractor',
	'Employee',
	'Other',
]) as z.ZodType<CounterpartyCategory>;
