'use client';
import { routes } from '@/lib/routes';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Dialog, useMobile } from '@gravity-ui/uikit';
import { For } from '@manage-easy/gravity-ui-extended';
import { useGetContactsOptions } from '@manage-easy/sdk/hooks/contacts';
import { useGetCounterpartyOptions } from '@manage-easy/sdk/hooks/counterparties';
import { useGetProjectOptions } from '@manage-easy/sdk/hooks/projects';
import { useGetTasksOptions } from '@manage-easy/sdk/hooks/tasks';
import { useGetUsersOptions } from '@manage-easy/sdk/hooks/users';
import { Command } from 'cmdk';
import { useRouter } from 'next/navigation';
import { Fragment } from 'react';

const CreateArchitecturalProjectModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-architectural-project').then(
		(e) => e.CreateArchitecturalProjectModal,
	),
);
const CreateContactModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-contact').then(
		(e) => e.CreateContactModal,
	),
);
const CreateCounterpartyModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-counterparty').then(
		(e) => e.CreateCounterpartyModal,
	),
);
import { CreateBankAccountModal } from '@/app-configuration/create-buttons/create-finance-account-button';
import { useUser } from '@/components/providers/session.provider';
import { dynamicComponent } from '@/utils/dynamic-component';
import { Role } from '@manage-easy/sdk/types';
const CreateProjectModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project').then(
		(e) => e.CreateProjectModal,
	),
);
const CreateResourceModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-resource').then(
		(e) => e.CreateResourceModal,
	),
);
const CreateStageModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-stage').then(
		(e) => e.CreateStageModal,
	),
);
const CreateTaskModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-task').then(
		(e) => e.CreateTaskModal,
	),
);
const CreateLabelModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-task-label').then(
		(e) => e.CreateLabelModal,
	),
);
const CreateTransactionModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-transaction').then(
		(e) => e.CreateTransactionModal,
	),
);
const CreateTransactionCategoryModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-transaction-category').then(
		(e) => e.CreateTransactionCategoryModal,
	),
);
const CreateUnitMeasureModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-unit-measure').then(
		(e) => e.CreateUnitMeasureModal,
	),
);
const CreateUserModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-user').then(
		(e) => e.CreateUserModal,
	),
);
const CreateWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-work').then(
		(e) => e.CreateWorkModal,
	),
);

