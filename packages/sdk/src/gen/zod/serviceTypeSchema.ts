import { z } from 'zod';
import type { ServiceType } from '../types/ServiceType';

export const serviceTypeSchema = z.enum(['Iframe']) as z.ZodType<ServiceType>;
