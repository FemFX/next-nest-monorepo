import { zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateStageWork } from '@manage-easy/sdk/hooks/stageWorks';
import type {
	UpdateWorkOnStageDto,
	WorkOnStageEntity,
} from '@manage-easy/sdk/types';
import { updateWorkOnStageDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function EditWorkOnStageForm({
	workOnStage,
	onClose,
}: {
	workOnStage: WorkOnStageEntity;
	onClose: () => void;
}) {
	const form = useForm<UpdateWorkOnStageDto>({
		resolver: zodResolver(updateWorkOnStageDtoSchema),
		mode: 'onChange',
		defaultValues: {},
	});

	const { mutateAsync: updateWorkOnStage } = useUpdateStageWork({
		mutation: {
			onSuccess: async () => {
				onClose();
				form.reset();
			},
		},
	});

	return (
		<FormWrapper
			onClose={() => {
				form.reset({});
				onClose();
			}}
			submitButtonText="Обновить"
			form={form}
			onSubmit={(data) =>
				updateWorkOnStage({
					data,
					workId: workOnStage.work.id,
					stageId: workOnStage.stageId,
				})
			}
		>
			nothing
		</FormWrapper>
	);
}
