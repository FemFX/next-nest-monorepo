import { KanbanItem } from '@/components/kanban/card';
import {
	SortableContext,
	verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ScrollArea } from '@manage-easy/ui';

export function KanbanColumn<
	TStatus extends string,
	TEntity extends { id: number },
>({
	column,
	items,
	isDisabled,
	draggable = false,
	CardComponent,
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
	}>;
}) {
	return (
		<div
			className={cn(
				'h-full w-[calc(350px+16px+16px)] shrink-0 select-none list-none',
			)}
		>
			<Card
				view="clear"
				className="size-full overflow-hidden bg-white/70! pb-2"
			>
				<div
					className={cn(
						'mb-[16px] flex h-[44px] min-h-[44px] w-full items-center justify-center gap-[8px] border-b-[3px] bg-white/50 px-[16px] backdrop-blur-sm',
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
				<SortableContext items={items} strategy={verticalListSortingStrategy}>
					<ScrollArea
						className="h-full w-[calc(350px+16px+16px)]"
						type="always"
					>
						<div className="flex h-full w-[calc(350px+16px+16px)] flex-col px-[16px] pb-[54px]">
							{items.map((task) => (
								<KanbanItem
									key={task.id}
									item={task}
									CardComponent={CardComponent}
								/>
							))}
						</div>
					</ScrollArea>
				</SortableContext>
			</Card>
		</div>
	);
}
