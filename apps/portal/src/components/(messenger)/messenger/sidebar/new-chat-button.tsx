import { Pencil, Person, Persons } from '@gravity-ui/icons';
import { Button, DropdownMenu, Icon } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

export function NewChatButton({
	isShown,
	onCreateChannel,
	onCreateGroup,
	onCreateP2P,
}: {
	isShown: boolean;
	onCreateChannel: () => void;
	onCreateGroup: () => void;
	onCreateP2P: () => void;
}) {
	return (
		<DropdownMenu
			switcherWrapperClassName={cn(
				'duration-[0.25s] ease-[cubic-bezier(0.34,1.56,0.64,1)] absolute bottom-4 right-4 translate-y-20 transition-transform',
				{
					'translate-y-0': isShown,
				},
			)}
			renderSwitcher={(props) => (
				<Button
					{...props}
					view="action"
					size="xl"
					pin="circle-circle"
					tabIndex={-1}
				>
					<Icon data={Pencil} size={24} />
				</Button>
			)}
			popupProps={{ placement: 'top-end' }}
			items={[
				{
					iconStart: <Icon size={16} data={Pencil} className="mr-1.5" />,
					action: onCreateChannel,
					text: 'Создать канал',
				},
				{
					iconStart: <Icon size={16} data={Persons} className="mr-1.5" />,
					action: onCreateGroup,
					text: 'Создать чат',
				},
				{
					iconStart: <Icon size={16} data={Person} className="mr-1.5" />,
					action: onCreateP2P,
					text: 'Написать сообщение',
				},
			]}
		/>
	);
}
