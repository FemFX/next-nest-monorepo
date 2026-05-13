import { FinancesDataTable } from '@/app-configuration/data-tables/finances';

type Params = Promise<{ id: string }>;

export default async function ConstructionProjectTransactionsPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return <FinancesDataTable projectId={projectId} />;
}
