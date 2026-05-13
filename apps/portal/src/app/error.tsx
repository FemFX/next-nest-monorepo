'use client';

import { useEffect } from 'react';

import { Button } from '@gravity-ui/uikit';

import { LinkButton } from '@/components/ui/link-button';

export default function ErrorPage({
	error,
	reset,
}: {
	error: Error & { digest?: string; statusCode?: number };
	reset: () => void;
}) {
	useEffect(() => {
		// Log the error to an error reporting service
		console.error(error);
	}, [error]);

	const isAccessDenied = error.statusCode === 403;

	return (
		<div className="h-svh w-full">
			<div className="m-auto flex size-full flex-col items-center justify-center gap-2">
				<h1 className="text-[7rem] font-bold leading-tight">
					{isAccessDenied ? '403' : '500'}
				</h1>
				<span className="font-medium">
					{isAccessDenied ? 'Доступ запрещен' : 'Что-то пошло не так...'}
				</span>
				<p className="text-center text-muted-foreground">
					{isAccessDenied
						? 'У вас нет доступа к этой странице.'
						: 'Приносим свои извинения за доставленные неудобства. Пожалуйста, повторите попытку позже.'}
				</p>
				<div className="mt-6 flex gap-4">
					{!isAccessDenied && (
						<Button onClick={() => reset()}>Попробовать снова</Button>
					)}
					<LinkButton href="/">На главную</LinkButton>
				</div>
			</div>
		</div>
	);
}
