import { PropsWithChildren } from 'react';
import { ChecklistWidget } from './(dashboard)/_components/checklist-widget';

type Params = Promise<{ id: string }>;

export default async function ProjectLayout({
	children,
	params,
}: PropsWithChildren<{ params: Params }>) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<>
			{children}
			<ChecklistWidget projectId={projectId} />
		</>
	);
}
