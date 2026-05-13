import type { PropsWithChildren } from 'react';

import { Template } from '@gravity-ui/illustrations';
import { cn } from '@manage-easy/cn';

import { CreateChecklistItemButton } from '@/app/(authenticated)/(estimate-references)/works/[id]/checklists/_components/inner';
import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function WorkChecklistsCollectionWrapper({
	children,
	isEmpty,
	borderNone,
	className,
	illustrationHeight = 250,
	illustrationWidth,
	description = 'Добавьте чек-лист, чтобы начать работу',
	workId,
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string;
	workId: number;
}>) {
	return (
		<WithEmptyScreen
			cover={<Template width={illustrationWidth} height={illustrationHeight} />}
			title="Пока что здесь ничего нет"
			description={description}
			isEmpty={isEmpty}
			className={cn('bg-white!', className)}
			borderNone={borderNone}
			action={<CreateChecklistItemButton workId={workId} />}
		>
			{children}
		</WithEmptyScreen>
	);
}
