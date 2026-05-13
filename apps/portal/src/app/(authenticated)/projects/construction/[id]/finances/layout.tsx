import { ReactNode } from 'react';
import { Menu } from './_components/menu';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionPage({
	params,
	children,
	navbar,
}: {
	params: Params;
	children: ReactNode;
	navbar: ReactNode;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<>
			{navbar}
			<div className="size-full flex overflow-hidden rounded-[12px] bg-white/70">
				<Menu projectId={projectId} />
				<div className="w-full px-[12px] py-[8px]">{children}</div>
			</div>
		</>
	);
}
