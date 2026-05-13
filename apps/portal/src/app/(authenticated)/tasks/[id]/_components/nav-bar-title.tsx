import { type RefObject, useEffect, useRef, useState } from 'react';

import { Text, useOutsideClick } from '@gravity-ui/uikit';
import { useUpdateTask } from '@manage-easy/sdk/hooks/tasks';

export function TaskNavBarTitle({
	taskId,
	taskTitle: initialTitle,
}: {
	taskTitle: string;
	taskId: number;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const spanRef = useRef<HTMLSpanElement>(null);
	const [isEditing, setIsEditing] = useState(false);
	const [title, setTitle] = useState(initialTitle);

	const { mutateAsync: updateTask } = useUpdateTask({
		mutation: {
			onSuccess: () => {
				close();
			},
		},
	});
	// const { mutateAsync: updateTask } = api.tasks.update.useMutation({
	//   onSuccess: async () => {
	//     await utils.tasks.getAll.invalidate();
	//     await utils.tasks.getOne.invalidate({ id: taskId });
	//     close();
	//     successToast('tasks-update-success', 'Задача успешно обновлена');
	//   },
	//   onError: () => {
	//     successToast('tasks-update-error', 'Не удалось обновить задачу');
	//   },
	// });

	useOutsideClick({
		ref: ref as RefObject<HTMLDivElement>,
		handler: async () => {
			setIsEditing(false);
			await updateTask({
				id: taskId,
				data: { title },
			});
		},
	});

	useEffect(() => {
		if (isEditing && spanRef.current && inputRef.current) {
			inputRef.current.style.width = `${spanRef.current.offsetWidth}px`;
		}
	}, [isEditing]);

	if (isEditing) {
		return (
			<div className="w-full" ref={ref}>
				<form
					className="w-full"
					onSubmit={async (e) => {
						e.preventDefault();
						setIsEditing(false);
						await updateTask({ id: taskId, data: { title } });
					}}
				>
					<input
						ref={inputRef}
						// biome-ignore lint: reason
						autoFocus
						className="g-text g-text_variant_header-2 w-full! border-none outline-hidden"
						placeholder="Введите название"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
					/>

					<span
						ref={spanRef}
						className="g-text g-text_variant_header-2 pointer-events-none fixed z-[-1] whitespace-pre opacity-0"
					>
						{!title ? 'Введите название' : title}
					</span>
				</form>
			</div>
		);
	}

	return (
		<div
			onClick={() => setIsEditing(true)}
			onKeyDown={() => setIsEditing(true)}
		>
			<Text color={!title ? 'misc' : undefined} variant="header-2">
				{!title ? 'Введите название' : title}
			</Text>
		</div>
	);
}
