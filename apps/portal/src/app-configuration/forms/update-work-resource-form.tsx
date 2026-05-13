import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, NumberInput, Switch } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateWorkResource } from '@manage-easy/sdk/hooks/workResources';
import type {
	ResourceOnWorkEntity,
	UpdateResourceOnWorkDto,
} from '@manage-easy/sdk/types';
import { updateResourceOnWorkDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function EditResourceOnWorkForm({
	resourceOnWork,
	onClose,
}: {
	resourceOnWork: ResourceOnWorkEntity;
	onClose: () => void;
}) {
	const form = useForm<UpdateResourceOnWorkDto>({
		resolver: zodResolver(updateResourceOnWorkDtoSchema),
		mode: 'onChange',
		defaultValues: {
			volumeFrozen: resourceOnWork.volumeFrozen,
			volume: resourceOnWork.volume,
		},
	});

	// useEffect(() => {
	//   form.reset({
	//     volumeFrozen: resourceOnWork.volumeFrozen,
	//     quantity: resourceOnWork.quantity,
	//   });
	// }, [resourceOnWork, form]);

	const { mutateAsync: updateResourceOnWork } = useUpdateWorkResource({
		mutation: {
			onSuccess: async () => {
				onClose();
				form.reset();
			},
		},
	});
	form.watch('volumeFrozen');
	return (
		<FormWrapper
			onClose={() => {
				form.reset({
					volumeFrozen: resourceOnWork.volumeFrozen,
					volume: resourceOnWork.volume,
				});
				onClose();
			}}
			submitButtonText="Обновить"
			form={form}
			onSubmit={(data) =>
				updateResourceOnWork({
					data,
					workId: resourceOnWork.workId,
					resourceId: resourceOnWork.resource.id,
				})
			}
		>
			<div className="flex flex-col gap-4">
				<FormField direction="column" label="Количество">
					<NumberInput
						control={form.control}
						name="volume"
						placeholder="Введите количество"
					/>
				</FormField>
				<FormField direction="column">
					<Switch
						control={form.control}
						name="volumeFrozen"
						content="Количество ресурса зафиксировано?"
					/>
				</FormField>
			</div>
		</FormWrapper>
	);
}
