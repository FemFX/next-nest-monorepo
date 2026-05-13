import { z } from 'zod';
import type { SocialNetwork } from '../types/SocialNetwork';

export const socialNetworkSchema = z.enum([
	'VK',
	'Telegram',
	'WhatsApp',
	'YouTube',
]) as z.ZodType<SocialNetwork>;
