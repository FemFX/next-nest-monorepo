import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { TextArea, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { UpdateProjectWorkDto } from '@manage-easy/sdk/types';
import { updateProjectWorkDtoSchema } from '@manage-easy/sdk/zod';
import { useQueryClient } from '@tanstack/react-query';

export const CommentProjectWorkForm = ({
	initialComment,
	workId,
	projectId,
	onClose,
}: {
	initialComment: string;
	workId: number;
	projectId: number;
	onClose: () => void;
}) => {
	const queryClient = useQueryClient();
	const { mutateAsync: updateProjectWork } = useUpdateProjectWork({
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

	const form = useForm<UpdateProjectWorkDto>({
		resolver: zodResolver(updateProjectWorkDtoSchema),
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
				await updateProjectWork({
					id: workId,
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
