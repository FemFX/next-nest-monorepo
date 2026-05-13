import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { SegmentedRadioGroup } from '@gravity-ui/uikit';
import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateProjectDocumentationFile } from '@manage-easy/sdk/hooks/projectDocumentationFiles';
import type { CreateProjectDocumentationFileDto } from '@manage-easy/sdk/types';
import { createProjectDocumentationFileDtoSchema } from '@manage-easy/sdk/zod';
import { useState } from 'react';

export function CreateProjectDocumentationForm({
	onSuccess,
	projectId,
}: {
	onSuccess?: () => void;
	projectId: number;
}) {
	const [needBeforeStart, setNeedBeforeStart] = useState(false);
	const form = useForm<CreateProjectDocumentationFileDto>({
		resolver: zodResolver(createProjectDocumentationFileDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			needBeforeStart: false,
		},
	});
	const title = form.watch('title');
	const { mutateAsync: createProjectDocumentation } =
		useCreateProjectDocumentationFile({
			mutation: {
				onSuccess: () => {
					onSuccess?.();
					form.reset();
				},
			},
		});

	return (
		<FormWrapper
			disabled={!title}
			form={form}
			onSubmit={(data) =>
				createProjectDocumentation({
					data: {
						...data,
						needBeforeStart,
					},
					projectId,
				})
			}
		>
			<FormField required label="Название">
				<TextInput control={form.control} name="title" />
			</FormField>
			<FormField
				required
				label="Когда требуется?"
				labelHelpPopover="Если выбрать «До выхода на объект», проект нельзя будет запустить без загруженного файла"
			>
				<SegmentedRadioGroup
					size="m"
					name="needBeforeStart"
					onUpdate={(value) => setNeedBeforeStart(value === 'true')}
					value={needBeforeStart ? 'true' : 'false'}
					options={[
						{ value: 'true', content: 'До выхода на объект' },
						{ value: 'false', content: 'В любое время' },
					]}
				/>
			</FormField>
		</FormWrapper>
	);
}
