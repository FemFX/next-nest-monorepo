'use client';

import { LinkButton } from '@/components/ui/link-button';
import { Card, Divider, Select } from '@gravity-ui/uikit';
import { ScrollArea } from '@manage-easy/ui';
import { usePathname, useRouter } from 'next/navigation';
import { Fragment, PropsWithChildren, ReactNode } from 'react';

export function AsideMenu({
	links,
	children,
}: {
	links: {
		href: string;
		startsWith?: string;
		label: string;
		disabled?: boolean;
	}[];
	children?: ReactNode;
}) {
	// const isMobile = useMobile();

	// if (isMobile) {
	// 	return <MobileAsideMenu links={links}>{children}</MobileAsideMenu>;
	// }

	return (
		<Card view="raised" size="m" className="hidden! sm:block! w-[300px]">
			<ScrollArea className="h-fit py-[4px]">
				<div className="flex flex-col gap-1">
					{links.map((link, i) => (
						<Fragment key={link.href}>
							<div className="px-[4px]">
								<AsideButton
									href={link.href}
									startsWith={link.startsWith}
									disabled={link.disabled}
								>
									{link.label}
								</AsideButton>
							</div>
							{i !== links.length - 1 && <Divider />}
						</Fragment>
					))}
					{children}
				</div>
			</ScrollArea>
		</Card>
	);
}

function MobileAsideMenu({
	links,
	children,
}: {
	links: { href: string; label: string; disabled?: boolean }[];
	children?: ReactNode;
}) {
	const router = useRouter();
	const pathname = usePathname();

	return (
		<Card
			view="raised"
			size="m"
			className="flex flex-col gap-[12px] px-[8px] py-[12px]"
		>
			<Select
				value={[pathname]}
				onUpdate={(value) => router.push(value[0])}
				options={links.map((link) => ({
					value: link.href,
					content: link.label,
					disabled: link.disabled,
				}))}
				size="xl"
				width="max"
			/>
			{children}
		</Card>
	);
}

export function AsideButton({
	children,
	href,
	disabled,
	startsWith,
}: PropsWithChildren<{
	href: string;
	disabled?: boolean;
	startsWith?: string;
}>) {
	const pathname = usePathname();
	const isActive =
		pathname === href ||
		(startsWith !== undefined && pathname.startsWith(startsWith));
	return (
		<LinkButton
			className="justify-start! font-bold!"
			view="flat"
			width="max"
			size="l"
			href={href}
			disabled={disabled}
			selected={isActive}
		>
			{children}
		</LinkButton>
	);
}
