import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { routes } from '@/lib/routes';
import { MenuSelect } from '../../_components/menu-select';

export default async function ProjectsFinancesAnalyticsNavbarSlot({
	params,
}: { params: Promise<{ id: string; all: string[] }> }) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = routes.constructionProjectFinances(id);

	return (
		<ProjectNavBar
			selectedTab="finances"
			projectId={projectId}
			pathname={pathname}
			top={{
				left: <MenuSelect projectId={projectId} />,
			}}
		/>
	);
}
