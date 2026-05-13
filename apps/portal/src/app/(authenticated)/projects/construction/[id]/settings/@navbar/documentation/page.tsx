import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { MenuSelect } from '../../_components/menu-select';

export default async function ProjectsSettingsDocumentationNavbarSlot({
	params,
}: { params: Promise<{ id: string; all: string[] }> }) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = `/projects/construction/${projectId}/settings/documentation`;

	return (
		<ProjectNavBar
			selectedTab="settings"
			projectId={projectId}
			pathname={pathname}
			top={{
				left: <MenuSelect projectId={projectId} />,
			}}
		/>
	);
}
