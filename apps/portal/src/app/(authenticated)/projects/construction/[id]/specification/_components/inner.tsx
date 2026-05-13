'use client';

import { AddSpecificationLineButton } from '@/app/(authenticated)/projects/construction/[id]/specification/_components/add-button';
import { useUser } from '@/components/providers/session.provider';
import {
	DndContext,
	DragEndEvent,
	KeyboardSensor,
	PointerSensor,
	closestCenter,
	useSensor,
	useSensors,
} from '@dnd-kit/core';
import {
	SortableContext,
	arrayMove,
	sortableKeyboardCoordinates,
	verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
	Divider,
	DropdownMenu,
	SegmentedRadioGroup,
	Text,
	useMobile,
} from '@gravity-ui/uikit';
import { For } from '@manage-easy/gravity-ui-extended';
import {
	useGetProjectSpecificationLines,
	useReorderProjectSpecificationLines,
} from '@manage-easy/sdk/hooks/projectSpecificationLines';
import { useGetProjectSpecificationSections } from '@manage-easy/sdk/hooks/projectSpecificationSections';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import {
	ProjectAgreementOnSpecificationLineAction,
	ProjectStatus,
} from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { useQueryClient } from '@tanstack/react-query';
import { Fragment, useEffect, useRef, useState } from 'react';
import { AddSpecificationsLineButton } from './add-button-bulk';
import { AddSpecificationSectionButton } from './add-section-button';
import { SortableSpecificationLine } from './specification-line';
// import { AddSpecificationSectionButton } from './add-section-button';

export type Line = {
	id?: number;
	value: string;
	action?: ProjectAgreementOnSpecificationLineAction;
	status?: 'added' | 'deleted' | 'updated';
	lineId?: number;
	sectionId?: number;
	type: 'section' | 'line';
};

export function ProjectSpecificationInnerPage({
	projectId,
}: { projectId: number }) {
	const [forceEdit, setForceEdit] = useState(false);
	const user = useUser();
	const { data: projectStatus } = useGetProject(projectId, {
		query: { select: (data) => data.status },
	});
	const isMobile = useMobile();
	return (
		<>
			<div className="flex items-center justify-between gap-2">
				<Text variant="header-1">Техническое задание</Text>
				{user.isAdmin &&
				projectStatus &&
				projectStatus !== ProjectStatus.Draft &&
				isMobile ? (
					<DropdownMenu
						size="m"
						items={[
							{ action: () => setForceEdit(false), text: 'Только чтение' },
							{
								action: () => setForceEdit(true),
								text: 'Небезопасное редактирование',
							},
						]}
					/>
				) : (
					<SegmentedRadioGroup
						size="m"
						name="forceEdit"
						onUpdate={(value) => setForceEdit(value === 'true')}
						value={forceEdit ? 'true' : 'false'}
						options={[
							{ value: 'false', content: 'Только чтение' },
							{ value: 'true', content: 'Небезопасное редактирование' },
						]}
					/>
				)}
			</div>
			{forceEdit ? (
				<ForceEditList projectId={projectId} />
			) : (
				<List projectStatus={projectStatus} projectId={projectId} />
			)}
			{(projectStatus === 'Draft' || forceEdit) && (
				<div className="mt-2 flex items-center gap-3 overflow-x-auto overflow-y-hidden py-1.5 sm:overflow-hidden sm:py-0">
					<AddSpecificationLineButton projectId={projectId} />
					<AddSpecificationsLineButton projectId={projectId} />
					<AddSpecificationSectionButton projectId={projectId} />
				</div>
			)}
		</>
	);
}

