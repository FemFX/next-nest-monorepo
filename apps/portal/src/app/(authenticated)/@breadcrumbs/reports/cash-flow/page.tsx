import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';

export default function BreadcrumbSlot() {
	return (
		<BreadcrumbSlotTemplate
			items={[
				{ label: 'Финансы', href: routes.finances },
				{ label: 'Движение денежных средств' },
			]}
		/>
	);
}
