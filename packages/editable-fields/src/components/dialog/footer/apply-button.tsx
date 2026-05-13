import { Button } from '@gravity-ui/uikit';

import { useEditable } from '../../../hooks/use-editable';

export function EditableFieldDialogApplyButton({
	text = 'Сохранить',
}: {
	text?: string;
}) {
	const { isLoading } = useEditable();

	return (
		<div className="g-dialog-footer__button g-dialog-footer__button_action_apply">
			<Button
				className="g-dialog-footer__button-apply g-dialog-footer__button-apply_preset_default"
				loading={isLoading}
				pin="round-round"
				size="l"
				type="submit"
				view="action"
				width="max"
			>
				{text}
			</Button>
		</div>
	);
}
