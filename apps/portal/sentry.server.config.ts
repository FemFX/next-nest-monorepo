import * as Sentry from '@sentry/nextjs';

Sentry.init({
	dsn: 'https://63c46229a11af033d6bf2cdcf314e58a@o1081430.ingest.us.sentry.io/4508834059976704',
	tracesSampleRate: 1,
	debug: false,
	enabled: process.env.NODE_ENV === 'production',
});
