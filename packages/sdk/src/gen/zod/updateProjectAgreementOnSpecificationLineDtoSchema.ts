import { z } from 'zod';
import type { UpdateProjectAgreementOnSpecificationLineDto } from '../types/UpdateProjectAgreementOnSpecificationLineDto';

export const updateProjectAgreementOnSpecificationLineDtoSchema = z.object({
	value: z.coerce
		.string()
		.describe(
			'\u041D\u043E\u0432\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435',
		),
}) as z.ZodType<UpdateProjectAgreementOnSpecificationLineDto>;
