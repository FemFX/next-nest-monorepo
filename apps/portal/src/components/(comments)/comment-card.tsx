import { useEffect, useRef, useState } from 'react';

import { cn } from '@bem-react/classname';
import NiceModal from '@ebay/nice-modal-react';
import {
	ArrowDownToLine,
	ArrowShapeTurnUpLeft,
	CircleCheck,
	Ellipsis,
	Pencil,
	Pin,
	TrashBin,
} from '@gravity-ui/icons';
import {
	ActionTooltip,
	Button,
	ClipboardButton,
	DropdownMenu,
	Icon,
	Loader,
} from '@gravity-ui/uikit';
import {
	getCommentsQueryKey,
	useUpdateComment,
} from '@manage-easy/sdk/hooks/comments';
import {
	AttachmentableEntity,
	type CommentEntity,
	type CommentableEntity,
	type RecursiveCommentEntity,
} from '@manage-easy/sdk/types';
import { For, Show } from '@manage-easy/ui';
import { formatDate } from '@manage-easy/utils';
import { usePathname } from 'next/navigation';

import { UploadAttachmentButton } from '@/components/(attachments)/upload-attachment-button';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { successToast } from '@/lib/toaster';
import { downloadZip } from '@/utils/download-zip';

import { AttachmentCard } from '../(attachments)/attachment-card';
import './comment-card.scss';
import { env } from '@/lib/env';
import { dynamicComponent } from '@/utils/dynamic-component';
import { useQueryClient } from '@tanstack/react-query';
import { UserAvatar } from '../ui/user-avatar';

const PinCommentDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/pin-comment').then(
		(e) => e.PinCommentDialog,
	),
);
const DeleteCommentDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-comment').then(
		(e) => e.DeleteCommentDialog,
	),
);
const DeleteAttachmentDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-attachment').then(
		(e) => e.DeleteAttachmentDialog,
	),
);
const CreateTaskFromCommentDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/create-task-from-comment').then(
		(e) => e.CreateTaskFromCommentDialog,
	),
);
const MarkdownEditor = dynamicComponent(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);
const MarkdownPreview = dynamicComponent(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownPreview),
);

const cnComment = cn('comment');

// interface GroupedReaction {
//   id: number;
//   type: string;
//   number: number;
//   creators: number[];
// }

// function groupReactions(reactions: ReactionEntity[]): GroupedReaction[] {
//   const grouped = reactions.reduce(
//     (acc, reaction) => {
//       if (!acc[reaction.type]) {
//         acc[reaction.type] = {
//           id: reaction.id,
//           type: reaction.type,
//           number: 0,
//           creators: [],
//         };
//       }
//       acc[reaction.type].number += 1;
//       acc[reaction.type].creators.push(reaction.userId);
//       return acc;
//     },
//     {} as Record<string, GroupedReaction>
//   );
//
//   return Object.values(grouped);
// }

// const options: PaletteOption[] = [
//   { content: '😊', value: 'value-1', title: 'smiling-face' },
//   { content: '❤', value: 'value-2', title: 'heart' },
//   { content: '👍', value: 'value-3', title: 'thumbs-up' },
//   { content: '😂', value: 'value-4', title: 'laughing' },
//   { content: '😍', value: 'value-5', title: 'hearts-eyes' },
//   { content: '😎', value: 'value-6', title: 'cool' },
//   { content: '😛', value: 'value-7', title: 'tongue' },
//   { content: '😡', value: 'value-8', title: 'angry' },
//   { content: '😢', value: 'value-9', title: 'sad' },
//   { content: '😯', value: 'value-10', title: 'surprised' },
//   { content: '😱', value: 'value-11', title: 'face-screaming' },
//   { content: '🤗', value: 'value-12', title: 'smiling-face-with-open-hands' },
//   { content: '🤢', value: 'value-13', title: 'nauseated' },
//   { content: '🤥', value: 'value-14', title: 'lying-face' },
//   { content: '🤩', value: 'value-15', title: 'star-struck' },
//   { content: '🤭', value: 'value-16', title: 'face-with-hand-over-mouth' },
//   { content: '🤮', value: 'value-17', title: 'vomiting' },
//   { content: '🥳', value: 'value-18', title: 'partying' },
//   { content: '🥴', value: 'value-19', title: 'woozy' },
//   { content: '🥶', value: 'value-20', title: 'cold-face' },
// ];

