import { ProjectResourcesDataTable } from '@/app-configuration/data-tables/project-resources';
import { ProjectEstimateSearch } from '@/app/(authenticated)/projects/construction/[id]/analytics/_components/search';
import { ProjectEstimateViews } from '@/app/(authenticated)/projects/construction/[id]/analytics/_components/tabs';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionEstimateWorksPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<div className="size-full overflow-x-auto rounded-[12px] bg-white">
			<div className="flex items-center justify-between p-[20px]">
				<div className="flex flex-col gap-[16px] sm:flex-row sm:items-center">
					<div className="flex items-center gap-[8px]">
						<ProjectEstimateSearch />
					</div>
					<ProjectEstimateViews />
				</div>
			</div>
			<div className="h-[calc(100%-80px)]">
				<ProjectResourcesDataTable projectId={projectId} />
			</div>
		</div>
	);
}
