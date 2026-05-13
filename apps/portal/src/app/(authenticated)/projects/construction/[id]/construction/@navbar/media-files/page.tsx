import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { routes } from '@/lib/routes';
import { MenuSelect } from '../../_components/menu-select';

export default async function ProjectsConstructionWorkRequestsNavbarSlot({
	params,
}: { params: Promise<{ id: string; all: string[] }> }) {
	const { id } = await params;
	const projectId = Number(id);
	// const { data } = await projectsService.getProject(projectId);

	return (
		<>
			<ProjectNavBar
				selectedTab="construction"
				projectId={projectId}
				pathname={routes.constructionProjectMediaFiles(id)}
				top={{
					left: <MenuSelect projectId={projectId} />,
				}}
			/>
		</>
	);
}
