'use client';

import { useUser } from '@/components/providers/session.provider';
import { routes } from '@/lib/routes';
import { ListUl, SquareListUl } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { useGetProjects } from '@manage-easy/sdk/hooks/projects';
import { useGetServices } from '@manage-easy/sdk/hooks/services';
import { useGetTasks } from '@manage-easy/sdk/hooks/tasks';
import { ProjectStatus, Role, TaskStatus } from '@manage-easy/sdk/types';
import {
	SidebarContent,
	SidebarGroup,
	SidebarMenu,
	SidebarSeparator,
} from '@manage-easy/ui';
import {
	Box,
	BriefcaseBusinessIcon,
	ChartPie,
	Coins,
	ContactRoundIcon,
	DraftingCompass,
	GitCompareArrows,
	// Handshake,
	HandshakeIcon,
	HardDriveIcon,
	LandmarkIcon,
	LayoutDashboardIcon,
	LibraryBigIcon,
	// ListChecks,
	ListChecksIcon,
	ListTree,
	PiggyBankIcon,
	Scale,
	ServerIcon,
	SettingsIcon,
	ShoppingCartIcon,
	// Truck,
	Users,
	Wallet,
	Wrench,
} from 'lucide-react';
import { SidebarContentChatButton } from './chat-button';
import { LayoutSidebarContentCollapsibleMenuItem } from './collapsible-menu-item';
import { LayoutSidebarContentMenuItem } from './menu-item';
import { RecursiveLayoutSidebarContentCollapsibleMenuItem } from './recursive-collapsible-menu-item';
import { LayoutSidebarSearchMenuItem } from './search-item';

