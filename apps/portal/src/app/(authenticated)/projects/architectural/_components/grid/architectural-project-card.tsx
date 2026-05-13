import { Button, DropdownMenu, Text } from '@gravity-ui/uikit';
import type { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';
import Link from 'next/link';

import { ArchitecturalProjectStatusLabel } from '@/app-configuration/labels/architectural-project-status';
import { ProjectLabel } from '@/components/project-label';
import { Card } from '@/components/ui/card';
import { OverflowList } from '@/components/ui/overflow-list';
import { Show } from '@manage-easy/gravity-ui-extended';
import { formatDateDefault } from '@manage-easy/utils';

export const ArchitecturalProjectCard = ({
	item,
	isDragging = false,
}: {
	item: ArchitecturalProjectEntity;
	isDragging?: boolean;
}) => {
	return isDragging ? (
		<InnerCard item={item} />
	) : (
		<Link
			href={`/projects/architectural/${item.id}`}
			tabIndex={0}
			prefetch={false}
			className="pb-[12px]"
		>
			<InnerCard item={item} />
		</Link>
	);
};
const InnerCard = ({ item }: { item: ArchitecturalProjectEntity }) => (
	<Card
		view="raised"
		type="action"
		className="group w-full max-w-[400px] cursor-pointer"
	>
		<div className="flex h-full flex-col justify-between px-[16px] py-[14px]">
			<Show when={item.labels.length > 0}>
				<OverflowList
					className="mb-2 flex flex-wrap items-center gap-2"
					items={item.labels ?? []}
					overflowRenderer={(items) => (
						<DropdownMenu
							onSwitcherClick={(e) => e.stopPropagation()}
							items={items.map((item) => ({
								className: 'mt-1',
								action: () => {},
								text: (
									<ProjectLabel
										key={item.id}
										labelId={item.id}
										color={item.color}
										title={item.title}
									/>
								),
							}))}
							renderSwitcher={(props) => (
								<Button
									size="s"
									className="g-avatarStack__moreButton"
									{...props}
								>
									+ {items.length}
								</Button>
							)}
						/>
					)}
					itemRenderer={(label) => (
						<ProjectLabel
							key={label.id}
							labelId={label.id}
							color={label.color}
							title={label.title}
						/>
					)}
				/>
			</Show>
			<div className="flex justify-between">
				<div className="flex gap-4">
					<Text
						title={item.title}
						variant="header-1"
						className="font-bold! line-clamp-2 select-none text-ellipsis"
					>
						{item.title}
					</Text>
				</div>
				{/*<DropdownMenu*/}
				{/*  size="m"*/}
				{/*  items={[]}*/}
				{/*  renderSwitcher={(props) => (*/}
				{/*    <Button {...props} size="m" view="flat">*/}
				{/*      <Icon data={EllipsisVertical} size={16} />*/}
				{/*    </Button>*/}
				{/*  )}*/}
				{/*/>*/}
			</div>
			<div className="flex flex-col">
				{item.description && (
					<div className="text-wrap font-medium! leading-5! break-words py-[12px]">
						{item.description.length >= 90
							? `${item.description.substring(0, 87)}...`
							: item.description}
					</div>
				)}
				<div className="flex gap-8 pt-2">
					{item.deadline && (
						<div className="flex flex-col gap-2">
							<div>Дедлайн</div>
							<div className="font-bold">
								{formatDateDefault(item.deadline)}
							</div>
						</div>
					)}
					<div className="flex flex-col gap-2">
						<div>Статус</div>
						<ArchitecturalProjectStatusLabel size="xs" value={item.status} />
					</div>
				</div>
			</div>
		</div>
	</Card>
);
