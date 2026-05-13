'use client';

import { Text } from '@gravity-ui/uikit';
import {
	useGetProject,
	useGetProjectFinances,
} from '@manage-easy/sdk/hooks/projects';
import { formatPrice } from '@manage-easy/utils';

export function ProjectFinancesInfo({
	projectId,
}: {
	projectId: number;
}) {
	const { data: project } = useGetProject(projectId);
	const { data: finances } = useGetProjectFinances(projectId);

	const outcome = finances?.outcome ?? 0;
	const income = finances?.income ?? 0;
	const margin = finances?.margin ?? 0;
	const amount = project?.amount ?? 0;

	return (
		<div className="flex justify-between px-4 py-2">
			<Text variant="subheader-1">Потрачено: {formatPrice(outcome)}</Text>
			<Text variant="subheader-2">
				Получено: {formatPrice(income)} / {formatPrice(amount)}
			</Text>
			<Text variant="subheader-1">
				Прибыль: {formatPrice(margin)} / {formatPrice(margin)}
			</Text>
		</div>
	);
}
