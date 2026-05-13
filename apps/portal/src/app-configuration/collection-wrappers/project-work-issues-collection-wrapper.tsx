import type { PropsWithChildren } from 'react';

import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { Template } from '@gravity-ui/illustrations';
import { cn } from '@manage-easy/cn';
import { ProjectIssueType } from '@manage-easy/sdk/types';
import { CreateProjectIssueButton } from '../create-buttons/create-issue-button';

export function ProjectWorkIssuesCollectionWrapper({
	children,
	isEmpty,
	borderNone,
	className,
	illustrationHeight = 250,
	illustrationWidth,
	description = 'Добавьте проблему, чтобы начать работу',
	projectId,
	workId,
	disabled,
	title,
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	title?: string;
	description?: string;
	workId?: number;
	projectId: number;
	type?: ProjectIssueType;
	disabled: boolean;
}>) {
	return (
		<WithEmptyScreen
			action={
				!disabled ? (
					<div className="flex gap-3">
						<CreateProjectIssueButton
							workId={workId}
							projectId={projectId}
							type={ProjectIssueType.Defect}
						/>
						<CreateProjectIssueButton
							workId={workId}
							projectId={projectId}
							type={ProjectIssueType.Directive}
						/>
					</div>
				) : null
			}
			cover={<Template width={illustrationWidth} height={illustrationHeight} />}
			title={title || 'Пока что здесь ничего нет'}
			description={description}
			isEmpty={isEmpty}
			className={cn('bg-white!', className)}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}
