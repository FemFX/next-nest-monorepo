import { CreatePaymentStageButton } from '@/app-configuration/create-buttons/create-payment-stage-button';
import { routes } from '@/lib/routes';
import { ArchitecturalProjectNavBar } from '../_components/architectural-project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';
import { TransactionsPageInner } from './_components/inner';

export const generateMetadata = generateProjectMetadata('Договор');

type Params = Promise<{ id: string }>;

export default async function ArchitecturalProjectContractPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const architecturalProjectId = Number(id);
	const pathname = routes.architecturalProjectFinances(id);

	return (
		<>
			<ArchitecturalProjectNavBar
				selectedTab="finances"
				architecturalProjectId={architecturalProjectId}
				pathname={pathname}
				top={{
					right: (
						<CreatePaymentStageButton
							size="m"
							architecturalProjectId={architecturalProjectId}
						/>
					),
				}}
			/>

			<TransactionsPageInner architecturalProjectId={architecturalProjectId} />
		</>
	);
}