export const GlobalSearch = NiceModal.create(() => {
	const user = useUser();
	const role = user.role;
	const modal = useModal();
	const router = useRouter();

	const { data: projects } = useGetProjectOptions();
	const { data: tasks } = useGetTasksOptions();
	const { data: contacts } = useGetContactsOptions();
	const { data: users } = useGetUsersOptions();
	const { data: counterparties } = useGetCounterpartyOptions();

	const handleSelect = async (route: string) => {
		router.push(route);
		await modal.hide();
	};

	const hideArchitecturalProjects = ![
		Role.Admin,
		Role.Owner,
		Role.Director,
		Role.Manager,
		Role.Architect,
	].includes(role);

	const hideFinances = ![
		Role.Admin,
		Role.Owner,
		Role.Director,
		Role.Accountant,
	].includes(role);

	const hideSettings = ![Role.Admin, Role.Owner, Role.Director].includes(role);

	const staticPages = [
		{ name: 'Обзор', route: routes.dashboard },
		{ name: 'Финансы', route: routes.finances, hide: hideFinances },
		{ name: 'Проекты', route: routes.projects },
		{ name: 'Настройки', route: routes.settings, hide: hideSettings },
		{
			name: 'Настройки - единицы измерения',
			route: routes.unitMeasures,
			hide: hideSettings,
		},
		{
			name: 'Настройки - метки задач',
			route: routes.taskLabels,
			hide: hideSettings,
		},
		{
			name: 'Настройки - метки проектов',
			route: routes.projectLabels,
			hide: hideSettings,
		},
		{
			name: 'Настройки - юридические лица',
			route: routes.legalEntities,
			hide: hideSettings,
		},
		{ name: 'Мой профиль', route: routes.profile },
		{
			name: 'Мои профиль - активные сессии',
			route: routes.profileActiveSessions,
		},
		{
			name: 'Мой профиль - связанные аккаунты',
			route: routes.profileLinkedAccounts,
		},
		{ name: 'Мой профиль - безопасность', route: routes.profileSecurity },
		{ name: 'Корпоративный диск', route: routes.storage },
		{ name: 'Задачи', route: routes.tasks },
		{ name: 'Контакты', route: routes.contacts },
		{ name: 'Контрагенты', route: routes.counterparties },
		{
			name: 'Финансовые операции',
			route: routes.financeOperations,
			hide: hideFinances,
		},
		{
			name: 'Взаиморасчеты',
			route: routes.financeMutualSettlements,
			hide: hideFinances,
		},
		{
			name: 'Календарь финансов',
			route: routes.financeCalendar,
			hide: hideFinances,
		},
		{
			name: 'Бюджетирование',
			route: routes.financeBudgeting,
			hide: hideFinances,
		},
		{
			name: 'Отчет о прибылях и убытках (ПиУ)',
			route: routes.financeReportProfitAndLoss,
			hide: hideFinances,
		},
		{
			name: 'Отчет о движении денежных средств (ДДС)',
			route: routes.financeReportCashFlow,
			hide: hideFinances,
		},
		{ name: 'Номенклатура этапов', route: routes.stages },
		{ name: 'Номенклатура работ', route: routes.works },
		{ name: 'Номенклатура ресурсов', route: routes.resources },
		{ name: 'Снабжение - потребности', route: routes.supplyResourcesRequests },
		{ name: 'Снабжение - заказы', route: routes.supplyOrders },
		{ name: 'Проекты - строительство', route: routes.constructionProjects },
		{ name: 'Проекты - проектирование', route: routes.architecturalProjects },
		{
			name: 'Счета компании',
			route: routes.financeAccounts,
			hide: hideFinances,
		},
		{
			name: 'Статьи фин учета',
			route: routes.financeCategories,
			hide: hideFinances,
		},
		{ name: 'Пользователи', route: routes.users, hide: hideSettings },
	].filter((e) => !e.hide);

	const quickActions = [
		{
			name: 'Создать задачу',
			action: () => NiceModal.show(CreateTaskModal),
		},
		{
			name: 'Создать строительный проект',
			action: () => NiceModal.show(CreateProjectModal),
		},
		{
			name: 'Создать архитектурный проект',
			action: () => NiceModal.show(CreateArchitecturalProjectModal),
			hide: hideArchitecturalProjects,
		},
		{
			name: 'Создать контакт',
			action: () => NiceModal.show(CreateContactModal),
		},
		{
			name: 'Создать контрагента',
			action: () => NiceModal.show(CreateCounterpartyModal),
		},
		{
			name: 'Создать финансовый счет',
			action: () => NiceModal.show(CreateBankAccountModal),
		},
		{
			name: 'Создать номенклатуру ресурса',
			action: () => NiceModal.show(CreateResourceModal),
		},
		{
			name: 'Создать номенклатуру этапа',
			action: () => NiceModal.show(CreateStageModal),
		},
		{
			name: 'Создать метку задачи',
			action: () => NiceModal.show(CreateLabelModal),
			hide: hideSettings,
		},
		{
			name: 'Создать финансовую операцию: поступление',
			action: () => NiceModal.show(CreateTransactionModal, { type: 'income' }),
			hide: hideFinances,
		},
		{
			name: 'Создать финансовую операцию: расход',
			action: () => NiceModal.show(CreateTransactionModal, { type: 'outcome' }),
			hide: hideFinances,
		},
		{
			name: 'Создать финансовую операцию: перевод',
			action: () =>
				NiceModal.show(CreateTransactionModal, { type: 'transfer' }),
			hide: hideFinances,
		},
		{
			name: 'Создать статью фин учета',
			action: () => NiceModal.show(CreateTransactionCategoryModal),
			hide: hideFinances,
		},
		{
			name: 'Создать единицу измерения',
			action: () => NiceModal.show(CreateUnitMeasureModal),
			hide: hideSettings,
		},
		{
			name: 'Создать пользователя',
			action: () => NiceModal.show(CreateUserModal),
			hide: hideSettings,
		},
		{
			name: 'Создать номенклатуру работы',
			action: () => NiceModal.show(CreateWorkModal),
		},
	].filter((e) => !e.hide);
	const isMobile = useMobile();
	return (
		<Dialog
			size={!isMobile ? 'l' : undefined}
			open={modal.visible}
			onClose={modal.hide}
			hasCloseButton={false}
			onOutsideClick={modal.hide}
			modalClassName="create-dialog-modal"
		>
			<div className="raycast">
				<Command className="max-w-none!">
					<div cmdk-raycast-top-shine="" />
					<Command.Input autoFocus placeholder="Поиск..." />
					<hr cmdk-raycast-loader="" />
					<Command.List>
						<Command.Group heading="Быстрые действия">
							{quickActions.map((action, idx) => (
								<Command.Item
									key={idx}
									onSelect={async () => {
										await action.action();
										await modal.hide();
									}}
								>
									{action.name}
								</Command.Item>
							))}
						</Command.Group>

						<Command.Group heading="Страницы">
							{staticPages.map((page) => (
								<Command.Item
									key={page.route}
									onSelect={() => handleSelect(page.route)}
								>
									{page.name}
								</Command.Item>
							))}
						</Command.Group>

						<Command.Group heading="Проекты">
							<For each={projects ?? []}>
								{(project, index) => (
									<Fragment key={project.value}>
										<Command.Item
											onSelect={() =>
												handleSelect(routes.constructionProject(project.value))
											}
										>
											{project.content}
										</Command.Item>
									</Fragment>
								)}
							</For>
						</Command.Group>
						<Command.Group heading="Задачи">
							<For each={tasks ?? []}>
								{(task, index) => (
									<Fragment key={task.value}>
										<Command.Item
											onSelect={() => handleSelect(routes.task(task.value))}
										>
											{task.content}
										</Command.Item>
									</Fragment>
								)}
							</For>
						</Command.Group>
						<Command.Group heading="Контакты">
							<For each={contacts ?? []}>
								{(contact, index) => (
									<Fragment key={contact.value}>
										<Command.Item
											onSelect={() =>
												handleSelect(routes.contact(contact.value))
											}
										>
											{contact.content}
										</Command.Item>
									</Fragment>
								)}
							</For>
						</Command.Group>
						<Command.Group heading="Пользователи">
							<For each={users ?? []}>
								{(user, index) => (
									<Fragment key={user.value}>
										<Command.Item
											onSelect={() => handleSelect(routes.user(user.value))}
										>
											{user.content}
										</Command.Item>
									</Fragment>
								)}
							</For>
						</Command.Group>
						<Command.Group heading="Контрагенты">
							<For each={counterparties ?? []}>
								{(counterparty, index) => (
									<Fragment key={counterparty.value}>
										<Command.Item
											onSelect={() =>
												handleSelect(routes.counterparty(counterparty.value))
											}
										>
											{counterparty.content}
										</Command.Item>
									</Fragment>
								)}
							</For>
						</Command.Group>
					</Command.List>
					<div cmdk-raycast-footer="" className="flex items-center justify-end">
						<button cmdk-raycast-open-trigger="" type="button">
							Выбрать
							<kbd>↵</kbd>
						</button>
					</div>
				</Command>
			</div>
		</Dialog>
	);
});
