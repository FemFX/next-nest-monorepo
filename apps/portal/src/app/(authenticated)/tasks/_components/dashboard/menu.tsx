import {
	TasksTab,
	useTasks,
} from '@/app/(authenticated)/tasks/_components/provider';
import {
	Archive,
	ChartPie,
	CircleCheck,
	Clock,
	EyeSlash,
	ListCheck,
	SquareCheck,
} from '@gravity-ui/icons';
import {
	ArrowToggle,
	Disclosure,
	Icon,
	type IconData,
	Menu,
} from '@gravity-ui/uikit';
import { useGetProjects } from '@manage-easy/sdk/hooks/projects';
import { useGetUsers } from '@manage-easy/sdk/hooks/users';
import { TaskableEntity } from '@manage-easy/sdk/types';

export type Tab = TasksTab | 'dashboard';

export function TasksDashboardMenu({
	view,
	setView,
	entity,
	setEntity,
	setUserId,
	userId,
}: {
	view: Tab;
	setView: (view: Tab) => void;
	userId: number | null;
	setUserId: (userId: number | null) => void;
	setEntity: (
		entity: {
			entityId: number;
			entityType: TaskableEntity;
		} | null,
	) => void;
	entity: {
		entityId: number;
		entityType: TaskableEntity;
	} | null;
}) {
	const tasks = useTasks();
	const { data: projects } = useGetProjects(
		{},
		{
			query: {
				select: (data) =>
					data.map((item) => ({
						title: item.title,
						id: item.id,
						count: item.totalTasksCount,
					})),
			},
		},
	);
	const { data: users } = useGetUsers(
		{},
		{
			query: {
				select: (data) =>
					data.map((item) => ({
						title: item.displayName,
						id: item.id,
					})),
			},
		},
	);
	return (
		<Menu size="xl">
			<Menu.Group>
				<ViewMenuItem
					currentView={view}
					view={TasksTab.My}
					setView={setView}
					icon={Archive}
					title="Мои задачи"
					count={tasks.my.count}
				/>
			</Menu.Group>
			<Menu.Group>
				<ViewMenuItem
					currentView={view}
					view={TasksTab.Assigned}
					setView={setView}
					icon={SquareCheck}
					title="Наблюдаю"
					count={tasks.assigned.count}
				/>
			</Menu.Group>
			<Menu.Group>
				<ViewMenuItem
					currentView={view}
					view={TasksTab.WaitingReview}
					setView={setView}
					icon={Clock}
					title="Принять работу"
					count={tasks.waitingReview.length}
				/>
			</Menu.Group>
			<Menu.Group>
				<ViewMenuItem
					currentView={view}
					view={TasksTab.All}
					setView={setView}
					icon={ListCheck}
					title="Все"
					count={tasks.all.length}
				/>
				<ViewMenuItem
					currentView={view}
					view={TasksTab.Completed}
					setView={setView}
					icon={CircleCheck}
					title="Завершенные"
					count={tasks.completed.length}
				/>
				<ViewMenuItem
					currentView={view}
					view={TasksTab.Archived}
					setView={setView}
					icon={EyeSlash}
					title="Архивированные"
					count={tasks.archived.length}
				/>
			</Menu.Group>
			<Menu.Group>
				<ViewMenuItem
					currentView={view}
					view="dashboard"
					setView={setView}
					icon={ChartPie}
					title="Статистика"
				/>
			</Menu.Group>
			<Menu.Group>
				<Disclosure size="l">
					<Disclosure.Summary>
						{(props) => (
							<Menu.Item>
								<button
									type="button"
									className="cursor-pointer! w-full! text-start!"
									{...props}
								>
									<ArrowToggle
										size={16}
										direction={props.expanded ? 'top' : 'bottom'}
										className="mr-2"
									/>
									Проекты
								</button>
							</Menu.Item>
						)}
					</Disclosure.Summary>
					{(projects ?? []).map((project) => (
						<Menu.Item
							active={
								entity?.entityType === TaskableEntity.Project &&
								entity.entityId === project.id
							}
							onClick={() => {
								if (
									entity?.entityType === TaskableEntity.Project &&
									entity.entityId === project.id
								) {
									setEntity(null);
								} else {
									setUserId(null);
									setEntity({
										entityType: TaskableEntity.Project,
										entityId: project.id,
									});
								}
							}}
							iconEnd={project.count}
							key={project.id}
						>
							{project.title}
						</Menu.Item>
					))}
				</Disclosure>
			</Menu.Group>
			<Menu.Group>
				<Disclosure size="l">
					<Disclosure.Summary>
						{(props) => (
							<Menu.Item>
								<button
									type="button"
									className="cursor-pointer! w-full! text-start!"
									{...props}
								>
									<ArrowToggle
										size={16}
										direction={props.expanded ? 'top' : 'bottom'}
										className="mr-2"
									/>
									Пользователи
								</button>
							</Menu.Item>
						)}
					</Disclosure.Summary>
					{(users ?? []).map((user) => (
						<Menu.Item
							onClick={() => {
								if (userId === user.id) {
									setUserId(null);
								} else {
									setUserId(user.id);
									setEntity(null);
								}
							}}
							active={userId === user.id}
							key={user.id}
						>
							{user.title}
						</Menu.Item>
					))}
				</Disclosure>
			</Menu.Group>
		</Menu>
	);
}

function ViewMenuItem({
	icon,
	currentView,
	view,
	setView,
	title,
	count,
}: {
	icon: IconData;
	currentView: TasksTab | 'dashboard';
	view: TasksTab | 'dashboard';
	setView: (view: TasksTab | 'dashboard') => void;
	title: string;
	count?: number;
}) {
	return (
		<Menu.Item
			active={currentView === view}
			onClick={() => setView(view)}
			iconStart={<Icon data={icon} className="mr-1.5" />}
			iconEnd={count}
		>
			{title}
		</Menu.Item>
	);
}
