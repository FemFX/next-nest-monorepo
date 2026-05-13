import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { TextArea, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateProjectResource } from '@manage-easy/sdk/hooks/projectsResources';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { UpdateProjectResourceDto } from '@manage-easy/sdk/types';
import { updateProjectResourceDtoSchema } from '@manage-easy/sdk/zod';
import { useQueryClient } from '@tanstack/react-query';

export const CommentProjectResourceForm = ({
	initialComment,
	resourceId,
	projectId,
	onClose,
}: {
	initialComment: string;
	resourceId: number;
	projectId: number;
	onClose: () => void;
}) => {
	const queryClient = useQueryClient();
	const { mutateAsync: updateProjectResource } = useUpdateProjectResource({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getProjectStagesQueryKey(projectId),
				});
				form.reset();
				onClose();
			},
		},
	});

	const form = useForm<UpdateProjectResourceDto>({
		resolver: zodResolver(updateProjectResourceDtoSchema),
		mode: 'onChange',
		defaultValues: {
			comment: initialComment,
		},
	});

	return (
		<FormWrapper
			submitButtonText="Сохранить"
			form={form}
			onSubmit={async (data) => {
				await updateProjectResource({
					id: resourceId,
					data: { comment: data.comment },
				});
				onClose();
			}}
		>
			<TextArea
				control={form.control}
				name="comment"
				placeholder="Введите примечание"
			/>
		</FormWrapper>
	);
};
