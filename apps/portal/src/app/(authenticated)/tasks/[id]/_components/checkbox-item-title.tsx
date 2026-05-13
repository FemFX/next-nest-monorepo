import { type RefObject, useEffect, useRef, useState } from 'react';

import { Text, useOutsideClick } from '@gravity-ui/uikit';
import { useUpdateChecklistItem } from '@manage-easy/sdk/hooks/taskChecklistItems';

export function CheckboxItemTitle({
	id,
	title: initialTitle,
}: {
	id: number;
	title: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const spanRef = useRef<HTMLSpanElement>(null);
	const [isEditing, setIsEditing] = useState(false);
	const [title, setTitle] = useState(initialTitle);

	const { mutateAsync: updateCheckListItem } = useUpdateChecklistItem();

	useOutsideClick({
		ref: ref as RefObject<HTMLDivElement>,
		handler: async () => {
			setIsEditing(false);
			await updateCheckListItem({
				id,
				data: { title },
			});
		},
	});

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		if (isEditing && spanRef.current && inputRef.current) {
			inputRef.current.style.width = `${spanRef.current.offsetWidth}px`;
		}
	}, [isEditing, title]);

	if (isEditing) {
		return (
			<div ref={ref}>
				<form
					onSubmit={async (e) => {
						e.preventDefault();
						setIsEditing(false);
						await updateCheckListItem({
							id,
							data: { title },
						});
					}}
				>
					<input
						ref={inputRef}
						// biome-ignore lint: reason
						autoFocus
						className="border-none outline-hidden"
						placeholder="Введите название"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
					/>

					<span
						ref={spanRef}
						className="pointer-events-none fixed z-[-1] whitespace-pre opacity-0"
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
			<Text className="font-bold!" color={!title ? 'misc' : undefined}>
				{!title ? 'Введите название' : title}
			</Text>
		</div>
	);
}
