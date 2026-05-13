import { Bars, Bookmark, Gear, Persons } from '@gravity-ui/icons';
import { Button, DropdownMenu, Icon } from '@gravity-ui/uikit';

export function SidebarHeaderBurger({
	openSavedMessages,
	openContacts,
	openSettings,
}: {
	openSavedMessages: () => void;
	openContacts: () => void;
	openSettings: () => void;
}) {
	return (
		<DropdownMenu
			renderSwitcher={(props) => (
				<Button {...props} view="flat" size="l">
					<Icon size={18} data={Bars} />
				</Button>
			)}
			items={[
				{
					iconStart: <Icon size={16} data={Bookmark} className="mr-1.5" />,
					action: openSavedMessages,
					text: 'Избранное',
				},
				{
					iconStart: <Icon size={16} data={Persons} className="mr-1.5" />,
					action: openContacts,
					text: 'Контакты',
				},
				{
					iconStart: <Icon size={16} data={Gear} className="mr-1.5" />,
					action: openSettings,
					text: 'Настройки',
				},
			]}
		/>
	);
}
