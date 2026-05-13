import { AboutArchitecturalProjectWidget } from '@/app/(authenticated)/projects/construction/[id]/design/_components/about';
import { generateProjectMetadata } from '../../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata('Проектирование');

type Params = Promise<{ id: string; architecturalProjectId: string }>;

export default async function ProjectDesignPage({
	params,
}: {
	params: Params;
}) {
	const { id, architecturalProjectId } = await params;
	const projectId = Number(id);

	return (
		<div className="size-full overflow-y-auto">
			<AboutArchitecturalProjectWidget
				architecturalProjectId={Number(architecturalProjectId)}
				projectId={projectId}
			/>
		</div>
	);
}
