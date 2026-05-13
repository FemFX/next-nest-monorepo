import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CreateButton } from '@/components/ui/create-button';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { NumberInput, useForm } from '@manage-easy/hook-forms';
import { useCreateProjectSpecificationLines } from '@manage-easy/sdk/hooks/projectSpecificationLines';

const AddSpecificationLineModal = NiceModal.create<{ projectId: number }>(
	({ projectId }) => {
		const form = useForm<{ count: number }>({
			mode: 'onChange',
			defaultValues: {
				count: 5,
			},
		});
		const { mutateAsync: createProjectSpecificationLines } =
			useCreateProjectSpecificationLines({
				mutation: {
					onSuccess: () => {
						form.reset();
						return modal.hide();
					},
				},
			});

		const modal = useModal();
		return (
			<BaseDialogWrapper title="Добавить строки">
				<FormWrapper
					form={form}
					onSubmit={(data) =>
						createProjectSpecificationLines({
							projectId,
							data,
						})
					}
				>
					<NumberInput control={form.control} name="count" />
				</FormWrapper>
			</BaseDialogWrapper>
		);
	},
);

export function AddSpecificationsLineButton({
	projectId,
}: {
	projectId: number;
}) {
	return (
		<CreateButton
			onClick={() => NiceModal.show(AddSpecificationLineModal, { projectId })}
			size="m"
		>
			Добавить несколько строк
		</CreateButton>
	);
}
