'use client';

import { Icon, useMobile } from '@gravity-ui/uikit';
import { DataTable } from '@manage-easy/data-table';
import { useGetProjectReports } from '@manage-easy/sdk/hooks/projectReports';
import type { ProjectReportEntity } from '@manage-easy/sdk/types';
import { useRouter } from 'next/navigation';

import { ProjectReportCollectionWrapper } from '@/app-configuration/collection-wrappers/project-report-collection-wrapper';
import { Link } from '@/components/ui/link';
import { LinkButton } from '@/components/ui/link-button';
import { routes } from '@/lib/routes';
import NiceModal from '@ebay/nice-modal-react';
import { Eye } from '@gravity-ui/icons';
import { formatDateDefault } from '@manage-easy/utils';
import { UserColumn } from '../data-table-columns/user';
import { UserFilter } from '../filters/user';
import { ProjectStageDetailsModal } from '../modals/project-stage-details';
import { ProjectWorkDetailsModal } from '../modals/project-work-details';

export function ProjectReportsDataTable({
	projectId,
}: {
	projectId?: number;
}) {
	const isMobile = useMobile();
	const router = useRouter();

	const { data, isLoading } = useGetProjectReports({
		projectId,
	});

	return (
		<ProjectReportCollectionWrapper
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
					// {
					// 	field: 'task.needMaterials',
					// 	headerName: 'Нужны материалы?',
					// 	cellRenderer: ({ data }: { data: ProjectReportEntity }) =>
					// 		data.task.needMaterials ? 'Да' : 'Нет',
					// },
					{
						field: 'title',
						headerName: 'Название',
					},

					// {
					// 	field: 'task.status',
					// 	headerName: 'Статус',
					// 	cellRenderer: TaskStatusColumn,
					// 	filter: SelectFilter('status', 'Статус', taskStatusOptions),
					// },
					{
						colId: 'period',
						headerName: 'Период',
						cellRenderer: ({ data }: { data: ProjectReportEntity }) =>
							`${formatDateDefault(data.from)} - ${formatDateDefault(data.to)}`,
						filter: 'agDateColumnFilter',
					},
					{
						field: 'owner',
						headerName: 'Создатель',
						cellRenderer: UserColumn,
						filter: UserFilter,
					},
					{
						colId: 'stage-work',
						headerName: 'Этап/Работа',
						cellRenderer: ({ data }: { data: ProjectReportEntity }) => (
							<LinkButton
								view="flat-action"
								onClick={() => {
									if (data.projectStageId) {
										NiceModal.show(ProjectStageDetailsModal, {
											stageId: data.projectStageId,
										});
									}
									if (data.projectWorkId) {
										NiceModal.show(ProjectWorkDetailsModal, {
											workId: data.projectWorkId,
										});
									}
								}}
								href="#"
							>
								{data.projectStageTitle || data.projectWorkTitle}
							</LinkButton>
						),
						filter: 'agDateColumnFilter',
					},
					...(projectId
						? []
						: [
								{
									colId: 'projectTitle',
									headerName: 'Проект',
									cellRenderer: ({ data }: { data: ProjectReportEntity }) => (
										<Link href={`/projects/construction/${data.projectId}`}>
											{data.projectTitle}
										</Link>
									),
								},
							]),
				]}
				actions={(row) => [
					{
						text: 'Открыть',
						iconStart: <Icon data={Eye} size={15} />,
						action: () =>
							router.push(
								routes.constructionProjectReport(row.projectId, row.id),
							),
					},
				]}
				onRowDoubleClicked={(event) => {
					if (event.data) {
						router.push(
							routes.constructionProjectReport(
								event.data.projectId,
								event.data.id,
							),
						);
					}
				}}
			/>
		</ProjectReportCollectionWrapper>
	);
}
