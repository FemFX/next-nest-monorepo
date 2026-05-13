import {
	Button,
	DropdownMenu,
	Progress,
	ProgressTheme,
	Text,
} from '@gravity-ui/uikit';
import type { ProjectEntity } from '@manage-easy/sdk/types';
import { Show } from '@manage-easy/ui';
import Link from 'next/link';

import { ProjectStatusLabel } from '@/app-configuration/labels/project-status';
import { ProjectLabel } from '@/components/project-label';
import { Card } from '@/components/ui/card';
import { OverflowList } from '@/components/ui/overflow-list';
import { UserAvatar } from '@/components/ui/user-avatar';
import { routes } from '@/lib/routes';
import { formatDateDefault } from '@manage-easy/utils';

export type ProjectCardProps = Pick<
	ProjectEntity,
	| 'id'
	| 'labels'
	| 'title'
	| 'description'
	| 'totalWorksCount'
	| 'members'
	| 'completedWorksCount'
	| 'tasksProgress'
	| 'worksProgress'
	| 'totalTasksCount'
	| 'status'
	| 'completedTasksCount'
	| 'deadline'
	| 'order'
>;

export const ProjectCard = ({
	item,
	isDragging = false,
}: { item: ProjectCardProps; isDragging?: boolean }) => {
	return isDragging ? (
		<InnerCard item={item} />
	) : (
		<Link
			href={routes.constructionProject(item.id)}
			tabIndex={0}
			prefetch={false}
			className="pb-[12px]"
		>
			<InnerCard item={item} />
		</Link>
	);
};

const getProgressTheme = (value: number): ProgressTheme => {
	if (value >= 75) return 'success';
	if (value <= 25) return 'warning';
	return 'info';
};

const InnerCard = ({ item }: { item: ProjectCardProps }) => (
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
				<Text
					title={item.title}
					variant="header-1"
					className="font-bold! line-clamp-2 select-none text-ellipsis"
				>
					{item.title}
				</Text>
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
				{item.description && item.description.trim().length > 0 && (
					<div className="text-wrap font-medium! leading-5! break-words py-[12px]">
						{item.description.length >= 90
							? `${item.description.substring(0, 87)}...`
							: item.description}
					</div>
				)}
				<div className="flex gap-8 pt-2">
					<div className="flex flex-col gap-2">
						<div>Дедлайн</div>
						<div className="font-bold">{formatDateDefault(item.deadline)}</div>
					</div>
					<div className="flex flex-col gap-2">
						<div>Статус</div>
						<ProjectStatusLabel size="xs" value={item.status} />
					</div>
				</div>
				<Show when={item.totalTasksCount > 0}>
					<div className="flex items-center gap-2 pt-[18px]">
						<Progress
							theme={getProgressTheme(item.tasksProgress)}
							className="h-2! w-full"
							value={item.tasksProgress}
						/>
						{item.tasksProgress.toFixed()}%
					</div>
					<div>
						{item.completedTasksCount}/{item.totalTasksCount} Задач выполнено
					</div>
				</Show>
				<Show when={item.totalWorksCount > 0}>
					<div className="flex items-center gap-2 pt-[16px]">
						<Progress
							theme={getProgressTheme(item.worksProgress)}
							className="h-2! w-full"
							value={item.worksProgress}
						/>
						{item.worksProgress.toFixed()}%
					</div>
					<div>
						{item.completedWorksCount}/{item.totalWorksCount} Работ выполнено
					</div>
				</Show>
			</div>
			<Show when={item.members && item.members.length > 0}>
				<div className="border-black/15 mt-[12px] border-t py-[12px]">
					<div>Участники</div>
					<div className="mt-[10px] flex gap-2">
						{item.members.map((member) => (
							<UserAvatar
								key={member.user.id}
								id={member.user.id}
								name={member.user.displayName}
								avatarId={member.user.avatarId ?? undefined}
							/>
						))}
					</div>
				</div>
			</Show>
		</div>
	</Card>
);
