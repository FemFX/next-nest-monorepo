import type { ReactNode } from 'react';

import {
	ArrowChevronDown,
	ArrowChevronUp,
	Calendar,
	Comments,
	DisplayPulse,
	LayoutCellsLarge,
	LayoutHeaderColumns,
	ListCheck,
	ListUl,
	MapPin,
	Person,
	Persons,
	Trolley,
} from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';

export type ViewSwitcherItemKey =
	| 'dashboard'
	| 'table'
	| 'map'
	| 'grid'
	| 'suppliers'
	| 'subcontractors'
	| 'client'
	| 'clients'
	| 'resources'
	| 'gantt'
	| 'kanban'
	| 'outcome'
	| 'income'
	| 'self'
	| 'calendar'
	| 'counterparties'
	| 'defects'
	| 'directives'
	| 'all'
	| 'comments'
	| 'tasks'
	| 'estimate';

export const viewSwitcherItem: Record<
	ViewSwitcherItemKey,
	{ id: ViewSwitcherItemKey; caption: string; icon: ReactNode }
> = {
	dashboard: {
		id: 'dashboard',
		icon: <Icon data={DisplayPulse} />,
		caption: 'Обзор',
	},
	table: {
		id: 'table',
		icon: <Icon data={ListUl} />,
		caption: 'Список',
	},
	map: {
		id: 'map',
		icon: <Icon data={MapPin} />,
		caption: 'Карта',
	},
	grid: {
		id: 'grid',
		icon: <Icon data={LayoutCellsLarge} />,
		caption: 'Сетка',
	},
	suppliers: {
		id: 'suppliers',
		icon: <Icon data={Persons} />,
		caption: 'Поставщики',
	},
	client: {
		id: 'client',
		icon: <Icon data={Person} />,
		caption: 'Клиент',
	},
	clients: {
		id: 'clients',
		icon: <Icon data={Persons} />,
		caption: 'Клиенты',
	},
	self: {
		id: 'self',
		icon: <Icon data={Persons} />,
		caption: 'Свои',
	},
	counterparties: {
		id: 'counterparties',
		icon: <Icon data={Persons} />,
		caption: 'Контрагенты',
	},
	gantt: {
		id: 'gantt',
		icon: <Icon data={Calendar} />,
		caption: 'Гант',
	},
	calendar: {
		id: 'calendar',
		icon: <Icon data={Calendar} />,
		caption: 'Календарь',
	},
	subcontractors: {
		id: 'subcontractors',
		icon: <Icon data={Persons} />,
		caption: 'Субподрядчики',
	},
	resources: {
		id: 'resources',
		icon: <Icon data={Trolley} />,
		caption: 'Ресурсы',
	},
	kanban: {
		id: 'kanban',
		icon: <Icon data={LayoutHeaderColumns} />,
		caption: 'Доска',
	},
	outcome: {
		id: 'outcome',
		icon: <Icon data={ArrowChevronDown} />,
		caption: 'Расходы',
	},
	income: {
		id: 'income',
		icon: <Icon data={ArrowChevronUp} />,
		caption: 'Доходы',
	},
	all: {
		id: 'all',
		icon: <Icon data={ArrowChevronUp} />,
		caption: 'Все',
	},
	defects: {
		id: 'defects',
		icon: <Icon data={ArrowChevronUp} />,
		caption: 'Дефектовки',
	},
	directives: {
		id: 'directives',
		icon: <Icon data={ArrowChevronUp} />,
		caption: 'Предписания',
	},
	comments: {
		id: 'comments',
		icon: <Icon data={Comments} />,
		caption: 'Комментарии',
	},
	tasks: {
		id: 'tasks',
		icon: <Icon data={ListCheck} />,
		caption: 'Задачи',
	},
	estimate: {
		id: 'estimate',
		icon: <Icon data={DisplayPulse} />,
		caption: 'Смета',
	},
};
