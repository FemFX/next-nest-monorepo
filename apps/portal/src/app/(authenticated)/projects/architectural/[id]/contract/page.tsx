import { routes } from '@/lib/routes';
import { ScrollArea } from '@manage-easy/ui';
import { ArchitecturalProjectNavBar } from '../_components/architectural-project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';
import { ArchitecturalProjectContractInnerPage } from './_inner';

export const generateMetadata = generateProjectMetadata('Договор');

type Params = Promise<{ id: string }>;

export default async function ArchitecturalProjectContractPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const architecturalProjectId = Number(id);
	const pathname = routes.architecturalProjectContract(id);

	return (
		<>
			<ArchitecturalProjectNavBar
				selectedTab="contract"
				architecturalProjectId={architecturalProjectId}
				pathname={pathname}
			/>
			<ScrollArea className="size-full">
				<ArchitecturalProjectContractInnerPage
					architecturalProjectId={architecturalProjectId}
				/>
			</ScrollArea>
		</>
	);
}
