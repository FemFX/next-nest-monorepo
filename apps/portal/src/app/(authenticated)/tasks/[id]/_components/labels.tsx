'use client';
import { LabelSelect } from '@/app-configuration/form-controls/task-label';
import { TaskLabel } from '@/components/task-label';
import { OverflowList } from '@/components/ui/overflow-list';
import { Button, DropdownMenu, Text } from '@gravity-ui/uikit';
import {
	useGetLabelsOnTask,
	useSetLabelsOnTask,
} from '@manage-easy/sdk/hooks/tasks';

export function TaskLabels({ taskId }: { taskId: number }) {
	const { data: labels } = useGetLabelsOnTask(taskId);
	const { mutateAsync: setLabels } = useSetLabelsOnTask();

	const labelIds = (labels ?? [])
		.filter((l) => !l.isSystem)
		.map((l) => l.id.toString());

	return (
		<>
			<div className="my-4 flex w-full items-center gap-2">
				<Text variant="subheader-2">Метки</Text>
				<div className="max-w-[500px]! w-full">
					<LabelSelect
						defaultValue={labelIds}
						value={labelIds}
						size="m"
						onSuccess={(data) =>
							setLabels({
								taskId,
								data: { labelIDs: [...labelIds.map(Number), data.id] },
							})
						}
						multiple={true}
						onUpdate={async (e) => {
							await setLabels({
								taskId,
								data: { labelIDs: e.map(Number) },
							});
						}}
					/>
				</div>
			</div>
			<div className="max-w-[450px]">
				{labels && labels.length > 0 && (
					<OverflowList
						className="mb-2 flex items-center gap-3"
						items={labels ?? []}
						// overflowRenderer={(items) => <Button>+ {items.length}</Button>}
						overflowRenderer={(items) => (
							<DropdownMenu
								items={items.map((item) => ({
									className: 'mt-1',
									action: () => {},
									text: (
										<TaskLabel
											labelId={item.id}
											taskId={taskId}
											key={item.id}
											color={item.color}
											title={item.title}
										/>
									),
								}))}
								// popupProps={{
								// 	placement: 'top-start',
								// }}
								renderSwitcher={(props) => (
									<Button className="g-avatarStack__moreButton" {...props}>
										+ {items.length}
									</Button>
								)}
							/>
						)}
						itemRenderer={(label) => (
							<TaskLabel
								labelId={label.id}
								taskId={taskId}
								key={label.id}
								color={label.color}
								title={label.title}
							/>
						)}
					/>
				)}
			</div>
		</>
	);
}
