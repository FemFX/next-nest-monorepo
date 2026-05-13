import { PlanPaymentType } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const planPaymentTypeMapper: Record<PlanPaymentType, string> = {
	[PlanPaymentType.Income]: 'Поступление',
	[PlanPaymentType.Outcome]: 'Расход',
};

export const planPaymentTypeOptions = getOptions(
	Object.values(PlanPaymentType),
	planPaymentTypeMapper,
);
