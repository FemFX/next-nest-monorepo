import { Plus } from '@gravity-ui/icons';
import { Button, type ButtonButtonProps, Icon } from '@gravity-ui/uikit';

export function CreateButton({
	children,
	view,
	size,
	...props
}: ButtonButtonProps) {
	return (
		<Button size={size ?? 'l'} view={view || 'action'} {...props}>
			<Icon data={Plus} size={size === 's' ? 14 : undefined} />
			{children}
		</Button>
	);
}
