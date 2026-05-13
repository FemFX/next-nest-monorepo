import { CreateProjectReportButton } from '@/app-configuration/create-buttons/create-report-button';
import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { routes } from '@/lib/routes';
import { MenuSelect } from '../_components/menu-select';

export default async function ProjectsConstructionNavbarSlot({
	params,
}: { params: Promise<{ id: string; all: string[] }> }) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = routes.constructionProjectConstruction(id);

	return (
		<ProjectNavBar
			selectedTab="construction"
			projectId={projectId}
			pathname={pathname}
			top={{
				right: <CreateProjectReportButton projectId={projectId} />,
				left: <MenuSelect projectId={projectId} />,
			}}
		/>
	);
}
