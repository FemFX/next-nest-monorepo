import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';

export default function BreadcrumbSlot() {
	return (
		<BreadcrumbSlotTemplate
			items={[
				{ label: 'Мой профиль', href: routes.profile },
				{ label: 'Связанные аккаунты' },
			]}
		/>
	);
}
