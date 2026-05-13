import { CreateUnitMeasureButton } from '@/app-configuration/create-buttons/create-unit-measure-button';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';

export default async function ProjectsSettingsNavbarSlot() {
	return (
		<HeaderNavBar
			title="Справочник единиц измерения"
			top={{ right: <CreateUnitMeasureButton />, search: true }}
		/>
	);
}
