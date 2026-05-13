import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import type {
	ProjectDocumentationFileEntity,
	UpdateProjectDocumentationFileDto,
} from '@manage-easy/sdk/types';
import { updateProjectDocumentationFileDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { SegmentedRadioGroup } from '@gravity-ui/uikit';
import { useUpdateProjectDocumentationFile } from '@manage-easy/sdk/hooks/projectDocumentationFiles';
import { useState } from 'react';

export function UpdateProjectDocumentationForm({
	id,
	projectId,
	initial,
	onSuccess,
}: {
	id: number;
	projectId: number;
	initial: ProjectDocumentationFileEntity;
	onSuccess?: () => void;
}) {
	const [needBeforeStart, setNeedBeforeStart] = useState(false);
	const form = useForm<UpdateProjectDocumentationFileDto>({
		resolver: zodResolver(updateProjectDocumentationFileDtoSchema),
		mode: 'onChange',
		values: initial,
	});

	const { mutateAsync: updateProjectDocumentationFile } =
		useUpdateProjectDocumentationFile({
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
			onSubmit={(data) =>
				updateProjectDocumentationFile({
					id,
					data: {
						...data,
						needBeforeStart,
					},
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
