import { ProjectWorksScheduleDataTable } from '@/app-configuration/data-tables/project-works-schedule';

type Params = Promise<{ id: string }>;

export default async function ProjectWorkScheduleTableView({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;

	return <ProjectWorksScheduleDataTable projectId={Number(id)} />;
}
