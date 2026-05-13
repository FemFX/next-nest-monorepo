import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { routes } from '@/lib/routes';
import { MenuSelect } from '../../_components/menu-select';

export default async function ProjectsConstructionReportsNavbarSlot({
	params,
}: { params: Promise<{ id: string; all: string[] }> }) {
	const { id } = await params;

	return (
		<ProjectNavBar
			selectedTab="construction"
			projectId={Number(id)}
			pathname={routes.constructionProjectReports(id)}
			top={{
				left: <MenuSelect projectId={Number(id)} />,
			}}
		/>
	);
}
