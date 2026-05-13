import { routes } from '@/lib/routes';
import { ProjectAnalyticsInner } from './_components/inner';
import { Menu } from './_components/menu';

type Params = Promise<{ id: string }>;

export default async function ProjectAnalyticsLayout({
	params,
}: { params: Params }) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = routes.constructionProjectAnalytics(id);
	return (
		<>
			{/* <ProjectNavBar
				selectedTab="analytics"
				projectId={projectId}
				pathname={pathname}
				top={{ left: <MenuSelect projectId={projectId} /> }}
			/> */}
			<div className="size-full flex overflow-hidden rounded-[12px]">
				<Menu projectId={projectId} />
				<ProjectAnalyticsInner projectId={projectId} />
			</div>
		</>
	);
}
