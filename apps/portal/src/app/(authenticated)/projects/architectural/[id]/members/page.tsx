import { CreateArchitecturalProjectMemberButton } from '@/app-configuration/create-buttons/create-architectural-project-member-button';
import { ArchitecturalProjectMembersDataTable } from '@/app-configuration/data-tables/architectural-project-members';
import { routes } from '@/lib/routes';
import { ArchitecturalProjectNavBar } from '../_components/architectural-project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata('Участники');

type Params = Promise<{ id: string }>;

export default async function ArchitecturalProjectMembersPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const architecturalProjectId = Number(id);
	const pathname = routes.architecturalProjectMembers(id);

	return (
		<>
			<ArchitecturalProjectNavBar
				selectedTab="members"
				architecturalProjectId={architecturalProjectId}
				pathname={pathname}
				top={{
					right: (
						<CreateArchitecturalProjectMemberButton
							architecturalProjectId={architecturalProjectId}
						/>
					),
				}}
			/>
			<ArchitecturalProjectMembersDataTable
				architecturalProjectId={architecturalProjectId}
			/>
		</>
	);
}
