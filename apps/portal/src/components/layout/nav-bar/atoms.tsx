import type { ReactNode } from 'react';

import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

export function NavBarContainer({
	children,
	className,
}: { children: ReactNode; className?: string }) {
	return (
		<Card
			view="raised"
			className={cn('flex flex-col gap-[24px] px-[24px] py-[20px]', className)}
		>
			{children}
		</Card>
	);
}

export function NavBarTopSection({ children }: { children: ReactNode }) {
	return (
		<div className="flex min-h-[36px] items-center justify-between gap-[16px] max-md:overflow-x-scroll">
			{children}
		</div>
	);
}

export function NavBarTopLeft({ children }: { children: ReactNode }) {
	return <div className="flex items-center gap-[16px]">{children}</div>;
}
export function NavBarTopRight({ children }: { children: ReactNode }) {
	return <div className="flex items-center gap-[16px]">{children}</div>;
}

export function NavBarTitle({ children }: { children: ReactNode }) {
	return (
		<Text variant="header-2" className="line-clamp-2">
			{children}
		</Text>
	);
}

export function NavBarBottomSection({ children }: { children: ReactNode }) {
	return (
		<div className="flex items-center justify-between gap-[16px]">
			{children}
		</div>
	);
}

export function NavBarBottomLeft({ children }: { children: ReactNode }) {
	return <div className="flex items-center gap-[16px]">{children}</div>;
}

export function NavBarBottomRight({ children }: { children: ReactNode }) {
	return <div className="flex items-center gap-[16px]">{children}</div>;
}

export function NavBarSearchWrapper({ children }: { children: ReactNode }) {
	return <div className="flex items-center gap-[12px]">{children}</div>;
}
