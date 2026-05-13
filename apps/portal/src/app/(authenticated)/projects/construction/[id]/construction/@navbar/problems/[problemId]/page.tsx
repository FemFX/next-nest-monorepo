import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { routes } from '@/lib/routes';
import { MenuSelect } from '../../../_components/menu-select';

export default async function ProjectsConstructionDefectsNavbarSlot({
	params,
}: { params: Promise<{ id: string; problemId: string }> }) {
	const { id, problemId } = await params;
	const projectId = Number(id);
	const pathname = routes.constructionProjectProblem(id, Number(problemId));

	return (
		<ProjectNavBar
			selectedTab="construction"
			projectId={projectId}
			pathname={pathname}
			top={{
				left: <MenuSelect projectId={projectId} />,
			}}
		/>
	);
}
