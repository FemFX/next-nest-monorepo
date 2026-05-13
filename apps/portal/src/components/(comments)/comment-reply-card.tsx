import { cn } from '@bem-react/classname';
import { Xmark } from '@gravity-ui/icons';
import { ActionTooltip, Button, Icon, Loader } from '@gravity-ui/uikit';
import type { CommentEntity } from '@manage-easy/sdk/types';
import { formatDate, formatFileSize } from '@manage-easy/utils';

import { FileCard } from '@/components/(storage)/file-card';
import { FileType, mimeTypeToFileType } from '@/lib/file-type';

import './comment-card.scss';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import dynamic from 'next/dynamic';
import { UserAvatar } from '../ui/user-avatar';

const MarkdownPreview = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownPreview),
);

const cnComment = cn('comment');

export function CommentReplyCard({
	comment,
	onCancel,
}: {
	comment: CommentEntity;
	onCancel: () => void;
}) {
	return (
		<article
			className={cnComment(
				{
					selected: true,
					view: 'comment',
					first: true,
					last: true,
					desktop: true,
					open: true,
				},
				'w-full',
			)}
		>
			<aside className="comment__aside">
				<UserAvatar
					name={comment.user?.displayName ?? 'Удаленный пользователь'}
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
					<div className="comment-actions">
						<div className="clipboard comment-actions__copy-link-button clipboard-item" />
						<div className="comment-actions__right-actions">
							<ActionTooltip placement="bottom" title="Отмена" openDelay={500}>
								<Button
									onClick={() => onCancel()}
									className="comment-actions__button"
									view="flat"
									extraProps={{ 'aria-label': 'Отмена' }}
								>
									<Icon data={Xmark} size={16} />
								</Button>
							</ActionTooltip>
						</div>
					</div>
				</header>
				{comment.text && <MarkdownPreview value={comment.text} />}
				{comment.attachments.length > 0 && (
					<div className="mb-[8px] flex">
						{comment.attachments.map((attachment) => (
							<FileCard
								key={attachment.id}
								size="s"
								// shadow
								title={attachment.title}
								type={
									attachment.object.mimeType
										? mimeTypeToFileType(attachment.object.mimeType)
										: FileType.Unknown
								}
								src={
									mimeTypeToFileType(attachment.object.mimeType) ===
										FileType.Image && attachment.object.extension !== 'svg'
										? getStorageObjectViewUrl(attachment.object.id)
										: undefined
								}
								createdAt={attachment.createdAt}
								description={formatFileSize(
									BigInt(attachment.object.size),
									true,
									2,
								)}
							/>
						))}
					</div>
				)}
			</div>
			<div className="comment__overlay">
				<Loader size="l" />
			</div>
		</article>
	);
}
