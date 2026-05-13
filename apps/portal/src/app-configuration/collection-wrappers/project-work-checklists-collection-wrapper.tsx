import type { PropsWithChildren } from 'react';

import { Template } from '@gravity-ui/illustrations';
import { cn } from '@manage-easy/cn';

import { CreateButton } from '@/components/ui/create-button';
import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { useCreateProjectWorkChecklistItem } from '@manage-easy/sdk/hooks/projectWorkChecklistItems';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useQueryClient } from '@tanstack/react-query';

export function ProjectWorkChecklistsCollectionWrapper({
	children,
	isEmpty,
	borderNone,
	className,
	illustrationHeight = 250,
	illustrationWidth,
	description = 'Добавьте чек-лист, чтобы начать работу',
	projectId,
	workId,
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string;

	projectId: number;
	workId: number;
}>) {
	const queryClient = useQueryClient();
	const { mutateAsync: createChecklistItem } =
		useCreateProjectWorkChecklistItem({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
				},
			},
		});
	return (
		<WithEmptyScreen
			action={
				<CreateButton
					onClick={() =>
						createChecklistItem({
							workId,
							data: { title: 'Новый пункт чек-листа' },
						})
					}
				>
					Добавить чек-лист
				</CreateButton>
			}
			cover={<Template width={illustrationWidth} height={illustrationHeight} />}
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
