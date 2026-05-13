import { CreateButton } from '@/components/ui/create-button';
import { useHandleProjectSpecificationLines } from '@manage-easy/sdk/hooks/projectSpecificationLines';

export function AddSpecificationLineButton({
	projectId,
}: {
	projectId: number;
}) {
	const { mutateAsync: handleProjectSpecificationLines } =
		useHandleProjectSpecificationLines();

	// TODO: optimistic update
	async function addLine(value: string) {
		await handleProjectSpecificationLines({
			projectId,
			data: {
				dataToCreate: [{ value }],
				dataToUpdate: [],
				dataToDelete: [],
			},
		});
	}

	return (
		<CreateButton
			onClick={async () => {
				await addLine('');
			}}
			size="m"
		>
			Добавить строку
		</CreateButton>
	);
}
