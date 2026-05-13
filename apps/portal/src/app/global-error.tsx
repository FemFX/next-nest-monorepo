'use client';

// import { captureException } from '@sentry/nextjs';
import NextError from 'next/error';

export default function GlobalError({
	error,
}: { error: Error & { digest?: string } }) {
	// useEffect(() => {
	// 	if (process.env.NODE_ENV === 'production') captureException(error);
	// }, [error]);

	return (
		<html lang="ru">
			<body>
				<NextError statusCode={0} />
			</body>
		</html>
	);
}
