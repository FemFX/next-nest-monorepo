'use client';

import { Suspense, useState } from 'react';

import { Button, Divider, Text } from '@gravity-ui/uikit';

import {
	useGetArchitecturalProject,
	useUpdateArchitecturalProject,
} from '@manage-easy/sdk/hooks/architecturalProjects';
import { SingleWidget } from '@manage-easy/ui';
import dynamic from 'next/dynamic';

const MarkdownEditor = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);
const MarkdownPreview = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownPreview),
);

export function ArchitecturalProjectNotesWidget({
	projectId,
	className,
}: {
	projectId: number;
	className?: string;
}) {
	return (
		<SingleWidget title="Внутренняя информация о проекте" className={className}>
			<div className="px-[20px] py-[16px]">
				<ProjectNotesWidgetInner projectId={projectId} />
			</div>
		</SingleWidget>
	);
}

export function ProjectNotesWidgetInner({
	projectId,
}: {
	projectId: number;
}) {
	const { data } = useGetArchitecturalProject(projectId);
	const [value, setValue] = useState<string>(data?.notes ?? '');
	const [isEditing, setIsEditing] = useState(false);

	const { mutateAsync: updateProject, isPending } =
		useUpdateArchitecturalProject();

	if (isEditing) {
		return (
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					await updateProject({
						id: projectId,
						data: { notes: value },
					}).then(() => {
						setIsEditing(false);
					});
				}}
				onReset={(e) => {
					e.preventDefault();
					setValue(data?.notes ?? '');
					setIsEditing(false);
				}}
			>
				<Suspense>
					<MarkdownEditor
						defaultValue={data?.notes ?? ''}
						onChange={setValue}
					/>
				</Suspense>
				<div className="flex flex-col gap-4">
					<Divider />
					<div className="flex items-center gap-4">
						<Button view="flat" type="reset" loading={isPending}>
							Отменить
						</Button>
						<Button view="action" type="submit" loading={isPending}>
							Сохранить
						</Button>
					</div>
					<Divider />
				</div>
			</form>
		);
	}

	if (!data?.notes) {
		return (
			<div
				onClick={() => setIsEditing(true)}
				onKeyDown={() => setIsEditing(true)}
				className="duration-[0.3s] ease-[ease] h-full cursor-pointer rounded-lg px-1 transition-[background] hover:bg-[var(--g-color-base-generic)]"
			>
				<Text variant="body-2" color="secondary">
					Добавьте описание проекта
				</Text>
			</div>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<div
			onClick={() => setIsEditing(true)}
			className="duration-[0.3s] ease-[ease] cursor-pointer rounded-lg px-1 transition-[background] hover:bg-[var(--g-color-base-generic)]"
		>
			<Suspense>
				<MarkdownPreview value={data?.notes ?? ''} />
			</Suspense>
		</div>
	);
}
