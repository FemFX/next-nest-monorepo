import { z } from 'zod';
import type { ConfigurationKey } from '../types/ConfigurationKey';

export const configurationKeySchema = z.enum([
	'PortalTitle',
]) as z.ZodType<ConfigurationKey>;
