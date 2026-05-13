import { Fragment, useMemo } from 'react';

import { Divider, Text } from '@gravity-ui/uikit';
import { useGetComments } from '@manage-easy/sdk/hooks/comments';
import {
	type CommentEntity,
	CommentableEntity,
	type RecursiveCommentEntity,
} from '@manage-easy/sdk/types';

import { CommentCard } from '@/components/(comments)/comment-card';

import { Virtuoso } from 'react-virtuoso';
import { ActivitiesCollectionWrapper } from '../(activities)/activities-collection-wrapper';

type Activity = {
	id: string;
	date: Date;
} & {
	type: 'comment';
	comment: RecursiveCommentEntity;
};

export function Comments({
	entityId,
	entityCommentType,
	setReplyTo,
}: {
	entityId: number;
	entityCommentType: CommentableEntity;
	setReplyTo: (comment: CommentEntity | null) => void;
}) {
	const { data: comments } = useGetComments({
		entityId,
		entityType: entityCommentType,
	});

	const activities = useMemo<Activity[]>(
		() =>
			[
				...(comments ?? []).map((comment) => ({
					id: `comment-${comment.id}`,
					type: 'comment' as const,
					comment,
					date: new Date(comment.createdAt),
				})),
			].sort((a, b) => {
				const aIsPinned = a.type === 'comment' && a.comment.isPinned;
				const bIsPinned = b.type === 'comment' && b.comment.isPinned;

				if (aIsPinned && bIsPinned) {
					return new Date(a.date).getTime() - new Date(b.date).getTime();
				}
				if (aIsPinned && !bIsPinned) {
					return -1;
				}
				if (!aIsPinned && bIsPinned) {
					return 1;
				}

				return new Date(b.date).getTime() - new Date(a.date).getTime();
			}),
		[comments],
	);

	return (
		<>
			<div className="z-100 sticky top-0 flex flex-col gap-[12px] bg-white">
				<Divider />
				<div className="flex items-center justify-between">
					<Text variant="subheader-3">Комментарии</Text>
				</div>
				<Divider />
			</div>
			<ActivitiesCollectionWrapper
				type="comments"
				isEmpty={activities.length === 0}
			>
				<div className="h-full">
					<Virtuoso
						className="h-[380px]!"
						data={activities ?? []}
						itemContent={(index, item) => (
							<Fragment key={index}>
								<CommentCard
									key={item.comment.id}
									comment={item.comment}
									isFirst={index === 0}
									isLast={index === activities.length - 1}
									entityType={entityCommentType}
									entityId={entityId}
									setReplyTo={setReplyTo}
								/>
							</Fragment>
						)}
					/>
				</div>
			</ActivitiesCollectionWrapper>
		</>
	);
}
