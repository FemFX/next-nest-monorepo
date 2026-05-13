import { z } from 'zod';
import type { ContactType } from '../types/ContactType';

export const contactTypeSchema = z.enum([
	'Client',
	'Subcontractor',
	'Supplier',
	'Agent',
	'Employee',
	'Other',
]) as z.ZodType<ContactType>;
