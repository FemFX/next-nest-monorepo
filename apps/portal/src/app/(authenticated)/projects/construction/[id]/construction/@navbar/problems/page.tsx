import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { routes } from '@/lib/routes';
import { MenuSelect } from '../../_components/menu-select';

export default async function ProjectsConstructionDefectsNavbarSlot({
	params,
}: { params: Promise<{ id: string; all: string[] }> }) {
	const { id } = await params;

	return (
		<ProjectNavBar
			selectedTab="construction"
			projectId={Number(id)}
			pathname={routes.constructionProjectProblems(id)}
			top={{
				left: <MenuSelect projectId={Number(id)} />,
			}}
		/>
	);
}
