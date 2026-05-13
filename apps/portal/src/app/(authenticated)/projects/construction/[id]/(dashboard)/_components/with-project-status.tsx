'use client';
import { Skeleton } from '@gravity-ui/uikit';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { SingleWidget } from '@manage-easy/ui';
import { PropsWithChildren } from 'react';

export function WithProjectStatus({
	projectId,
	draft,
	children,
}: PropsWithChildren<{ projectId: number; draft: boolean }>) {
	const { data: isDraft, isPending } = useGetProject(projectId, {
		query: { select: (data) => data.status === 'Draft' },
	});
	if (isPending) {
		return (
			<>
				<SingleWidget title="Загрузка..." className="md:col-span-2">
					<Skeleton className="w-full h-[300px]" />
				</SingleWidget>
				<SingleWidget title="Загрузка..." className="md:col-span-2">
					<Skeleton className="w-full h-[300px]" />
				</SingleWidget>
				<SingleWidget title="Загрузка..." className="md:col-span-2">
					<Skeleton className="w-full h-[300px]" />
				</SingleWidget>
				<SingleWidget title="Загрузка..." className="md:col-span-2">
					<Skeleton className="w-full h-[300px]" />
				</SingleWidget>
				<SingleWidget title="Загрузка..." className="md:col-span-2">
					<Skeleton className="w-full h-[300px]" />
				</SingleWidget>
				<SingleWidget title="Загрузка..." className="md:col-span-2">
					<Skeleton className="w-full h-[300px]" />
				</SingleWidget>
			</>
		);
	}

	if (isDraft) {
		if (draft) {
			return children;
		}
		return null;
	}
	if (draft) {
		return null;
	}
	return children;
}
