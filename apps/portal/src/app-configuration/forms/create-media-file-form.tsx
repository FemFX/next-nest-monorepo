import { FormField, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { useCreateProjectMediaFromFile } from '@manage-easy/sdk/hooks/projectMedia';
import { CreateProjectMediaFromFileDto } from '@manage-easy/sdk/types';
import { createProjectMediaFromFileDtoSchema } from '@manage-easy/sdk/zod';
import { ProjectStageSelect } from '../form-controls-hooked/project-stage';
import { ProjectWorkSelect } from '../form-controls-hooked/project-work';

export function CreateMediaFileForm({
	fileId,
	projectId,
	onSuccess,
}: {
	fileId: number;
	projectId: number;
	onSuccess?: () => void;
}) {
	const form = useForm<CreateProjectMediaFromFileDto>({
		resolver: zodResolver(createProjectMediaFromFileDtoSchema),
		mode: 'onChange',
		defaultValues: {
			workId: undefined,
			stageId: undefined,
			reportId: undefined,
		},
	});

	const { mutateAsync: createProjectMediaFromFile } =
		useCreateProjectMediaFromFile({
			mutation: {
				onSuccess: async () => {
					form.reset();
					onSuccess?.();
				},
			},
		});

	return (
		<FormWrapper
			// hideSubmitButton={!projectId}
			form={form}
			onSubmit={(data) =>
				createProjectMediaFromFile({
					data,
					fileId,
				})
			}
		>
			{/* {!projectId ? (
				<ProjectsList name="projectId" control={form.control} />
			) : ( */}
			<>
				<FormField label="Этап" required>
					<ProjectStageSelect
						projectId={projectId}
						control={form.control}
						name="stageId"
					/>
				</FormField>
				<FormField label="Работа" required>
					<ProjectWorkSelect
						projectId={projectId}
						control={form.control}
						name="workId"
					/>
				</FormField>
				{/* <FormField label="Отчет" required>
					<ProjectReportSelect
						projectId={projectId}
						control={form.control}
						name="reportId"
					/>
				</FormField> */}
			</>
			{/* )} */}
		</FormWrapper>
	);
}
