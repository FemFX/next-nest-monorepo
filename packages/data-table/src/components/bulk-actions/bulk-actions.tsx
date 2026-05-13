import { ActionsPanel } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import type { BulkActions } from '../../types';
import './bulk-actions.scss';
import { useMemo } from 'react';
import { useAgGridContext } from '../../context';

export function DataTableBulkActions<TData>({
	bulkActions,
}: {
	bulkActions: BulkActions<TData>;
}) {
	const { deselectAll, selectedRows } = useAgGridContext<TData>();

	const actions = useMemo(
		() =>
			bulkActions(selectedRows)
				.filter((e) => !e.hidden)
				.map((e) => ({
					id: e.id,
					button: {
						props: {
							children: e.text,
							onClick: e.action,
							view: e.view ?? 'normal-contrast',
						},
					},
					dropdown: {
						item: {
							action: e.action,
							text: e.text,
						},
					},
				})),
		[bulkActions, selectedRows],
	);

	return (
		<div
			className={cn('g-_data-table__bulk-actions', {
				'g-data-table__bulk-actions--hidden': selectedRows.length === 0,
			})}
		>
			<ActionsPanel
				className="data-table__actions-panel"
				renderNote={() => `Выбрано ${selectedRows.length} записей`}
				actions={actions}
				onClose={deselectAll}
			/>
		</div>
	);
}
