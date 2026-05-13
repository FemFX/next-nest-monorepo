import type { PropsWithChildren } from 'react';

import { Detail, History, Queue } from '@gravity-ui/illustrations';

import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function ActivitiesCollectionWrapper({
	children,
	isEmpty,
	illustrationHeight = 250,
	illustrationWidth,
	className,
	type,
	//   description = 'Добавьте активность, чтобы начать работу',
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	//   description?: string;
	type: 'all' | 'comments' | 'audit-trails';
}>) {
	return (
		<WithEmptyScreen
			cover={
				type === 'audit-trails' ? (
					<History height={illustrationHeight} width={illustrationWidth} />
				) : type === 'comments' ? (
					<Queue height={illustrationHeight} width={illustrationWidth} />
				) : (
					<Detail height={illustrationHeight} width={illustrationWidth} />
				)
			}
			description={
				type === 'audit-trails'
					? 'Здесь будут отображаться действия'
					: type === 'comments'
						? 'Добавьте комментарий, чтобы начать работу'
						: 'Здесь будут отображаться действия и комментарии'
			}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
			className={className}
			borderNone
		>
			{children}
		</WithEmptyScreen>
	);
}
