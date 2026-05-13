'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetProjectAgreement } from '@manage-easy/sdk/hooks/projectAgreements';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string; agreementId: string }>();
	const { data: title } = useGetProject(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});
	const { data: agreementTitle } = useGetProjectAgreement(
		Number(params.agreementId),
		{
			query: {
				select: (data) => data.title,
			},
		},
	);

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.projects, label: 'Проекты' },
				{ href: routes.constructionProjects, label: 'Строительные' },
				{
					href: routes.constructionProject(params.id),
					label: title ?? 'Загрузка...',
				},
				{
					href: routes.constructionProjectDocuments(params.id),
					label: 'Документы',
				},
				{ label: agreementTitle ?? 'Загрузка...' },
			]}
		/>
	);
}
