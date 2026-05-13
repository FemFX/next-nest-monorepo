'use client';

import { Activities } from '@/components/(activities)/activities';
import { CommentInput } from '@/components/(comments)/comment-input';
import { useGetProjectAdditionalEvents } from '@manage-easy/sdk/hooks/projects';
import {
	AuditableEntity,
	CommentEntity,
	CommentableEntity,
} from '@manage-easy/sdk/types';
import { useState } from 'react';

export const ProjectActivitiesInnerPage = ({
	projectId,
}: { projectId: number }) => {
	const [replyTo, setReplyTo] = useState<CommentEntity | null>(null);
	const { data } = useGetProjectAdditionalEvents(projectId);

	return (
		<div className="flex h-full flex-col gap-[24px] overflow-hidden rounded-[12px] bg-white px-[24px] py-[20px]">
			<Activities
				additionalAuditTrails={data ?? []}
				type="project"
				entityId={projectId}
				entityAuditableType={AuditableEntity.Project}
				entityCommentType={CommentableEntity.Project}
				setReplyTo={setReplyTo}
			/>
			<div className="sticky bottom-0 bg-white pb-1.5">
				<CommentInput
					setReplyTo={setReplyTo}
					replyTo={replyTo}
					entityId={projectId}
					type={CommentableEntity.Project}
				/>
			</div>
		</div>
	);
};
