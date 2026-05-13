import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';

export default function BreadcrumbSlot() {
	return (
		<BreadcrumbSlotTemplate
			items={[{ href: '/supply', label: 'Снабжение' }, { label: 'Заказы' }]}
		/>
	);
}
