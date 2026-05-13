import { ReactNode } from 'react';
import { SettingsAside } from './_components/aside';

export default function SettingsLayout({
	children,
	navbar,
}: { children: ReactNode; navbar: ReactNode }) {
	return (
		<>
			{navbar}
			<div className="flex max-md:flex-col h-full gap-[24px] overflow-hidden">
				<SettingsAside />
				{children}
				{/*<div className="relative flex size-full rounded-[8px] bg-white px-[24px] py-[12px] overflow-hidden">*/}
				{/*	{children}*/}
				{/*</div>*/}
			</div>
		</>
	);
}
