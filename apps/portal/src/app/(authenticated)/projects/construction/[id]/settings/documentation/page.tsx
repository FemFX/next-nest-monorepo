import { CreateProjectDocumentationButton } from '@/app-configuration/create-buttons/create-project-documentation-button';
import { ProjectDocumentationsDataTable } from '@/app-configuration/data-tables/project-documentations';
import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import { generateProjectMetadata } from '../../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata(
	'Документация | Настройки',
);

type Params = Promise<{ id: string }>;

export default async function ProjectDocumentationPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;

	return (
		<div className="flex flex-col gap-[12px] h-full">
			<Card
				view="raised"
				className="w-full flex px-[16px] py-[12px] justify-between items-center gap-[16px]"
			>
				<Text variant="subheader-3">Проектная документация</Text>
				<CreateProjectDocumentationButton projectId={Number(id)} />
			</Card>
			<ProjectDocumentationsDataTable projectId={Number(id)} />
		</div>
	);
}
