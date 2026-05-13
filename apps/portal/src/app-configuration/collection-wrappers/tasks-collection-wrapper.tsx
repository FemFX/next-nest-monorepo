import type { PropsWithChildren } from 'react';

import { Bucket } from '@gravity-ui/illustrations';
import type { TaskableEntity } from '@manage-easy/sdk/types';

import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function TasksCollectionWrapper({
	children,
	isEmpty,
	illustrationHeight = 250,
	illustrationWidth,
	className,
	borderNone,
	description = 'Добавьте задачу, чтобы начать работу',
	entity,
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string | null;
	entity?: {
		entityId: number;
		entityType: TaskableEntity;
	};
}>) {
	return (
		<WithEmptyScreen
			action={<CreateTaskButton entity={entity} />}
			cover={<Bucket height={illustrationHeight} width={illustrationWidth} />}
			description={description ?? undefined}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
			className={className}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}
