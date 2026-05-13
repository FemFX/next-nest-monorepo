'use client';

import { CommentInput } from '@/components/(comments)/comment-input';
import { Comments } from '@/components/(comments)/comments';
import { Card } from '@gravity-ui/uikit';
import { CommentEntity } from '@manage-easy/sdk/types';
import { CommentableEntity } from '@manage-easy/sdk/types';
import { useState } from 'react';

export const ProjectReportCommentsView = ({ id }: { id: number }) => {
	const [replyTo, setReplyTo] = useState<CommentEntity | null>(null);
	return (
		<Card
			view="raised"
			className="size-full relative flex flex-col gap-[24px] px-[20px] py-[16px]"
		>
			<Comments
				setReplyTo={setReplyTo}
				entityCommentType={CommentableEntity.ProjectReport}
				entityId={id}
			/>
			<div className="sticky bottom-0 border-t bg-white pb-1.5">
				<CommentInput
					setReplyTo={setReplyTo}
					replyTo={replyTo}
					entityId={id}
					type={CommentableEntity.ProjectReport}
				/>
			</div>
		</Card>
	);
};
