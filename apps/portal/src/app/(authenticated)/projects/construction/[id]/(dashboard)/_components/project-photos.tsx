'use client';

import { useCallback, useMemo, useRef, useState } from 'react';

import { Folder } from '@gravity-ui/illustrations';
import { ActionsPanel, Divider, Text, useMobile } from '@gravity-ui/uikit';
import {
	unstable_ListItemView as ListItemView,
	unstable_TreeList as TreeList,
	unstable_useList as useList,
} from '@gravity-ui/uikit/unstable';
import { useGetProjectStages } from '@manage-easy/sdk/hooks/projectsStages';
import {
	PathMediableEntity,
	ProjectMediaEntity,
	type ProjectStageEntity,
} from '@manage-easy/sdk/types';
import { ScrollArea, Show } from '@manage-easy/ui';
import { SingleWidget } from '@manage-easy/ui';
import { formatFileSize } from '@manage-easy/utils';

import { FileCard } from '@/components/(storage)/file-card';
import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { FileType } from '@/lib/file-type';

import { UploadProjectMediaButton } from '@/app-configuration/buttons/upload-media-button';
import { WorksCollectionWrapper } from '@/app-configuration/collection-wrappers/works-collection-wrapper';
import { CreateManyMediaFileModal } from '@/app-configuration/modals/create-many-media-file';
import { StorageSelectedItem } from '@/app/(authenticated)/storage/_v2/inner/grid';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import NiceModal from '@ebay/nice-modal-react';
import { cn } from '@manage-easy/cn';
import { useGetProjectMedia } from '@manage-easy/sdk/hooks/projectMedia';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import Selecto from 'react-selecto';

type EntityType = 'stage' | 'work';

export function ProjectsPhotosWidget({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { data: project } = useGetProject(projectId, {
		query: {
			select: (data) => ({
				mediaFilesFolderId: data.mediaFilesFolderId,
			}),
		},
	});
	const { data } = useGetProjectStages(projectId, {
		query: {
			select: (data) =>
				data.map((stage) => ({
					id: stage.id,
					title: stage.title,
					works: stage.works.map((work) => ({
						id: work.id,
						title: work.title,
					})),
				})),
		},
	});

	const [activeId, setActiveId] = useState<number | undefined>(undefined);
	const [activeType, setActiveType] = useState<EntityType | undefined>(
		undefined,
	);
	const { data: media, isLoading } = useGetProjectMedia({
		projectId,
		entityId: activeId ?? undefined,
		entityType:
			activeType === 'work'
				? PathMediableEntity.works
				: activeType === 'stage'
					? PathMediableEntity.stages
					: undefined,
		stageWithWorks: activeType === 'stage',
	});

	return (
		<SingleWidget
			className={className}
			title="Фотографии строительства"
			actions={
				activeId && activeType ? (
					<ProjectPhotosWidgetUploadButton
						folderId={project?.mediaFilesFolderId}
						activeId={activeId}
						activeType={activeType}
					/>
				) : null
			}
		>
			<div className="flex h-[400px]">
				<ProjectPhotosWidgetLeft
					projectId={projectId}
					activeId={activeId}
					activeType={activeType}
					setActiveId={setActiveId}
					setActiveType={setActiveType}
					stages={data ?? []}
				/>
				<ProjectPhotosWidgetRight
					activeType={activeType}
					projectId={projectId}
					activeId={activeId}
					media={media}
					isLoading={isLoading}
				/>
			</div>
		</SingleWidget>
	);
}

export function ProjectPhotosWidgetUploadButton({
	folderId,
	activeId,
	activeType,
	size,
}: {
	folderId: number | undefined;
	activeId: number | undefined;
	activeType: EntityType | undefined;
	size?: 'l';
}) {
	if (!activeId) return null;
	return (
		<UploadProjectMediaButton
			entityId={activeId}
			entityType={
				activeType === 'work'
					? PathMediableEntity.works
					: PathMediableEntity.stages
			}
			folderId={folderId}
			size={size === 'l' ? 'l' : 'm'}
			options={{
				accept: {
					'image/*': [],
				},
			}}
		/>
	);
}

export function ProjectPhotosWidgetLeft({
	projectId,
	activeId,
	setActiveId,
	setActiveType,
	stages,
	activeType,
}: {
	projectId: number;
	activeId: number | undefined;
	activeType: EntityType | undefined;
	setActiveId: (activeId: number | undefined) => void;
	setActiveType: (activeType: EntityType | undefined) => void;
	stages: (Pick<ProjectStageEntity, 'id' | 'title'> & {
		works: Pick<ProjectStageEntity['works'][number], 'id' | 'title'>[];
	})[];
}) {
	const items = useMemo(() => toItems(stages, activeId), [activeId, stages]);

	// const findStageByWorkId = useCallback(
	// 	(workId: number) =>
	// 		stages.find((stage) => stage.works.some((work) => work.id === workId)),
	// 	[stages],
	// );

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
		<Sidebar
			projectId={projectId}
			items={items}
			onChange={handleChange}
			activeId={activeId}
			activeType={activeType}
		/>
	);
}

