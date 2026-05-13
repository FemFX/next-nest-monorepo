import { routes } from '@/lib/routes';
import { ProjectNavBar } from '../_components/project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';
import { ProjectActivitiesInnerPage } from './_inner';

export const generateMetadata = generateProjectMetadata('Лента активности');

type Params = Promise<{ id: string }>;

export default async function ProjectActivitiesPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = routes.constructionProjectActivities(id);
	return (
		<>
			<ProjectNavBar
				selectedTab="activities"
				projectId={projectId}
				pathname={pathname}
			/>
			<ProjectActivitiesInnerPage projectId={projectId} />
		</>
	);
}