export function CommentCard({
	comment,
	isFirst,
	isLast,
	entityType,
	entityId,
	setReplyTo,
	isInner,
}: {
	entityId: number;
	entityType: CommentableEntity;
	comment: RecursiveCommentEntity;
	isFirst?: boolean;
	isLast?: boolean;
	setReplyTo: (comment: CommentEntity | null) => void;
	isInner?: boolean;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLTextAreaElement>(null);
	const spanRef = useRef<HTMLSpanElement>(null);

	const [editing, setEditing] = useState(false);
	const [content, setContent] = useState(comment.text);
	const [isOpen, setIsOpen] = useState(false);
	const pathname = usePathname();

	const queryClient = useQueryClient();

	const isSelected = false;

	const { mutateAsync: updateComment } = useUpdateComment({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getCommentsQueryKey({
						entityId,
						entityType,
					}),
				});
			},
		},
	});

	useEffect(() => {
		if (editing && spanRef.current && inputRef.current) {
			inputRef.current.style.width = `${spanRef.current.offsetWidth}px`;
		}
	}, [editing]);

	async function onSuccessEditing() {
		setEditing(false);
		if (content !== comment.text) {
			await updateComment({
				id: comment.id,
				data: { text: content },
			});
		}
	}

	const ability = useAbility();

	return (
		<article
			ref={ref}
			id={`comment-${comment.id}`}
			className={cnComment({
				selected: isSelected,
				view: editing ? 'editor' : 'comment',
				// TODO
				// deleting: isDeleting,
				editing,
				first: isFirst,
				last: isLast,
				desktop: true,
				open: isOpen,
				inner: isInner,
			})}
		>
			<aside className="comment__aside">
				<UserAvatar
					name={comment.user?.displayName ?? 'Пользователь скрыт'}
					avatarId={comment.user?.avatarId || undefined}
					id={comment.user?.id || undefined}
				/>
			</aside>
			<div className="comment__content">
				<header className="comment-header">
					<div className="comment-header__users">
						<div className="comment-header__author">
							<span className="user-name">
								{comment.user?.displayName ?? 'Удаленный пользователь'}
							</span>
						</div>
					</div>
					<time
						className="comment-header__created-at"
						dateTime={new Date(comment.createdAt).toISOString()}
					>
						{formatDate(comment.createdAt, { includeTime: true })}
					</time>
					{comment.isPinned && (
						<div className="comment-pinned ml-2">
							<Icon data={Pin} size={16} />
						</div>
					)}
					{!editing && (
						<div className="comment-actions">
							<ClipboardButton
								text={`${env.NEXT_PUBLIC_BASE_URL}${pathname}#comment-${comment.id}`}
								className="clipboard comment-actions__copy-link-button clipboard-item"
								size="m"
								view="flat"
								onCopy={() => {
									successToast('copy-link-success', 'Ссылка скопирована');
								}}
							/>

							<div className="comment-actions__right-actions">
								<ActionTooltip
									placement="bottom"
									title="Ответить"
									openDelay={500}
								>
									<Button
										onClick={() => setReplyTo(comment)}
										className="comment-actions__button"
										view="flat"
										extraProps={{ 'aria-label': 'Ответить' }}
									>
										<Icon data={ArrowShapeTurnUpLeft} size={16} />
									</Button>
								</ActionTooltip>
								{/*<Popover*/}
								{/*  hasArrow={false}*/}
								{/*  placement="bottom-end"*/}
								{/*  openOnHover={false}*/}
								{/*  content={*/}
								{/*    <Palette*/}
								{/*      onUpdate={(e) =>*/}
								{/*        updateReactions({ types: e, commentId: comment.id })*/}
								{/*      }*/}
								{/*      multiple*/}
								{/*      defaultValue={comment.reactions.map((r) => r.type)}*/}
								{/*      options={options}*/}
								{/*    />*/}
								{/*  }*/}
								{/*  onOpenChange={(open) => setIsOpen(open)}*/}
								{/*>*/}
								{/*  <ActionTooltip*/}
								{/*    placement="bottom"*/}
								{/*    title="Реакции"*/}
								{/*    openDelay={500}*/}
								{/*  >*/}
								{/*    <Button*/}
								{/*      className="comment-reactions-button comment-actions__button"*/}
								{/*      view="flat"*/}
								{/*      size="m"*/}
								{/*      extraProps={{ 'aria-label': 'Реакции' }}*/}
								{/*    >*/}
								{/*      <Icon data={FaceSmile} size={16} />*/}
								{/*    </Button>*/}
								{/*  </ActionTooltip>*/}
								{/*</Popover>*/}
								<ActionTooltip
									placement="bottom"
									title="Редактировать"
									openDelay={500}
								>
									<Button
										className="comment-actions__button"
										view="flat"
										extraProps={{ 'aria-label': 'Редактировать комментарий' }}
										onClick={() => {
											setEditing(true);
											ref.current?.focus();
										}}
									>
										<Icon data={Pencil} size={16} />
									</Button>
								</ActionTooltip>
								<DropdownMenu
									size="l"
									popupProps={{ placement: 'bottom-end' }}
									onOpenToggle={(open) => setIsOpen(open)}
									renderSwitcher={(props) => (
										<Button
											{...props}
											className="comment-actions__button"
											view="flat"
											extraProps={{ 'aria-label': 'Действия над комментарием' }}
										>
											<Icon size={16} data={Ellipsis} />
										</Button>
									)}
									items={[
										{
											action: () => {
												setEditing(true);
												ref.current?.focus();
											},
											iconStart: (
												<Icon className="mr-1.5" data={Pencil} size={16} />
											),
											text: 'Редактировать',
										},
										{
											action: () =>
												NiceModal.show(PinCommentDialog, {
													commentId: comment.id,
													isPinned: !comment.isPinned,
													entityId,
													entityType,
												}),
											iconStart: (
												<Icon className="mr-1.5" data={Pin} size={16} />
											),
											text: comment.isPinned ? 'Открепить' : 'Закрепить',
											hidden: !!comment.parentId,
										},
										{
											action: () =>
												NiceModal.show(CreateTaskFromCommentDialog, {
													description: comment.text,
													commentId: comment.id,
													taskId: entityId,
												}),
											iconStart: (
												<Icon className="mr-1.5" data={CircleCheck} size={16} />
											),
											text: 'Создать задачу',
											// disabled: true,
										},
										{
											action: () =>
												downloadZip({
													apiUrl: 'attachments/download-zip',
													params: {
														ids: comment.attachments.map((a) => a.id).join(','),
													},
												}),

											iconStart: (
												<Icon
													className="mr-1.5"
													data={ArrowDownToLine}
													size={16}
												/>
											),
											text: 'Скачать файлы',
											hidden: comment.attachments.length === 0,
										},
										{
											action: () => setReplyTo(comment),
											iconStart: (
												<Icon
													className="mr-1.5"
													data={ArrowShapeTurnUpLeft}
													size={16}
												/>
											),
											text: 'Ответить',
										},
										{
											action: () =>
												NiceModal.show(DeleteCommentDialog, {
													commentId: comment.id,
													entityType,
													entityId,
												}),
											iconStart: (
												<Icon className="mr-1.5" data={TrashBin} size={16} />
											),
											theme: 'danger' as const,
											text: 'Удалить',
											hidden: !ability.can('delete', {
												__typename: 'Comment',
												id: comment.id,
												userId: comment.user?.id ?? null,
											}),
										},
									]}
								/>
							</div>
						</div>
					)}
				</header>

				<div>
					{editing ? (
						<form
							onSubmit={async (e) => {
								e.preventDefault();
								await onSuccessEditing();
							}}
							id={`comment-${comment.id}-editing`}
						>
							<MarkdownEditor
								className="min-h-[100px]! max-h-[300px]"
								defaultValue={content ?? ''}
								onChange={setContent}
								toolbarVisible={false}
							/>
							{/* <TextArea
								view="clear"
								ref={inputRef}
								autoFocus
								controlProps={{
									className: 'p-0!',
									style: {
										fontSize: 'var(--g-text-body-1-font-size)',
									},
								}}
								className="g-text w-full! outline-hidden mb-[1em] mt-1 border-none"
								placeholder="Введите текст комментария"
								value={content}
								onUpdate={setContent}
							/> */}
							<span
								ref={spanRef}
								className="g-text g-text_variant_body-2 text-balance pointer-events-none fixed z-[-1] whitespace-pre opacity-0"
							>
								{content}
							</span>
						</form>
					) : (
						<>
							{content && (
								<div
									className="comment-view__text"
									onClick={() => setEditing(true)}
									onKeyDown={() => setEditing(true)}
								>
									<MarkdownPreview value={content} />
								</div>
							)}
						</>
					)}
					{(comment.attachments.length > 0 || editing) && (
						<div className="mb-[8px] grid grid-cols-6 gap-2">
							<For each={comment.attachments}>
								{(attachment) => (
									<div key={attachment.id} className="group relative">
										<AttachmentCard
											entityId={entityId}
											entityType={entityType}
											attachment={attachment}
											small
										/>
										{editing && (
											<button
												className="absolute right-2 top-2 hidden cursor-pointer group-hover:block"
												type="button"
												onClick={() =>
													NiceModal.show(DeleteAttachmentDialog, {
														attachmentId: attachment.id,
														entityId,
														entityType,
													})
												}
												onKeyDown={() =>
													NiceModal.show(DeleteAttachmentDialog, {
														attachmentId: attachment.id,
														entityId,
														entityType,
													})
												}
											>
												<Icon data={TrashBin} />
											</button>
										)}
									</div>
								)}
							</For>
							<Show when={editing}>
								<UploadAttachmentButton
									onSuccess={() =>
										queryClient.invalidateQueries({
											queryKey: getCommentsQueryKey({ entityId, entityType }),
										})
									}
									entity={AttachmentableEntity.Comment}
									entityId={comment.id}
									vertical
								/>
							</Show>
						</div>
					)}
					<Show when={editing}>
						<div className="flex items-center justify-end gap-2">
							<Button
								type="reset"
								form={`comment-${comment.id}-editing`}
								onClick={() => {
									setEditing(false);
								}}
							>
								Отменить
							</Button>
							<Button
								type="submit"
								view="action"
								disabled={content === comment.text}
								form={`comment-${comment.id}-editing`}
							>
								Сохранить
							</Button>
						</div>
					</Show>

					<Show
						when={
							comment.updatedAt &&
							comment.updatedAt !== comment.createdAt &&
							!editing
						}
					>
						<div className="comment-updated-by">
							<Icon data={Pencil} />
							Отредактировано
							<time dateTime={new Date(comment.updatedAt).toISOString()}>
								{formatDate(comment.updatedAt, { includeTime: true })}
							</time>
						</div>
					</Show>
					{/*<CommentReactions*/}
					{/*  reactions={comment.reactions}*/}
					{/*  commentId={comment.id}*/}
					{/*/>*/}
					<Show when={comment.comments.length > 0}>
						<div
							// className={`flex flex-col${comment.reactions.length > 0 ? ' mt-[8px]' : ''}`}
							className="flex flex-col"
						>
							<For each={comment.comments}>
								{(comment, index) => (
									<CommentCard
										key={comment.id}
										comment={comment}
										entityId={entityId}
										entityType={entityType}
										setReplyTo={setReplyTo}
										isFirst={index === 0}
										isInner
									/>
								)}
							</For>
						</div>
					</Show>
				</div>
			</div>
			<div className="comment__overlay">
				<Loader size="l" />
			</div>
		</article>
	);
}

// function CommentReactions({
//   reactions,
//   commentId,
// }: {
//   reactions: ReactionEntity[];
//   commentId: number;
// }) {
//   const user = useUser();
//   const { mutateAsync: updateReaction } =
//     api.comments.updateReaction.useMutation({
//       onSuccess: async () => {
//         close();
//       },
//     });
//
//   return (
//     <div className="comment-reactions">
//       {groupReactions(reactions).map((reaction) => {
//         const ownReaction =
//           reaction.creators.findIndex((creatorId) => creatorId === user.id) !==
//           -1;
//         return (
//           <Button
//             key={reaction.id}
//             className="comment-reactions__token"
//             view={ownReaction ? 'normal' : 'outlined'}
//             selected={ownReaction}
//             size="s"
//             onClick={() =>
//               updateReaction({ commentId: commentId, type: reaction.type })
//             }
//           >
//             {options.find((option) => option.value === reaction.type)?.content}{' '}
//             {reaction.number}
//           </Button>
//         );
//       })}
//     </div>
//   );
// }
