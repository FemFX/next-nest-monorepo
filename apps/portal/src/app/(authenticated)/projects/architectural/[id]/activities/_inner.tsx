'use client';

import { Activities } from '@/components/(activities)/activities';
import { CommentInput } from '@/components/(comments)/comment-input';
import {
	AuditableEntity,
	CommentEntity,
	CommentableEntity,
} from '@manage-easy/sdk/types';
import { useState } from 'react';

export const ArchitecturalProjectActivitiesInnerPage = ({
	architecturalProjectId,
}: { architecturalProjectId: number }) => {
	const [replyTo, setReplyTo] = useState<CommentEntity | null>(null);

	return (
		<div className="flex h-full flex-col gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px]">
			<Activities
				type="architecturalProject"
				entityId={architecturalProjectId}
				entityAuditableType={AuditableEntity.ArchitecturalProject}
				entityCommentType={CommentableEntity.ArchitecturalProject}
				setReplyTo={setReplyTo}
			/>
			{/* <Divider /> */}
			<div className="sticky bottom-0 border-t bg-white pb-1.5">
				<CommentInput
					setReplyTo={setReplyTo}
					replyTo={replyTo}
					entityId={architecturalProjectId}
					type={CommentableEntity.ArchitecturalProject}
				/>
			</div>
		</div>
	);
};