export function ProjectPhotosWidgetRight({
	activeId,
	projectId,
	activeType,
	media,
	isLoading,
	wide,
}: {
	activeId: number | undefined;
	projectId: number;
	activeType: EntityType | undefined;
	media?: ProjectMediaEntity[];
	isLoading: boolean;
	wide?: boolean;
}) {
	return (
		<WithEmptyScreen
			action={null}
			cover={<Folder width={250} height={250} />}
			description="Загрузите фотографии"
			title="Пока что здесь ничего нет"
			isEmpty={isLoading}
			borderNone={true}
		>
			<FolderFiles
				projectId={projectId}
				activeId={activeId}
				activeType={activeType}
				media={media}
				isLoading={isLoading}
				wide={wide}
				// folderId={activeStageFolderId}
			/>
		</WithEmptyScreen>
	);
}

function Sidebar({
	items,
	onChange,
	projectId,
	activeId,
	activeType,
}: {
	items: ReturnType<typeof toItems>;
	onChange: (id: number, type: EntityType | 'all') => void;
	projectId: number;
	activeId?: number;
	activeType?: EntityType;
}) {
	const initialExpandedState = useMemo(() => {
		const firstStageId = items.length > 0 ? items[0].id : null;
		return firstStageId ? { [firstStageId]: true } : {};
	}, [items]);

	const list = useList({
		items,
		defaultExpandedState: 'closed',
		initialState: {
			expandedById: initialExpandedState,
		},
	});

	return (
		<div className="flex h-full w-[400px] flex-col gap-[12px] p-[12px] pr-0">
			<WorksCollectionWrapper
				className="flex flex-col"
				isEmpty={items.length === 0}
				projectId={projectId}
				illustrationWidth={150}
				illustrationHeight={150}
				borderNone
			>
				<button
					className="cursor-pointer"
					onClick={() => {
						onChange(1, 'all');
					}}
					type="button"
				>
					<div
						className={cn(
							'g-list-item-view g-list-item-view_activeOnHover g-list-item-view_radius_l g-list-item-view_size_l g-list-item-view_clickable g-s__px_2',
							{
								'g-list-item-view_active g-list-item-view_selected ': !activeId,
							},
						)}
						style={{ minHeight: ' var(--g-list-item-height, 34px);' }}
					>
						<div className="g-box g-flex ml-6 h-[34px] cursor-pointer items-center">
							<Text className="font-semibold!" variant="body-1">
								Все
							</Text>
						</div>
					</div>
				</button>
				<Divider />
				<TreeList
					list={list}
					size="l"
					mapItemDataToContentProps={(e) => ({ title: e.title })}
					renderItem={(e) => (
						<ListItemView
							{...e.props}
							selected={
								(`w-${activeId}` === e.data.id && activeType === 'work') ||
								(`s-${activeId}` === e.data.id && activeType === 'stage')
							}
							onClick={(ev) => {
								e.props.onClick?.(ev);
								if (e.data.id.startsWith('w-') || e.data.id.startsWith('s-')) {
									onChange(
										Number(e.data.id.split('-')[1]),
										e.data.id.startsWith('w-') ? 'work' : 'stage',
									);
								}
							}}
						/>
					)}
				/>
			</WorksCollectionWrapper>
			<Divider orientation="vertical" />
		</div>
	);
}

