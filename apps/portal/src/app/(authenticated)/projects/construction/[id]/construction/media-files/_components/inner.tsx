'use client';

import {
	Card,
	Divider,
	DropdownMenu,
	Select,
	Text,
	useMobile,
} from '@gravity-ui/uikit';
import { Show } from '@manage-easy/gravity-ui-extended';
import { useGetProjectMedia } from '@manage-easy/sdk/hooks/projectMedia';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { useGetProjectStageOptions } from '@manage-easy/sdk/hooks/projectsStages';
import { useGetProjectWorkOptions } from '@manage-easy/sdk/hooks/projectsWorks';
import { PathMediableEntity } from '@manage-easy/sdk/types';
import { useCallback, useState } from 'react';
import {
	ProjectPhotosWidgetRight,
	ProjectPhotosWidgetUploadButton,
} from '../../../(dashboard)/_components/project-photos';

type EntityType = 'stage' | 'work';

export const ProjectConstructionMediaFilesPageInner = ({
	projectId,
}: { projectId: number }) => {
	const isMobile = useMobile();
	const { data: project } = useGetProject(projectId, {
		query: {
			select: (data) => ({
				mediaFilesFolderId: data.mediaFilesFolderId,
			}),
		},
	});

	const [activeId, setActiveId] = useState<number | undefined>(undefined);
	const [activeType, setActiveType] = useState<EntityType | undefined>(
		undefined,
	);
	const {
		data: media,
		isLoading,
		refetch,
	} = useGetProjectMedia(
		{
			projectId,
			entityId: activeId ?? undefined,
			entityType:
				activeType === 'work'
					? PathMediableEntity.works
					: activeType === 'stage'
						? PathMediableEntity.stages
						: undefined,
			stageWithWorks: activeType === 'stage',
		},
		{
			query: {
				placeholderData: (prev) => prev,
				refetchOnMount: true,
			},
		},
	);
	const [stageId, setStageId] = useState<number | undefined>(undefined);
	const [workId, setWorkId] = useState<number | undefined>(undefined);
	const { data: stageOptions } = useGetProjectStageOptions({
		projectId,
	});
	const { data: workOptions } = useGetProjectWorkOptions({
		projectId,
		stageId,
	});
	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	const handleChange = useCallback(
		(id: number, type: EntityType | 'all') => {
			if (type === 'all') {
				setActiveId(undefined);
				setActiveType(undefined);
			} else {
				setActiveId(id);
				setActiveType(type);
			}
		},
		[setActiveId, setActiveType],
	);
	return (
		<div className="size-full flex flex-col gap-[16px]">
			<Card view="raised" className="py-[16px]">
				<div className="flex items-center justify-between gap-3 px-[20px]">
					<div className="flex items-center gap-2 py-[5px]">
						<Text className="hidden sm:block" variant="subheader-3">
							Фото и видео
						</Text>
						<Select
							placeholder="Выберите этап"
							filterable
							hasClear={stageId !== undefined}
							options={[
								{ value: 'all', content: 'Все' },
								...(stageOptions ?? []),
							]}
							value={stageId ? [stageId.toString()] : ['all']}
							onUpdate={(e) => {
								if (!e[0]) {
									handleChange(Number(e[0]), 'all');
									setStageId(undefined);
									return;
								}
								handleChange(Number(e[0]), e[0] === 'all' ? 'all' : 'stage');
								setWorkId(undefined);
								setStageId(e[0] && e[0] !== 'all' ? Number(e[0]) : undefined);
							}}
						/>
						<Show when={stageId}>
							/
							<Select
								placeholder="Выберите работу"
								disabled={!stageId}
								filterable
								hasClear={!!stageId && workId !== undefined}
								options={[
									{ value: 'all', content: 'Все' },
									...(workOptions ?? []),
								]}
								value={
									stageId ? (workId ? [workId.toString()] : ['all']) : undefined
								}
								onUpdate={(e) => {
									if (!e[0] && stageId) {
										handleChange(stageId, 'stage');
										setWorkId(undefined);
										refetch();
										return;
									}
									handleChange(
										e[0] === 'all' ? (stageId as number) : Number(e[0]),
										e[0] === 'all' ? 'stage' : 'work',
									);
									setWorkId(e[0] && e[0] !== 'all' ? Number(e[0]) : undefined);
									refetch();
								}}
							/>
						</Show>
					</div>
					{activeId &&
						activeType &&
						(isMobile ? (
							<DropdownMenu>
								<DropdownMenu.Item>
									<ProjectPhotosWidgetUploadButton
										folderId={project?.mediaFilesFolderId}
										activeId={activeId}
										activeType={activeType}
										size="l"
									/>
								</DropdownMenu.Item>
							</DropdownMenu>
						) : (
							<ProjectPhotosWidgetUploadButton
								folderId={project?.mediaFilesFolderId}
								activeId={activeId}
								activeType={activeType}
								size="l"
							/>
						))}
				</div>
			</Card>
			<Card view="raised" className="flex h-full overflow-hidden">
				<div className="size-full flex">
					<Divider orientation="vertical" />
					<ProjectPhotosWidgetRight
						activeType={activeType}
						projectId={projectId}
						activeId={activeId}
						media={media}
						isLoading={isLoading}
						wide={false}
					/>
				</div>
			</Card>
		</div>
	);
};
