import type { PropsWithChildren } from 'react';

import { Template } from '@gravity-ui/illustrations';
import { cn } from '@manage-easy/cn';

import { CreateChecklistItemButton } from '@/app/(authenticated)/(estimate-references)/stages/[id]/checklists/_components/inner';
import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function StageChecklistsCollectionWrapper({
	children,
	isEmpty,
	borderNone,
	className,
	illustrationHeight = 250,
	illustrationWidth,
	description = 'Добавьте чек-лист, чтобы начать работу',
	stageId,
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string;
	stageId: number;
}>) {
	return (
		<WithEmptyScreen
			cover={<Template width={illustrationWidth} height={illustrationHeight} />}
			title="Пока что здесь ничего нет"
			description={description}
			isEmpty={isEmpty}
			className={cn('bg-white!', className)}
			borderNone={borderNone}
			action={<CreateChecklistItemButton stageId={stageId} />}
		>
			{children}
		</WithEmptyScreen>
	);
}
