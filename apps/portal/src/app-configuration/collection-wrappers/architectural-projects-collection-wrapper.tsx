import type { PropsWithChildren } from 'react';

import { Project } from '@gravity-ui/illustrations';
import { cn } from '@manage-easy/cn';

import { WithEmptyScreen } from '@/components/ui/empty-screen';

import { CreateArchitecturalProjectButton } from '../create-buttons/create-architectural-project-button';

export function ArchitecturalProjectsCollectionWrapper({
	children,
	isEmpty,
	borderNone,
	className,
	illustrationHeight = 250,
	illustrationWidth,
	description = 'Добавьте проект, чтобы начать работу',
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string;
}>) {
	return (
		<WithEmptyScreen
			action={<CreateArchitecturalProjectButton shouldRedirect />}
			cover={<Project width={illustrationWidth} height={illustrationHeight} />}
			title="Пока что здесь ничего нет"
			description={description}
			isEmpty={isEmpty}
			className={cn('bg-white!', className)}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}
