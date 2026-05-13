import { Button } from '@gravity-ui/uikit';

import { useEditable } from '../../../hooks/use-editable';
import { useEditableField } from '../../../hooks/use-editable-field';

export function EditableFieldDialogCancelButton({
	text = 'Отмена',
}: {
	text?: string;
}) {
	const { isLoading } = useEditable();
	const { close } = useEditableField();

	return (
		<div className="g-dialog-footer__button g-dialog-footer__button_action_cancel">
			<Button
				onClick={close}
				loading={isLoading}
				pin="round-round"
				size="l"
				type="reset"
				view="flat"
				width="max"
			>
				{text}
			</Button>
		</div>
	);
}
