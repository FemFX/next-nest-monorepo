import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';

export default function BreadcrumbSlot() {
	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.projects, label: 'Проекты' },
				{ label: 'Проектирование' },
			]}
		/>
	);
}
