import { Button, Divider, Icon } from '@gravity-ui/uikit';
import { useCreateComment } from '@manage-easy/sdk/hooks/comments';
import type { CommentEntity, CommentableEntity } from '@manage-easy/sdk/types';
import {
	type Dispatch,
	type SetStateAction,
	useCallback,
	useMemo,
	useState,
} from 'react';

import {
	AttachmentPreviewCard,
	PreviewAttachment,
} from '@/components/(attachments)/attachment-preview-card';
import { UploadPreviewAttachmentButton } from '@/components/(attachments)/upload-preview-attachment-button';
import { CommentReplyCard } from '@/components/(comments)/comment-reply-card';
import { ChevronUp, PaperPlane } from '@gravity-ui/icons';
import { useDisclosure } from '@mantine/hooks';
const MarkdownEditor = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);
import { For, Show } from '@manage-easy/gravity-ui-extended';
import dynamic from 'next/dynamic';

export function CommentInput({
	entityId,
	type,
	replyTo,
	setReplyTo,
}: {
	entityId: number;
	type: CommentableEntity;
	setReplyTo: Dispatch<SetStateAction<CommentEntity | null>>;
	replyTo: CommentEntity | null;
}) {
	return (
		<>
			{replyTo && (
				<>
					<CommentReplyCard
						comment={replyTo}
						onCancel={() => setReplyTo(null)}
					/>
					<Divider />
				</>
			)}
			<CommentInputInnerWrapper
				type={type}
				entityId={entityId}
				replyTo={replyTo}
				setReplyTo={setReplyTo}
			/>
		</>
	);
}

function CommentInputInnerWrapper({
	entityId,
	type,
	replyTo,
	setReplyTo,
}: {
	entityId: number;
	type: CommentableEntity;
	setReplyTo: Dispatch<SetStateAction<CommentEntity | null>>;
	replyTo: CommentEntity | null;
}) {
	const [message, setMessage] = useState('');
	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);

	const { mutateAsync: createComment } = useCreateComment({
		mutation: {
			onSuccess: async () => {
				setMessage('');
				setAttachments([]);
				setReplyTo(null);
			},
		},
	});

	const sendMessage = useCallback(async () => {
		if (message === '' && attachments.length === 0) return;

		await createComment({
			data: {
				entityType: type,
				entityId,
				text: message,
				parentId: replyTo?.id ?? undefined,
				attachments: attachments.map((e, i) => ({
					order: i + 1,
					title: e.title,
					objectId: e.objectId,
				})),
			},
		});
	}, [message, attachments, createComment, entityId, type, replyTo?.id]);

	const [showAll, { toggle: toggleShowAll }] = useDisclosure();
	const limit = 5;

	const displayedAttachments = useMemo(
		() =>
			showAll ? attachments : limit ? attachments.slice(0, limit) : attachments,
		[showAll, attachments],
	);

	function handleRenameAttachment(id: string, newTitle: string) {
		setAttachments(
			attachments.map((attachment) =>
				attachment.id === id ? { ...attachment, title: newTitle } : attachment,
			),
		);
	}

	return (
		<form
			onSubmit={async (e) => {
				e.preventDefault();
				await sendMessage();
			}}
			className="sticky flex flex-col gap-[12px]"
		>
			<div
				onKeyDown={async (e) => {
					if (e.key === 'Enter' && !e.shiftKey) {
						e.preventDefault();
						await sendMessage();
					}
				}}
				className="flex flex-col rounded-[6px] border border-black/10 p-[8px]"
			>
				<MarkdownEditor
					className="min-h-[100px]! max-h-[300px]"
					defaultValue={message}
					onChange={setMessage}
					toolbarVisible={false}
				/>
				<Show when={attachments.length > 0}>
					<div className="grid grid-cols-12 gap-2">
						<For each={displayedAttachments}>
							{(attachment) => (
								<AttachmentPreviewCard
									key={attachment.id}
									attachment={attachment}
									onDelete={() =>
										setAttachments(
											attachments.filter((e) => e.id !== attachment.id),
										)
									}
									onRename={(newTitle) =>
										handleRenameAttachment(attachment.id, newTitle)
									}
									small
								/>
							)}
						</For>
						<Show when={displayedAttachments.length > 0}>
							<div className="flex h-full gap-2">
								{limit && (
									<Show when={attachments.length > limit}>
										<Button
											view="outlined"
											size="l"
											className="h-full! flex items-center justify-between"
											onClick={toggleShowAll}
										>
											{showAll ? (
												<Icon data={ChevronUp} />
											) : (
												`Еще +${attachments.length - limit}`
											)}
										</Button>
									</Show>
								)}
								<UploadPreviewAttachmentButton
									vertical
									onUpload={(newAttachments) =>
										setAttachments([...attachments, ...newAttachments])
									}
								/>
							</div>
						</Show>
					</div>
				</Show>
				<div className="flex items-center justify-end gap-2">
					<Show when={attachments.length === 0}>
						<UploadPreviewAttachmentButton
							hideText
							onUpload={(newAttachments) =>
								setAttachments([...attachments, ...newAttachments])
							}
						/>
					</Show>
					<Button
						type="submit"
						view="action"
						size="m"
						disabled={message === '' && attachments.length === 0}
					>
						<Icon data={PaperPlane} />
					</Button>
				</div>
			</div>
		</form>
	);
}
