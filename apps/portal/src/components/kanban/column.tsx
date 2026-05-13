import { Text } from '@gravity-ui/uikit';
import { Draggable, Droppable } from '@hello-pangea/dnd';
import { cn } from '@manage-easy/cn';
import { ScrollArea } from '@manage-easy/ui';

import { memo } from 'react';
import { KanbanItem } from './card';

function KanbanColumn<TStatus extends string, TEntity extends { id: number }>({
	column,
	items,
	isDisabled,
	draggable = false,
	CardComponent,
	small = false,
	link,
}: {
	column: {
		borderClassName: string;
		status: TStatus;
		title: string;
	};
	isDisabled: boolean;
	items: TEntity[];
	draggable?: boolean;
	CardComponent: React.ComponentType<{
		item: TEntity;
		link?: (id: string | number) => string;
	}>;
	small?: boolean;
	link?: (id: string | number) => string;
}) {
	return (
		<li
			className={cn('h-full shrink-0 select-none text-ellipsis', {
				'opacity-50': isDisabled,
				'w-[calc(350px+16px+16px)]': !small,
				'w-[calc(285px+12px+12px)]': small,
			})}
		>
			<div className="size-full overflow-hidden rounded-[8px] bg-white/70 pb-2">
				<div
					className={cn(
						'mb-[16px] flex h-[44px] min-h-[44px] w-full items-center justify-center gap-[8px] border-b-[3px] bg-white/50 px-[16px] backdrop-blur-sm',
						{
							'border-b-black/10': !column.borderClassName,
						},
						column.borderClassName,
					)}
				>
					<Text className="font-semibold!" variant="body-3">
						{column.title}
					</Text>
					<Text color="secondary" variant="body-3">
						{items.length}
					</Text>
				</div>
				<Droppable
					direction="vertical"
					droppableId={column.status}
					type="card"
					isDropDisabled={isDisabled}
					renderClone={(provided, snapshot, rubric) =>
						draggable ? (
							<KanbanItem
								item={items[rubric.source.index]}
								CardComponent={CardComponent}
								provided={provided}
								snapshot={snapshot}
								link={link}
							/>
						) : (
							<CardComponent link={link} item={items[rubric.source.index]} />
						)
					}
				>
					{(provided) => (
						<ScrollArea
							className={cn('h-full ', {
								'w-[calc(350px+16px+16px)]': !small,
								'w-[calc(285px+12px+12px)]': small,
							})}
							type="always"
						>
							<div
								ref={provided.innerRef}
								{...provided.droppableProps}
								className={cn('flex h-full flex-col px-[16px] pb-[54px]', {
									'w-[calc(350px+16px+16px)]': !small,
									'w-[calc(285px+12px+12px)]': small,
								})}
							>
								{items.map((task, index) => (
									<Draggable
										key={task.id}
										draggableId={task.id.toString()}
										index={index}
									>
										{(provided, snapshot) =>
											draggable ? (
												<KanbanItem
													item={task}
													CardComponent={CardComponent}
													provided={provided}
													snapshot={snapshot}
													link={link}
												/>
											) : (
												<CardComponent link={link} item={task} />
											)
										}
									</Draggable>
								))}
							</div>
						</ScrollArea>
					)}
				</Droppable>
			</div>
		</li>
	);
}

const genericMemo: <T>(component: T) => T = memo;

const MemorizedKanbanColumn = genericMemo(KanbanColumn);

export { MemorizedKanbanColumn as KanbanColumn };
