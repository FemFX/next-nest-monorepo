import { SidebarTrigger } from '@manage-easy/ui';
import { BreadcrumbsItems, BreadcrumbsTemplate } from './breadcrumbs';

export function BreadcrumbSlotTemplate({
	items,
}: {
	items: BreadcrumbsItems;
}) {
	return (
		<div className="flex items-center gap-2 rounded-[8px]! bg-white pl-[4px] pr-[2px]">
			<SidebarTrigger />
			<BreadcrumbsTemplate items={items} />
		</div>
	);
}

export function RootBreadcrumbSlotTemplate() {
	return (
		<div className="flex items-center gap-2 rounded-[8px]! bg-white pl-[4px] pr-[2px]">
			<SidebarTrigger />
			<BreadcrumbsTemplate items={[{ label: 'Обзор' }]} />
		</div>
	);
}
