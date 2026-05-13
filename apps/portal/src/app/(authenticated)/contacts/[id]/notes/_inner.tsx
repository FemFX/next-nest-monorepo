'use client';

import { Suspense, useState } from 'react';

import { Button, Divider, Text } from '@gravity-ui/uikit';
import {
	useGetContact,
	useUpdateContact,
} from '@manage-easy/sdk/hooks/contacts';
import dynamic from 'next/dynamic';

const MarkdownEditor = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);
const MarkdownPreview = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownPreview),
);

export function NotesTab({
	contactId,
}: {
	contactId: number;
}) {
	const { data: notes } = useGetContact(contactId, {
		query: {
			select: (data) => data.notes,
		},
	});

	return <NotesTabInner description={notes ?? ''} contactId={contactId} />;
}

function NotesTabInner({
	description,
	contactId,
}: {
	description: string;
	contactId: number;
}) {
	const [isEditing, setIsEditing] = useState(false);

	if (isEditing) {
		return (
			<NotesTabEditor
				onClose={() => {
					setIsEditing(false);
				}}
				contactId={contactId}
				initialDescription={description}
			/>
		);
	}

	if (!description) {
		return (
			<div
				onClick={() => setIsEditing(true)}
				onKeyDown={() => setIsEditing(true)}
				className="duration-[0.3s] ease-[ease] h-full cursor-pointer rounded-lg px-1 transition-[background] hover:bg-[var(--g-color-base-generic)]"
			>
				<Text variant="body-2" color="secondary">
					Добавьте описание к контакту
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

function NotesTabEditor({
	initialDescription,
	contactId,
	onClose,
}: {
	initialDescription: string;
	contactId: number;
	onClose: () => void;
}) {
	const [value, setValue] = useState<string>(initialDescription);

	const { mutateAsync: updateContact, isPending } = useUpdateContact();

	return (
		<form
			onSubmit={async (e) => {
				e.preventDefault();
				await updateContact({ id: contactId, data: { notes: value } }).then(
					onClose,
				);
			}}
			onReset={(e) => {
				e.preventDefault();
				setValue(initialDescription);
				onClose();
			}}
		>
			<Suspense>
				<MarkdownEditor defaultValue={value} onChange={setValue} />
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
