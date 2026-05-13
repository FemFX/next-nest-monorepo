import type { PropsWithChildren } from 'react';

import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { Project } from '@gravity-ui/illustrations';
import { CreateSupplyRequestButton } from '../create-buttons/create-supply-request-button';

export function SupplyRequestsCollectionWrapper({
	children,
	isEmpty,
	illustrationHeight = 250,
	illustrationWidth,
	className,
	borderNone,
	projectId,
	description,
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string;
	projectId: number;
}>) {
	return (
		<WithEmptyScreen
			action={<CreateSupplyRequestButton projectId={projectId} />}
			cover={<Project height={illustrationHeight} width={illustrationWidth} />}
			description={description}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
			className={className}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}
