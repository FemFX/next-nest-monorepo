import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { routes } from '@/lib/routes';
import { MenuSelect } from '../../../_components/menu-select';

export default async function ProjectsConstructionReportNavbarSlot({
	params,
}: { params: Promise<{ id: string; reportId: string }> }) {
	const { id, reportId } = await params;
	const projectId = Number(id);
	const pathname = routes.constructionProjectReports(id);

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
