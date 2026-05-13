import { TransactionsPageInner } from './_components/inner';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionFinancesPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const projectId = Number(id);
	return <TransactionsPageInner projectId={projectId} />;
}
