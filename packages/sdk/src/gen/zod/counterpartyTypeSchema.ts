import { z } from 'zod';
import type { CounterpartyType } from '../types/CounterpartyType';

export const counterpartyTypeSchema = z.enum([
	'Individual',
	'IndividualEntrepreneur',
	'LegalEntity',
]) as z.ZodType<CounterpartyType>;
