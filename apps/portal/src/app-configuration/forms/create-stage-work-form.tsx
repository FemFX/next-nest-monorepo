'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateStageWork } from '@manage-easy/sdk/hooks/stageWorks';
import type { CreateWorkOnStageDto } from '@manage-easy/sdk/types';
import { createWorkOnStageDtoSchema } from '@manage-easy/sdk/zod';

import { WorkSelect } from '@/app-configuration/form-controls-hooked/work';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function CreateStageWorkForm({
	onSuccess,
	stageId,
}: {
	onSuccess?: () => void;
	stageId: number;
}) {
	const form = useForm<CreateWorkOnStageDto>({
		resolver: zodResolver(createWorkOnStageDtoSchema),
		mode: 'onChange',
		defaultValues: {
			workId: undefined,
		},
	});
	const { mutateAsync: createWorkOnStage } = useCreateStageWork({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) => createWorkOnStage({ stageId, data })}
		>
			<FormField required label="Работа">
				<WorkSelect
					control={form.control}
					name="workId"
					placeholder="Выберите работу"
					numberValue
					stageId={stageId}
				/>
			</FormField>
		</FormWrapper>
	);
}
