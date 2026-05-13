'use client';

import { Breadcrumbs, BreadcrumbsItem } from '@gravity-ui/uikit';
import Link from 'next/link';

export type BreadcrumbsItems = { href?: string; label: string }[];

function RouterLink({ label, href }: { href?: string; label: string }) {
	if (href) {
		return (
			<Link href={href} passHref legacyBehavior>
				<BreadcrumbsItem>{label}</BreadcrumbsItem>
			</Link>
		);
	}

	return <BreadcrumbsItem>{label}</BreadcrumbsItem>;
}

export function BreadcrumbsTemplate({
	items,
}: {
	items: BreadcrumbsItems;
}) {
	return (
		<Breadcrumbs
			className="max-md:max-w-[250px] max-w-[512px] pr-2! pl-0! py-[5px]! items-center"
			showRoot
			itemComponent={RouterLink}
		>
			{items.map((item) => (
				<RouterLink key={`${item.label}-${item.href}`} {...item} />
			))}
		</Breadcrumbs>
	);
}
