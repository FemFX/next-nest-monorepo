import { CreateProjectContactButton } from '@/app-configuration/create-buttons/create-project-contact-button';
import { ProjectContactsDataTable } from '@/app-configuration/data-tables/project-contacts';
import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import { generateProjectMetadata } from '../../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata('Контакты | Настройки');

type Params = Promise<{ id: string }>;

export default async function ProjectContactsPage({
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
				<Text variant="subheader-3">Контакты проекта</Text>
				<CreateProjectContactButton projectId={Number(id)} />
			</Card>
			<ProjectContactsDataTable projectId={Number(id)} />
		</div>
	);
}
