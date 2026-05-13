import { Pencil } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';

import { useEditableField } from '../../hooks/use-editable-field';

export function EditableFieldEditButton() {
	const { open } = useEditableField();

	return (
		<Tooltip content="Редактировать" openDelay={0}>
			<Button size="xs" view="flat-secondary" onClick={open}>
				<Icon data={Pencil} size={14} />
			</Button>
		</Tooltip>
	);
}
