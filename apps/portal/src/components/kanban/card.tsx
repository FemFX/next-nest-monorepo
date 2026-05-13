import type {
	DraggableProvided,
	DraggableStateSnapshot,
} from '@hello-pangea/dnd';
import { cn } from '@manage-easy/cn';

export function KanbanItem<TEntity>({
	item,
	provided,
	snapshot,
	CardComponent,
	link,
}: {
	item: TEntity;
	provided?: DraggableProvided;
	snapshot?: DraggableStateSnapshot;
	CardComponent: React.ComponentType<{
		item: TEntity;
		className?: string;
		link?: (id: string | number) => string;
	}>;
	link?: (id: string | number) => string;
}) {
	return (
		<div
			className={cn('pb-[12px]')}
			{...provided?.draggableProps}
			{...provided?.dragHandleProps}
			ref={provided?.innerRef}
		>
			<CardComponent
				className={cn(
					'cursor-grab rounded-lg transition-shadow',
					'shadow-md hover:shadow-lg',
					{
						'shadow-lg': snapshot?.isDragging,
					},
				)}
				item={item}
				link={link}
			/>

			{/* <
        task={task}
        className={cn(
          'cursor-grab rounded-lg transition-shadow',
          'shadow-md hover:shadow-lg',
          {
            'shadow-lg': snapshot.isDragging,
          }
        )}
      /> */}
		</div>
	);
}