export function LayoutSidebarContent() {
	const user = useUser();
	const { data: tasks } = useGetTasks(
		{ userId: user.id },
		{
			query: {
				select: (data) =>
					data
						.map((item) => ({
							status: item.status,
							assigneeId: item.assignee?.userId,
						}))
						.filter(
							(task) =>
								task.assigneeId === user.id &&
								task.status !== TaskStatus.Completed,
						),
			},
		},
	);
	const { data: projects } = useGetProjects(
		{ userId: user.id },
		{
			query: {
				select: (data) =>
					data
						.map((item) => ({
							status: item.status,
							memberIds: item.members.map((m) => m.userId),
						}))
						.filter(
							(project) =>
								project.memberIds.includes(user.id) &&
								project.status !== ProjectStatus.Completed,
						),
			},
		},
	);
	const { data: services } = useGetServices({
		query: {
			select: (data) =>
				data.map((item) => ({
					id: item.id,
					title: item.title,
				})),
		},
	});

	const role = user.role;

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

	const hideSupply = ![
		Role.Admin,
		Role.Owner,
		Role.Director,
		Role.Supplier,
		Role.Foreman,
	].includes(role);

	return (
		<SidebarContent>
			<SidebarGroup>
				<SidebarMenu>
					<LayoutSidebarContentMenuItem
						href={routes.dashboard}
						icon={<LayoutDashboardIcon size={18} />}
						title="Обзор"
					/>
					<SidebarSeparator />
					<LayoutSidebarSearchMenuItem />
					<SidebarSeparator />
					<LayoutSidebarContentMenuItem
						href={routes.tasks}
						icon={<ListChecksIcon size={18} />}
						title="Задачи"
						count={(tasks ?? []).length}
					/>
					<LayoutSidebarContentMenuItem
						href={routes.storage}
						icon={<HardDriveIcon size={18} />}
						title="Диск"
					/>
					<SidebarContentChatButton />
					<SidebarSeparator />
					{hideArchitecturalProjects ? (
						<LayoutSidebarContentMenuItem
							href={routes.constructionProjects}
							title="Проекты"
							icon={<BriefcaseBusinessIcon size={18} />}
							count={(projects ?? []).length}
						/>
					) : (
						<LayoutSidebarContentCollapsibleMenuItem
							href={routes.projects}
							title="Проекты"
							icon={<BriefcaseBusinessIcon size={18} />}
							subItems={[
								{
									href: routes.constructionProjects,
									title: 'Строительство',
									icon: <Wrench />,
									count: (projects ?? []).length,
								},
								{
									href: routes.architecturalProjects,
									title: 'Проектирование',
									icon: <DraftingCompass />,
								},
							]}
						/>
					)}
					{!hideSupply && (
						<LayoutSidebarContentCollapsibleMenuItem
							href={routes.supply}
							title="Снабжение"
							icon={<ShoppingCartIcon size={18} />}
							subItems={[
								// {
								// 	href: routes.supply,
								// 	title: 'План поставок',
								// 	icon: <Calendar />,
								// },
								// {
								// 	href: routes.supplyResourcesRequests,
								// 	title: 'Потребности',
								// 	icon: <ListChecks />,
								// },
								{
									href: routes.supplyRequests,
									title: 'Заявки',
									icon: <SquareListUl />,
								},
								// {
								// 	href: routes.supplyOrders,
								// 	title: 'Заказы',
								// 	icon: <Truck />,
								// },
							]}
						/>
					)}
					{!hideFinances && (
						<>
							<LayoutSidebarContentCollapsibleMenuItem
								href={routes.finances}
								title="Финансы"
								icon={<LandmarkIcon size={18} />}
								subItems={[
									{
										href: routes.financeOperations,
										title: 'Денежные операции',
										icon: <Coins />,
									},
									// {
									// 	href: routes.financeMutualSettlements,
									// 	title: 'Взаиморасчеты',
									// 	icon: <Handshake />,
									// },
									// {
									// 	href: routes.financeCalendar,
									// 	title: 'Календарь',
									// 	icon: <Calendar />,
									// },
									{
										icon: <Wallet />,
										href: routes.financeAccounts,
										title: 'Счета компании',
									},
								]}
							/>
							<LayoutSidebarContentCollapsibleMenuItem
								href={routes.financeReports}
								title="Отчеты"
								icon={<ChartPie size={18} />}
								subItems={[
									{
										href: routes.financeReports,
										title: 'Финансы',
										icon: <PiggyBankIcon />,
									},
									{
										href: routes.financeReportCashFlow,
										title: 'Отчет о ДДС',
										icon: <GitCompareArrows />,
									},
									{
										href: routes.financeReportProfitAndLoss,
										title: 'Отчет о ПиУ',
										icon: <Scale />,
									},
								]}
							/>
						</>
					)}

					{(services ?? []).length > 0 && (
						<>
							<SidebarSeparator />
							<RecursiveLayoutSidebarContentCollapsibleMenuItem
								title="Сервисы"
								// count={services}
								icon={<ServerIcon size={18} />}
								subItems={(services ?? [])
									.map((service) => ({
										href: routes.service(service.id),
										title: service.title,
										icon: <Icon data={ListUl} />,
									}))
									.map((item) => {
										return {
											href: item.href,
											title: item.title,
											icon: item.icon,
										};
									})}
							/>
						</>
					)}
					<SidebarSeparator />
					{![Role.Architect, Role.Foreman].includes(user.role) && (
						<>
							<LayoutSidebarContentMenuItem
								href={routes.counterparties}
								icon={<HandshakeIcon size={18} />}
								title="Контрагенты"
							/>
							<LayoutSidebarContentMenuItem
								href={routes.contacts}
								icon={<ContactRoundIcon size={18} />}
								title="Контакты"
							/>
							<SidebarSeparator />
							<LayoutSidebarContentCollapsibleMenuItem
								title="Номенклатура"
								icon={<LibraryBigIcon size={18} />}
								subItems={[
									{
										icon: <ListTree />,
										href: routes.stages,
										title: 'Этапы',
									},
									{
										icon: <Wrench />,
										href: routes.works,
										title: 'Работы',
									},
									{
										icon: <Box />,
										href: routes.resources,
										title: 'Ресурсы',
									},
								]}
							/>
						</>
					)}
					{!hideSettings && (
						<>
							<SidebarSeparator />
							<LayoutSidebarContentMenuItem
								href={routes.users}
								icon={<Users size={18} />}
								title="Пользователи"
							/>
							<SidebarSeparator />
							<LayoutSidebarContentMenuItem
								href={routes.settings}
								icon={<SettingsIcon size={18} />}
								title="Настройки"
							/>
						</>
					)}
				</SidebarMenu>
			</SidebarGroup>
		</SidebarContent>
	);
}