function List({
	projectId,
	projectStatus,
}: { projectId: number; projectStatus?: ProjectStatus }) {
	const user = useUser();
	const queryClient = useQueryClient();
	const { data: specLines } = useGetProjectSpecificationLines(projectId, {
		query: { refetchOnMount: true },
	});
	const { data: sections } = useGetProjectSpecificationSections(projectId, {
		query: { refetchOnMount: true },
	});
	const { mutateAsync: reorder } = useReorderProjectSpecificationLines({
		// mutation: {
		// 	onSuccess: async () => {
		// 		await queryClient.invalidateQueries({
		// 			queryKey: getProjectSpecificationSectionsQueryKey(projectId),
		// 		});
		// 		await queryClient.invalidateQueries({
		// 			queryKey: getProjectSpecificationLinesQueryKey(projectId),
		// 		});
		// 	},
		// },
	});

	const [lines, setLines] = useState<Line[]>(
		[
			...(sections ?? []).map((section) => ({
				...section,
				sectionId: section.id,
				type: 'section' as const,
			})),
			...(specLines ?? []).map((line) => ({
				...line,
				lineId: line.id,
				type: 'line' as const,
			})),
		].sort((a, b) => a.order - b.order),
	);
	const inputsRefs = useRef<HTMLInputElement[]>([]);

	useEffect(() => {
		if (specLines && sections) {
			// @ts-ignore
			setLines(
				[
					...sections.map((section) => ({
						...section,
						sectionId: section.id,
						type: 'section' as const,
					})),
					...specLines.map((line) => ({
						...line,
						lineId: line.id,
						type: 'line' as const,
					})),
				].sort((a, b) => a.order - b.order),
			);
		}
	}, [specLines, sections]);

	const focusNext = (currentIndex: number) => {
		if (currentIndex < lines.length - 1) {
			requestAnimationFrame(() => {
				inputsRefs.current[currentIndex + 1]?.focus();
			});
		}
	};
	const focusPrev = (currentIndex: number) => {
		if (currentIndex > 0) {
			requestAnimationFrame(() => {
				inputsRefs.current[currentIndex - 1]?.focus();
			});
		}
	};

	const sensors = useSensors(
		useSensor(PointerSensor),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates,
		}),
	);

	if (!lines) return null;

	async function handleDragEnd(event: DragEndEvent) {
		const { active, over } = event;
		if (!over || active.id === over.id) return;

		const oldIndex = lines.findIndex((item) =>
			item.lineId
				? `line-${item.lineId}` === active.id
				: `section-${item.sectionId}` === active.id,
		);
		const newIndex = lines.findIndex((item) =>
			item.lineId
				? `line-${item.lineId}` === over.id
				: `section-${item.sectionId}` === over.id,
		);

		if (oldIndex === -1 || newIndex === -1) return;

		const newLines = arrayMove(lines, oldIndex, newIndex);
		setLines(newLines);

		await reorder({
			projectId,
			data: newLines.map((item, i) => ({
				lineId: item.type === 'line' ? item.lineId : undefined,
				sectionId: item.type === 'section' ? item.sectionId : undefined,
				order: i,
			})),
		});
	}

	return (
		<ScrollArea>
			<DndContext
				sensors={sensors}
				onDragEnd={handleDragEnd}
				collisionDetection={closestCenter}
			>
				<SortableContext
					items={(lines as Line[]).map((item) =>
						item.lineId ? `line-${item.lineId}` : `section-${item.sectionId}`,
					)}
					strategy={verticalListSortingStrategy}
				>
					{specLines && projectStatus && (
						<For each={prepareLines(lines)}>
							{(line, i) => (
								<Fragment
									key={
										line.lineId
											? `line-${line.lineId}`
											: `section-${line.sectionId}`
									}
								>
									<SortableSpecificationLine
										projectId={projectId}
										n={line.n}
										index={i}
										focusNext={focusNext}
										focusPrev={focusPrev}
										inputsRefs={inputsRefs}
										projectStatus={projectStatus}
										// @ts-ignore
										line={line}
										isSection={!!line.sectionId}
										id={
											line.lineId
												? `line-${line.lineId}`
												: `section-${line.sectionId}`
										}
									/>
									{i !== lines.length - 1 && <Divider />}
								</Fragment>
							)}
						</For>
					)}
				</SortableContext>
			</DndContext>
		</ScrollArea>
	);
}

