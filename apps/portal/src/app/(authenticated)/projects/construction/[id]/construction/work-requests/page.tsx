import { ProjectWorkRequestsDataTable } from '@/app-configuration/data-tables/project-work-requests';
import { ProjectEstimateSearch } from '../../analytics/_components/search';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionWorkRequestsPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<div className="size-full flex flex-col overflow-hidden rounded-[12px] bg-white">
			<div className="w-fit p-3">
				<ProjectEstimateSearch />
			</div>
			<ProjectWorkRequestsDataTable projectId={projectId} />
		</div>
	);
}