function FolderFiles({
	folderId,
	activeId,
	projectId,
	activeType,
	media,
	isLoading,
	wide = true,
}: {
	activeId?: number;
	folderId?: number;
	projectId: number;
	activeType?: EntityType;
	media?: ProjectMediaEntity[];
	isLoading: boolean;
	wide?: boolean;
}) {
	const isMobile = useMobile();
	const files = (media ?? [])?.flatMap((item) => item.file);
	const containerRef = useRef<HTMLDivElement>(null);
	const actionPanelRef = useRef(null);
	const [selectedItems, setSelectedItems] = useState<Set<StorageSelectedItem>>(
		new Set(),
	);

	return (
		<WithEmptyScreen
			className="size-full"
			action={
				activeId && activeType ? (
					<ProjectPhotosWidgetUploadButton
						folderId={folderId}
						activeId={activeId}
						activeType={activeType}
					/>
				) : null
			}
			cover={<Folder width={150} height={150} />}
			description="Загрузите фотографии"
			title="Пока что здесь ничего нет"
			isEmpty={!isLoading && files?.length === 0}
			borderNone={true}
		>
			<div className="size-full relative">
				<ScrollArea type="always" className="size-full">
					<div
						ref={containerRef}
						className={cn(
							'size-full relative grid gap-2 px-[20px] py-[12px]',
							wide ? 'sm:grid-cols-4' : 'sm:grid-cols-3',
						)}
					>
						{files?.map((file) => (
							<div key={file.id} data-id={file.id} className="storage-item">
								<FileCard
									// actions={[
									// 	{
									// 		text: file.isPublic ? 'Скрыть' : 'Показать',
									// 		action: () =>
									// 			NiceModal.show(ChangeFileVisibilityDialog, {
									// 				file,
									// 				stageId: activeStageId,
									// 			}),
									// 	},
									// ]}
									selected={Array.from(selectedItems).some(
										(selected) => selected.id === file.id,
									)}
									title={`${file.title}${!file.title.includes(file.object.extension) ? file.object.extension : ''}`}
									description={formatFileSize(
										BigInt(file.object.size),
										true,
										2,
									)}
									type={FileType.Image}
									src={getStorageObjectViewUrl(file.object.id)}
									createdAt={file.createdAt}
									owner={file.owner}
								/>
							</div>
						))}
					</div>
				</ScrollArea>
				{!isMobile && (
					<Selecto
						container={containerRef.current}
						rootContainer={containerRef.current}
						selectableTargets={['.storage-item']}
						hitRate={0}
						selectByClick={true}
						selectFromInside={true}
						onSelectEnd={(e) => {
							const selectedSet = new Set<StorageSelectedItem>();

							if (e.inputEvent?.target.closest('.action-panel')) {
								return;
							}

							for (const el of e.selected) {
								const id = el.getAttribute('data-id');
								if (id) {
									const file = files.find((item) => item.id === Number(id));
									if (file) {
										selectedSet.add({
											...file,
											type: 'file',
										});
									}
								}
							}

							setSelectedItems(selectedSet);
						}}
					/>
				)}
				<Show when={selectedItems.size > 0}>
					<div
						ref={actionPanelRef}
						className="absolute bottom-0 left-0 right-0 z-10 p-3"
					>
						<ActionsPanel
							className="action-panel"
							actions={[
								{
									id: 'create-media',
									dropdown: {
										item: {
											text: 'Связать',
											action: () =>
												NiceModal.show(CreateManyMediaFileModal, {
													ids: Array.from(selectedItems).map(
														(selected) => selected.id,
													),
													projectId: projectId,
													onSuccess: () => setSelectedItems(new Set()),
												}),
										},
									},
									button: {
										props: {
											children: 'Связать',
											onClick: () =>
												NiceModal.show(CreateManyMediaFileModal, {
													ids: Array.from(selectedItems).map(
														(selected) => selected.id,
													),
													projectId: projectId,
													onSuccess: () => setSelectedItems(new Set()),
												}),
										},
									},
								},
							]}
						/>
					</div>
				</Show>
			</div>
		</WithEmptyScreen>
	);
}

function toItems(
	stages: (Pick<ProjectStageEntity, 'id' | 'title'> & {
		works: Pick<ProjectStageEntity['works'][number], 'id' | 'title'>[];
	})[],
	activeId?: number,
) {
	return (stages ?? []).map(({ works, ...stage }) => ({
		id: `${stage.id}`,
		title: stage.title,
		data: { id: `${stage.id}`, title: stage.title },
		children: [
			{
				id: `s-${stage.id}`,
				title: 'Все работы',
				data: { id: `s-${stage.id}`, title: 'Все работы' },
				selected: activeId === stage.id,
			},
			...works.map((work) => ({
				id: `w-${work.id}`,
				title: work.title,
				data: {
					id: `w-${work.id}`,
					title: work.title,
					workId: work.id,
				},
				selected: activeId === work.id,
			})),
		],
	}));
}
