'use client';

import { Suspense, useState } from 'react';

import { Button, Divider, Text } from '@gravity-ui/uikit';
import { useGetTask, useUpdateTask } from '@manage-easy/sdk/hooks/tasks';
import dynamic from 'next/dynamic';

const MarkdownEditor = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);
const MarkdownPreview = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownPreview),
);

export function TaskDescription({
	taskId,
}: {
	taskId: number;
}) {
	const { data: description } = useGetTask(taskId, {
		query: {
			select: (data) => data.description,
		},
	});

	const [isEditing, setIsEditing] = useState(false);

	if (isEditing) {
		return (
			<TaskDescriptionEditor
				taskId={taskId}
				description={description ?? ''}
				onClose={() => setIsEditing(false)}
			/>
		);
	}

	if (!description) {
		return (
			<div
				onClick={() => setIsEditing(true)}
				onKeyDown={() => setIsEditing(true)}
				className="duration-[0.3s] ease-[ease] cursor-pointer rounded-lg px-1 transition-[background] hover:bg-[var(--g-color-base-generic)]"
			>
				<Text variant="body-2" color="secondary">
					Добавьте описание задачи, чтобы исполнителю было понятно, что нужно
					сделать в рамках задачи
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
				<MarkdownPreview value={description} />
			</Suspense>
		</div>
	);
}

function TaskDescriptionEditor({
	description,
	taskId,
	onClose,
}: {
	description: string;
	taskId: number;
	onClose: () => void;
}) {
	const [value, setValue] = useState<string>(description);

	const { mutateAsync: updateTask, isPending } = useUpdateTask();

	return (
		<form
			onSubmit={async (e) => {
				e.preventDefault();
				await updateTask({ id: taskId, data: { description: value } }).then(
					onClose,
				);
			}}
			onReset={(e) => {
				e.preventDefault();
				setValue(description);
				onClose();
			}}
		>
			<Suspense>
				<MarkdownEditor defaultValue={description} onChange={setValue} />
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
