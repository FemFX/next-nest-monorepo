'use client';

import { Icon, useMobile } from '@gravity-ui/uikit';
import { DataTable, DateColumn } from '@manage-easy/data-table';
import { ProjectIssueEntity, ProjectIssueType } from '@manage-easy/sdk/types';

import { routes } from '@/lib/routes';
import { Eye } from '@gravity-ui/icons';
import { useGetProjectIssues } from '@manage-easy/sdk/hooks/projectIssues';
import { useRouter } from 'next/navigation';
import { ProjectWorkIssuesCollectionWrapper } from '../collection-wrappers/project-work-issues-collection-wrapper';

export function ProjectIssuesDataTable({
	projectId,
	type,
}: {
	projectId: number;
	type?: ProjectIssueType;
}) {
	const router = useRouter();
	const isMobile = useMobile();

	const { data, isLoading } = useGetProjectIssues({
		projectId,
		type,
	});

	return (
		<ProjectWorkIssuesCollectionWrapper
			type={type}
			projectId={projectId}
			disabled={false}
			borderNone
			illustrationHeight={isMobile ? 150 : 200}
			illustrationWidth={isMobile ? 200 : undefined}
			isEmpty={!isLoading && data?.length === 0}
		>
			<DataTable
				// className="h-[650px]!"
				gridId="project-reports"
				data={data ?? []}
				loading={isLoading}
				getRowId={(row) => row.data.id.toString()}
				columns={[
					{ field: 'title', headerName: 'Название' },
					{
						field: 'projectWorkTitle',
						headerName: 'Работа',
						cellRenderer: ({ data }: { data: ProjectIssueEntity }) =>
							data.projectWorkTitle,
					},
					{
						field: 'dueDate',
						headerName: 'Дедлайн',
						cellRenderer: DateColumn,
						filter: 'agDateColumnFilter',
					},
					{
						field: 'revealedAt',
						headerName: 'Выявлено',
						cellRenderer: DateColumn,
						filter: 'agDateColumnFilter',
					},
					{
						field: 'resolvedAt',
						headerName: 'Исправлено',
						cellRenderer: DateColumn,
						filter: 'agDateColumnFilter',
					},
				]}
				actions={(row) => [
					{
						text: 'Открыть',
						iconStart: <Icon data={Eye} size={15} />,
						action: () => router.push(routes.financeAccount(row.id)),
					},
				]}
				onRowDoubleClicked={(event) => {
					if (event.data) {
						router.push(
							routes.constructionProjectProblem(projectId, event.data.id),
						);
					}
				}}
			/>
		</ProjectWorkIssuesCollectionWrapper>
	);
}
