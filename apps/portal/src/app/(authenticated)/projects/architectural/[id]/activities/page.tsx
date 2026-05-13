import { routes } from '@/lib/routes';
import { ArchitecturalProjectNavBar } from '../_components/architectural-project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';
import { ArchitecturalProjectActivitiesInnerPage } from './_inner';

export const generateMetadata = generateProjectMetadata('Лента активности');

type Params = Promise<{ id: string }>;

export default async function ArchitecturalProjectActivitiesPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const architecturalProjectId = Number(id);
	const pathname = routes.architecturalProjectActivities(
		architecturalProjectId,
	);
	return (
		<>
			<ArchitecturalProjectNavBar
				selectedTab="activities"
				architecturalProjectId={architecturalProjectId}
				pathname={pathname}
			/>
			<ArchitecturalProjectActivitiesInnerPage
				architecturalProjectId={architecturalProjectId}
			/>
		</>
	);
}
