'use client';

import { CreateSupplyOrderButton } from '@/app-configuration/create-buttons/create-supply-order-button';
import { useGetProjectResources } from '@manage-easy/sdk/hooks/projectsResources';

export function CreateProjectSupplyOrderButton({
	projectId,
}: { projectId: number }) {
	const { data } = useGetProjectResources({
		projectId,
	});

	if (!data) {
		return null;
	}

	return <CreateSupplyOrderButton resources={data} projectId={projectId} />;
}
