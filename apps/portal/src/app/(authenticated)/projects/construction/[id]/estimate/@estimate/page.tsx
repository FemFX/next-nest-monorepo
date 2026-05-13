import { routes } from '@/lib/routes';
import { ScrollArea, ScrollBar } from '@manage-easy/ui';
import { generateProjectMetadata } from '../../_utils/generate-metadata';
import { ProjectEstimateInnerPage } from '../_inner';

export const generateMetadata = generateProjectMetadata('Смета');

type Params = Promise<{ id: string }>;

export default async function ProjectEstimatePage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = routes.constructionProjectEstimate(id);

	return (
		<>
			<ScrollArea orientation="horizontal">
				<ProjectEstimateInnerPage projectId={projectId} />
				<ScrollBar orientation="horizontal" />
			</ScrollArea>
		</>
	);
}
