'use client';
import {
	EditableDefinitionList,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetSetting,
	useSetSettingValue,
} from '@manage-easy/sdk/hooks/settings';
import { ConfigurationKey } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useCallback } from 'react';

export type FormState = {
	value?: string;
};

export function SettingsInner() {
	const { data } = useGetSetting(ConfigurationKey.PortalTitle);
	const { mutateAsync: update, isPending } = useSetSettingValue();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await update({
				key: ConfigurationKey.PortalTitle,
				data: { value: values.value },
			});
		},
		[update],
	);

	if (!data) {
		return null;
	}

	return (
		<EditableDefinitionList
			entity={data}
			onSave={onSave}
			isLoading={isPending}
			responsive
			nameMaxWidth={225}
			className="py-[16px]"
			items={[
				{
					name: 'Название портала',
					content: data.value,
					form: (
						<TextInputEditableField<FormState>
							controlProps={{ maxLength: 20 }}
							path="value"
						/>
					),
					paths: ['value'],
				},
				{
					name: 'Настройки вывода валюты',
					content: formatPrice(1234.56, {
						maximumFractionDigits: 2,
					}),
				},
				{
					name: 'Часовой пояс по умолчанию',
					content: '(UTC +03:00) Moscow - 23:36 (11:36 pm)',
				},
				{
					name: 'Формат вывода даты и времени',
					content: 'DD.MM.YYYY',
				},
			]}
		/>
	);
}
