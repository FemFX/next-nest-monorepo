'use client';
import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { ViewSwitcher } from '@/components/layout/nav-bar';
import { Card } from '@/components/ui/card';
import { LinkButton } from '@/components/ui/link-button';
import { routes } from '@/lib/routes';
import { ArrowLeft } from '@gravity-ui/icons';
import { Icon, Text, Tooltip } from '@gravity-ui/uikit';
import { useGetProjectReport } from '@manage-easy/sdk/hooks/projectReports';
import { TaskableEntity } from '@manage-easy/sdk/types';

export function ReportHeader({
	id,
	projectId,
}: { id: number; projectId: number }) {
	const { data: report } = useGetProjectReport(id);
	return (
		<Card
			view="raised"
			className="flex w-full flex-col gap-[16px] px-[16px] py-[12px] sm:flex-row sm:items-center sm:justify-between"
		>
			<div className="flex items-center gap-4">
				<Tooltip content="Назад к отчетам" openDelay={0}>
					<LinkButton href={routes.constructionProjectReports(projectId)}>
						<Icon data={ArrowLeft} />
					</LinkButton>
				</Tooltip>
				<Text variant="subheader-3">{report?.title ?? 'Загрузка...'}</Text>
			</div>
			<div className="flex items-center gap-4">
				<ViewSwitcher views={['dashboard', 'comments', 'tasks']} />
				<CreateTaskButton
					entity={{
						entityId: id,
						entityType: TaskableEntity.ProjectReport,
					}}
				/>
			</div>
		</Card>
	);
}
