import { MutualSettlementsDataTable } from '@/app-configuration/data-tables/mutual-settlements';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionFinancesPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return <MutualSettlementsDataTable projectId={projectId} />;
}
