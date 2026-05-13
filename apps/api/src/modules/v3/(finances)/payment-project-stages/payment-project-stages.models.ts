import { Prisma } from '@prisma/client';

import { createZodDto } from '@anatine/zod-nestjs';
import { z } from '../../../../v3/lib/z';
import { id } from '../../../../v3/schemas/base';

export const paymentProjectStageInclude = {
	projectStage: true,
} satisfies Prisma.PaymentToProjectStageInclude;

export type PaymentToProjectStageEntityProps =
	Prisma.PaymentToProjectStageGetPayload<{
		include: typeof paymentProjectStageInclude;
	}>;

export const PaymentProjectStageSchema = z
	.object({
		percent: z
			.number()
			.nonnegative('Сумма должна быть неотрицательной')
			.describe('Сумма'),
		paymentStageId: id.describe('Идентификатор этапа оплаты'),
		projectStageId: id.describe('Идентификатор этапа проекта'),
	})
	.describe('Запись о движении денежных средств');

export class PaymentProjectStageEntity extends createZodDto(
	PaymentProjectStageSchema,
) {}

export function mapPaymentProjectStage(
	props: PaymentToProjectStageEntityProps,
): PaymentProjectStageEntity {
	return {
		...props,
	};
}

export const CreatePaymentProjectStageSchema = PaymentProjectStageSchema.pick({
	percent: true,
	paymentStageId: true,
	projectStageId: true,
});

export class CreatePaymentProjectStageDto extends createZodDto(
	CreatePaymentProjectStageSchema,
) {}

export const UpdatePaymentProjectStageSchema =
	CreatePaymentProjectStageSchema.omit({
		paymentStageId: true,
	}).partial();

export class UpdatePaymentProjectStageDto extends createZodDto(
	UpdatePaymentProjectStageSchema,
) {}
