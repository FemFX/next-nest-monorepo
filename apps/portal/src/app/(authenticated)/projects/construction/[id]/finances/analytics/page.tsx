import { ProjectConstructionFinancesAnalyticsPageInner } from './_components/inner';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionFinancesAnalyticsPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const projectId = Number(id);
	return (
		<ProjectConstructionFinancesAnalyticsPageInner projectId={projectId} />
	);
}
