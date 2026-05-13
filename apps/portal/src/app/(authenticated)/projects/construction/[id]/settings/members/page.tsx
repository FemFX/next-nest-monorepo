import { CreateProjectMemberButton } from '@/app-configuration/create-buttons/create-project-member-button';
import { ProjectMembersDataTable } from '@/app-configuration/data-tables/project-members';
import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import { generateProjectMetadata } from '../../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata(
	'Участники | Настройки',
);

type Params = Promise<{ id: string }>;

export default async function ProjectMembersPage({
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
				<Text variant="subheader-3">Участники проекта</Text>
				<CreateProjectMemberButton projectId={Number(id)} />
			</Card>
			<ProjectMembersDataTable projectId={Number(id)} />
		</div>
	);
}