function ForceEditList({ projectId }: { projectId: number }) {
	const { data: specLines } = useGetProjectSpecificationLines(projectId, {
		query: { refetchOnMount: true },
	});
	const { data: sections } = useGetProjectSpecificationSections(projectId, {
		query: { refetchOnMount: true },
	});
	const { mutateAsync: reorder } = useReorderProjectSpecificationLines();

	const [lines, setLines] = useState<Line[]>(
		[
			...(sections ?? []).map((section) => ({
				...section,
				sectionId: section.id,
				type: 'section' as const,
			})),
			...(specLines ?? []).map((line) => ({
				...line,
				lineId: line.id,
				type: 'line' as const,
			})),
		].sort((a, b) => a.order - b.order),
	);
	const inputsRefs = useRef<HTMLInputElement[]>([]);

	useEffect(() => {
		if (specLines && sections) {
			// @ts-ignore
			setLines(
				[
					...sections.map((section) => ({
						...section,
						sectionId: section.id,
						type: 'section' as const,
					})),
					...specLines.map((line) => ({
						...line,
						lineId: line.id,
						type: 'line' as const,
					})),
				].sort((a, b) => a.order - b.order),
			);
		}
	}, [specLines, sections]);

	const focusNext = (currentIndex: number) => {
		if (currentIndex < lines.length - 1) {
			requestAnimationFrame(() => {
				inputsRefs.current[currentIndex + 1]?.focus();
			});
		}
	};
	const focusPrev = (currentIndex: number) => {
		if (currentIndex > 0) {
			requestAnimationFrame(() => {
				inputsRefs.current[currentIndex - 1]?.focus();
			});
		}
	};

	const sensors = useSensors(
		useSensor(PointerSensor),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates,
		}),
	);

	if (!lines) return null;

	async function handleDragEnd(event: DragEndEvent) {
		const { active, over } = event;
		if (!over || active.id === over.id) return;

		const oldIndex = lines.findIndex((item) =>
			item.lineId
				? `line-${item.lineId}` === active.id
				: `section-${item.sectionId}` === active.id,
		);
		const newIndex = lines.findIndex((item) =>
			item.lineId
				? `line-${item.lineId}` === over.id
				: `section-${item.sectionId}` === over.id,
		);

		if (oldIndex === -1 || newIndex === -1) return;

		const newLines = arrayMove(lines, oldIndex, newIndex);
		setLines(newLines);

		try {
			await reorder({
				projectId,
				data: newLines.map((item, i) => ({
					lineId: item.type === 'line' ? item.lineId : undefined,
					sectionId: item.type === 'section' ? item.sectionId : undefined,
					order: i,
				})),
			});
		} catch (error) {
			setLines(lines);
		}
	}

	return (
		<ScrollArea>
			<DndContext
				sensors={sensors}
				onDragEnd={handleDragEnd}
				collisionDetection={closestCenter}
			>
				<SortableContext
					items={(lines as Line[]).map((item) =>
						item.lineId ? `line-${item.lineId}` : `section-${item.sectionId}`,
					)}
					strategy={verticalListSortingStrategy}
				>
					{specLines && (
						<For each={prepareLines(lines)}>
							{(line, i) => (
								<Fragment
									key={
										line.lineId
											? `line-${line.lineId}`
											: `section-${line.sectionId}`
									}
								>
									<SortableSpecificationLine
										projectId={projectId}
										n={line.n}
										index={i}
										focusNext={focusNext}
										focusPrev={focusPrev}
										inputsRefs={inputsRefs}
										// @ts-ignore
										line={line}
										isSection={!!line.sectionId}
										id={
											line.lineId
												? `line-${line.lineId}`
												: `section-${line.sectionId}`
										}
										forceEdit
									/>
									{i !== lines.length - 1 && <Divider />}
								</Fragment>
							)}
						</For>
					)}
				</SortableContext>
			</DndContext>
		</ScrollArea>
	);
}

function prepareLines(lines: Line[]) {
	let sectionNumber = 0;
	let lineNumber = 0;

	return lines.map((line) => {
		if (line.type === 'section') {
			sectionNumber++;
			lineNumber = 0;
			return {
				...line,
				n: `${sectionNumber}`,
			};
		}

		lineNumber++;
		return {
			...line,
			n: `${sectionNumber}.${lineNumber}`,
		};
	});
}
