import { ContactType } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const contactTypeMapper: Record<ContactType, string> = {
	[ContactType.Client]: 'Клиент',
	[ContactType.Agent]: 'Агент',
	[ContactType.Subcontractor]: 'Субподрядчик',
	[ContactType.Employee]: 'Сотрудник',
	[ContactType.Supplier]: 'Поставщик',
	[ContactType.Other]: 'Другое',
};

export const contactTypeOptions = getOptions(
	Object.values(ContactType),
	contactTypeMapper,
);
