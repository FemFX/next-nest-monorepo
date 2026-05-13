import { CounterpartyType } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const counterpartyTypeMapper: Record<CounterpartyType, string> = {
	[CounterpartyType.LegalEntity]: 'Юридическое лицо',
	[CounterpartyType.IndividualEntrepreneur]: 'Индивидуальный предприниматель',
	[CounterpartyType.Individual]: 'Физическое лицо',
};

export const counterpartyTypeOptions = getOptions(
	Object.values(CounterpartyType),
	counterpartyTypeMapper,
);
