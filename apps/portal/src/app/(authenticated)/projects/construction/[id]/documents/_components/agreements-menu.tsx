'use client';

import { AsideButton } from '@/components/aside-menu';
import { routes } from '@/lib/routes';
import { Divider, Skeleton } from '@gravity-ui/uikit';
import { useGetProjectAgreements } from '@manage-easy/sdk/hooks/projectAgreements';
import { Fragment } from 'react';

export function AgreementsMenuInner({ projectId }: { projectId: number }) {
	const { data: agreements, isLoading } = useGetProjectAgreements(projectId, {
		query: {
			select: (data) => data.map((e) => ({ id: e.id, title: e.number })),
		},
	});

	return (
		<>
			{isLoading &&
				Array.from({ length: 2 }).map((_, i) => (
					<div className="py-1" key={i}>
						<Skeleton className="h-8 w-full" />
					</div>
				))}
			{agreements && agreements.length > 0 && <Divider />}
			{agreements?.map((a, i) => (
				<Fragment key={a.id}>
					<div className="px-[4px]">
						<AsideButton
							href={routes.constructionProjectAgreement(projectId, a.id)}
						>
							{i + 1}. ДС №{a.title}
						</AsideButton>
					</div>
					<Divider />
				</Fragment>
			))}
		</>
	);
}
