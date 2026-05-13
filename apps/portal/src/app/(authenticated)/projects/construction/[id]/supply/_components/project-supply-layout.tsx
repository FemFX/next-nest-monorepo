'use client';

import { type ReactNode } from 'react';
import { Menu } from './menu';

export function ProjectSupplyLayout({
	children,
	navbar,
	projectId,
}: { children: ReactNode; navbar: ReactNode; projectId: number }) {
	return (
		<>
			{navbar}
			<div className="size-full flex overflow-x-auto rounded-[12px]">
				<Menu projectId={projectId} />
				<div className="w-full bg-white/70 px-[12px] py-[8px]">{children}</div>
			</div>
		</>
	);
}
