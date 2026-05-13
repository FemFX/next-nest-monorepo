import * as Sentry from '@sentry/nestjs';
import { nodeProfilingIntegration } from '@sentry/profiling-node';

Sentry.init({
	dsn: 'https://187ca27df358042c89ac663fdc6dc682@o1081430.ingest.us.sentry.io/4508834094055424',
	integrations: [nodeProfilingIntegration()],

	tracesSampleRate: 1.0,
	enabled: process.env.NODE_ENV === 'production',
});
