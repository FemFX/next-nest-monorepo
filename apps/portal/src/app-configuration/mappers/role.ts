import { Role } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const roleMapper: Record<Role, string> = {
	[Role.Manager]: 'Менеджер',
	[Role.Foreman]: 'Строительство (в поле)',
	[Role.Accountant]: 'Финансы',
	[Role.Architect]: 'Проектирование',
	[Role.Director]: 'Директор',
	[Role.Engineer]: 'Контроль строительства (администрация)',
	[Role.Estimator]: 'Сметный отдел',
	[Role.Supplier]: 'Снабжение',
	[Role.Admin]: 'Админ',
	[Role.Owner]: 'Владелец',
};

export const roleOptions = getOptions(Object.values(Role), roleMapper);
