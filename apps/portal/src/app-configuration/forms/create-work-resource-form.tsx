'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, NumberInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateWorkResource } from '@manage-easy/sdk/hooks/workResources';
import type { CreateResourceOnWorkDto } from '@manage-easy/sdk/types';
import { createResourceOnWorkDtoSchema } from '@manage-easy/sdk/zod';

import { ResourceSelect } from '@/app-configuration/form-controls-hooked/resource';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { errorToast, successToast } from '@/lib/toaster';
import { SegmentedRadioGroup } from '@gravity-ui/uikit';
import { useState } from 'react';

export function CreateWorkResourceForm({
	onSuccess,
	workId,
}: {
	onSuccess?: () => void;
	workId: number;
}) {
	const [volumeFrozen, setVolumeFrozen] = useState(false);

	const form = useForm<CreateResourceOnWorkDto>({
		resolver: zodResolver(createResourceOnWorkDtoSchema),
		mode: 'onChange',
		defaultValues: {
			resourceId: undefined,
			volumeFrozen: false,
		},
	});

	const { mutateAsync: createResourceOnWork } = useCreateWorkResource({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
				successToast('works-create-success', 'Связь успешно создана');
			},
			onError: () => {
				errorToast('works-create-error', 'Не удалось создать связь');
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createResourceOnWork({
					workId,
					data: {
						...data,
						volumeFrozen,
					},
				})
			}
		>
			<FormField required label="Ресурс">
				<ResourceSelect
					control={form.control}
					name="resourceId"
					placeholder="Выберите ресурс"
					numberValue
					workId={workId}
				/>
			</FormField>
			<FormField required label="Объем">
				<NumberInput
					control={form.control}
					name="volume"
					allowNegative={false}
					placeholder="Введите объем"
				/>
			</FormField>
			<FormField
				label="Тип объема"
				labelHelpPopover="Зависимый - объем изменяется в зависимости от объема работы, независимый (фиксированный) - не зависит от объема работы"
			>
				<SegmentedRadioGroup
					size="m"
					name="volumeFrozen"
					onUpdate={(value) => setVolumeFrozen(value === 'true')}
					value={volumeFrozen ? 'true' : 'false'}
					options={[
						{ value: 'false', content: 'Зависимый' },
						{ value: 'true', content: 'Независимый (фикс)' },
					]}
				/>
			</FormField>
		</FormWrapper>
	);
}
