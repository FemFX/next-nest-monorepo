import { routes } from '@/lib/routes';
import { headers } from 'next/headers';
import { ReactNode } from 'react';
import { ProjectNavBar } from '../_components/project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';
import { Menu } from './_components/menu';

export const generateMetadata = generateProjectMetadata('Проектирование');

type Params = Promise<{ id: string }>;

export default async function ProjectDesignPage({
	params,
	children,
}: {
	params: Params;
	children: ReactNode;
}) {
	const { id } = await params;
	const projectId = Number(id);

	const headersList = await headers();
	const nextPathname = headersList.get('x-url') || '';
	const dashboardPath = routes.constructionProjectDesign(id);
	const historyLogsPath = routes.constructionProjectDesignHistoryLogs(id);

	const isDashboard = nextPathname === dashboardPath;

	const pathname = isDashboard ? dashboardPath : historyLogsPath;

	return (
		<>
			<ProjectNavBar
				selectedTab="design"
				projectId={projectId}
				pathname={pathname}
			/>
			<div className="size-full flex overflow-hidden rounded-[12px] bg-white/70">
				<Menu projectId={projectId} />
				<div className="w-full px-[12px] py-[8px]">{children}</div>
			</div>
		</>
	);
}
