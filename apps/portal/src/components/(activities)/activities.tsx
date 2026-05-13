import { Fragment, useMemo } from 'react';

import { Divider, Select, Text } from '@gravity-ui/uikit';
import { useGetAuditTrails } from '@manage-easy/sdk/hooks/auditTrails';
import { useGetComments } from '@manage-easy/sdk/hooks/comments';
import {
	type AuditTrailEntity,
	AuditableEntity,
	type CommentEntity,
	CommentableEntity,
	type RecursiveCommentEntity,
} from '@manage-easy/sdk/types';
import { parseAsStringEnum, useQueryState } from 'nuqs';

import {
	AuditTrailCard,
	AuditType,
} from '@/components/(audit-trails)/audit-trail-card';
import { CommentCard } from '@/components/(comments)/comment-card';

import { Virtuoso } from 'react-virtuoso';
import { ActivitiesCollectionWrapper } from './activities-collection-wrapper';

type Activity = {
	id: string;
	date: Date;
} & (
	| {
			type: 'comment';
			comment: RecursiveCommentEntity;
	  }
	| {
			type: 'auditTrail';
			auditTrail: AuditTrailEntity;
	  }
);

export function Activities({
	entityId,
	entityCommentType,
	entityAuditableType,
	setReplyTo,
	type,
	additionalAuditTrails,
}: {
	entityId: number;
	entityCommentType: CommentableEntity;
	entityAuditableType: AuditableEntity;
	setReplyTo: (comment: CommentEntity | null) => void;
	type: AuditType;
	additionalAuditTrails?: AuditTrailEntity[];
}) {
	const [activitiesTab, setActivitiesTab] = useQueryState(
		'activitiesTab',
		parseAsStringEnum(['all', 'comments', 'audit-trails']).withDefault('all'),
	);

	const { data: comments } = useGetComments({
		entityId,
		entityType: entityCommentType,
	});
	const { data: auditTrails } = useGetAuditTrails({
		entityId,
		entityType: entityAuditableType,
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
				...[...(auditTrails ?? []), ...(additionalAuditTrails ?? [])].map(
					(auditTrail) => ({
						id: `audit-trail-${auditTrail.id}`,
						type: 'auditTrail' as const,
						auditTrail,
						date: new Date(auditTrail.createdAt),
					}),
				),
			]
				.sort((a, b) => {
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
				})
				.filter((item) => {
					if (activitiesTab === 'comments') {
						return item.type === 'comment';
					}
					if (activitiesTab === 'audit-trails') {
						return item.type === 'auditTrail';
					}
					return true;
				}),
		[auditTrails, comments, activitiesTab, additionalAuditTrails],
	);

	return (
		<>
			<div className="z-100 sticky top-0 flex flex-col gap-[12px] bg-white">
				<Divider />
				<div className="flex items-center justify-between">
					<Text variant="subheader-3">Лента активности</Text>
					<Select
						defaultValue={[activitiesTab]}
						className="mr-3"
						onUpdate={(e) =>
							setActivitiesTab(e[0] as 'all' | 'comments' | 'audit-trails')
						}
					>
						<Select.Option value="all">Все</Select.Option>
						<Select.Option value="comments">Комментарии</Select.Option>
						<Select.Option value="audit-trails">История</Select.Option>
					</Select>
				</div>
				<Divider />
			</div>
			<ActivitiesCollectionWrapper
				type={activitiesTab}
				isEmpty={activities.length === 0}
			>
				<div className="size-full scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#D9D9D9] overflow-x-auto">
					<div className="min-w-max pb-3">
						<Virtuoso
							className="h-[380px]!"
							data={activities ?? []}
							itemContent={(index, item) => (
								<div className="flex gap-4">
									<Fragment key={index}>
										{item.type === 'comment' ? (
											<div className="min-w-[300px] flex-shrink-0">
												<CommentCard
													key={item.comment.id}
													comment={item.comment}
													isFirst={index === 0}
													isLast={index === activities.length - 1}
													entityType={entityCommentType}
													entityId={entityId}
													setReplyTo={setReplyTo}
												/>
											</div>
										) : (
											<div className="min-w-[300px] flex-shrink-0">
												<AuditTrailCard
													type={type}
													key={item.auditTrail.id}
													auditTrail={item.auditTrail}
													entityType={entityAuditableType}
													isFirst={index === 0}
													isLast={index === activities.length - 1}
												/>
											</div>
										)}
									</Fragment>
								</div>
							)}
						/>
					</div>
				</div>
			</ActivitiesCollectionWrapper>
		</>
	);
}
