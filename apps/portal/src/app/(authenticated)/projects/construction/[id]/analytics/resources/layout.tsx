import { ReactNode } from 'react';

import { routes } from '@/lib/routes';
import { Menu } from '../_components/menu';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionPage({
	params,
	children,
}: {
	params: Params;
	children: ReactNode;
}) {
	const { id } = await params;
	const projectId = Number(id);

	const pathname = routes.constructionProjectAnalyticsResources(id);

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
				<div className="w-full bg-white/70 px-[12px] py-[8px]">{children}</div>
			</div>
		</>
	);
}
