import { DatePicker, zodResolver } from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import {
	ProjectWorkStatus,
	type UpdateProjectWorkDto,
} from '@manage-easy/sdk/types';
import { updateProjectWorkDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { useQueryClient } from '@tanstack/react-query';

export function StartProjectWorkForm({
	workId,
	projectId,
	defaultValue,
	onSuccess,
}: {
	workId: number;
	projectId: number;
	defaultValue: Date;
	onSuccess?: () => void;
}) {
	const queryClient = useQueryClient();
	const form = useForm<UpdateProjectWorkDto>({
		resolver: zodResolver(updateProjectWorkDtoSchema),
		mode: 'onChange',
		defaultValues: { factStartedAt: defaultValue },
	});

	const { mutateAsync: startWork } = useUpdateProjectWork({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
				await queryClient.invalidateQueries({
					queryKey: getProjectStagesQueryKey(projectId),
				});
			},
		},
	});

	return (
		<FormWrapper
			submitButtonText="Сохранить"
			form={form}
			onSubmit={(data) =>
				startWork({
					id: workId,
					data: {
						factStartedAt: data.factStartedAt,
						status: ProjectWorkStatus.InProgress,
					},
				})
			}
		>
			<FormField label="Дата начала" required>
				<DatePicker
					className="w-full"
					control={form.control}
					name="factStartedAt"
				/>
			</FormField>
		</FormWrapper>
	);
}
