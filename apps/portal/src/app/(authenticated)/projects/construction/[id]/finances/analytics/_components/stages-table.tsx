import { DiffCol } from '@/components/ui/diff-col';
import { Table } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useGetProjectStages } from '@manage-easy/sdk/hooks/projectsStages';
import { formatPrice } from '@manage-easy/utils';

export const StagesTable = ({ projectId }: { projectId: number }) => {
	const { data, isPending } = useGetProjectStages(projectId);
	return (
		<Table
			data={data ?? []}
			columns={[
				{
					id: 'stage',
					name: 'Этап',
					template: ({ title }) => title,
				},
				{
					id: 'planAmount',
					name: 'План',
					template: ({ amount }) =>
						formatPrice(amount, { maximumFractionDigits: 2 }),
				},
				{
					id: 'factAmount',
					name: 'Факт',
					template: ({ actualAmount, amount }) => (
						<DiffCol current={actualAmount} base={amount}>
							{formatPrice(actualAmount, { maximumFractionDigits: 2 })}
						</DiffCol>
					),
				},
				{
					id: 'diff',
					name: 'Отклонение',
					template: ({ actualAmount, amount }) => (
						<div
							className={cn({
								'text-[#BD0935]!': amount - actualAmount < 0,
								'text-[#2D8B5D]!': amount - actualAmount >= 0,
							})}
						>
							{formatPrice(amount - actualAmount)}
						</div>
					),
				},
				{
					id: 'completed',
					name: '% выполнения',
					template: ({ actualAmount, amount }) => {
						if (amount === 0) return '0 %';
						const percent = Number(((actualAmount / amount) * 100).toFixed(2));
						return (
							<div
								className={cn({
									'text-[#BD0935]!': percent > 100,
									'text-[#2D8B5D]!': percent <= 100,
								})}
							>
								{percent} %
							</div>
						);
					},
				},
			]}
		/>
	);
};
