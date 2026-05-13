import { type ReactNode } from 'react';
import { generateProjectMetadata } from '../_utils/generate-metadata';
import { Menu } from './_components/menu';

export const generateMetadata = generateProjectMetadata('Снабжение');

type Params = Promise<{ id: string }>;

export default async function ProjectSettingsLayout({
	children,
	params,
	navbar,
}: { children: ReactNode; params: Params; navbar: ReactNode }) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<>
			{navbar}
			<div className="flex size-full bg-white/70 overflow-hidden rounded-[12px]">
				<Menu projectId={projectId} />
				<div className="w-full px-[12px] py-[8px]">{children}</div>
			</div>
		</>
	);
}
