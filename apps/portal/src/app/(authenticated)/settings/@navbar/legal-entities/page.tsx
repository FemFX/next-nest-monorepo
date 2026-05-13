import { CreateCompanyButton } from '@/app-configuration/create-buttons/create-company-button';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';

export default async function ProjectsSettingsNavbarSlot() {
	return (
		<HeaderNavBar
			title="Реквизиты юр. лиц компании"
			top={{ right: <CreateCompanyButton />, search: true }}
		/>
	);
}
