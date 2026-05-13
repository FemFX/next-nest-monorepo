import { CreateButton } from '@/components/ui/create-button';
import { useCreateProjectSpecificationSection } from '@manage-easy/sdk/hooks/projectSpecificationSections';

export function AddSpecificationSectionButton({
	projectId,
}: {
	projectId: number;
}) {
	const { mutateAsync: createSpecificationSection } =
		useCreateProjectSpecificationSection();

	return (
		<CreateButton
			onClick={() =>
				createSpecificationSection({ projectId, data: { value: '' } })
			}
			size="m"
		>
			Добавить секцию
		</CreateButton>
	);
}
