import { createZodDto } from '@anatine/zod-nestjs';
import { Prisma } from '@prisma/client';
import { z } from '../../../../v3/lib/z';
import { BaseSchema, id } from '../../../../v3/schemas/base';
import {
	CashFlowSchema,
	cashFlowInclude,
	mapCashFlow,
} from '../cash-flows/cash-flows.models';
import {
	CreatePaymentProjectStageSchema,
	PaymentProjectStageSchema,
	mapPaymentProjectStage,
	paymentProjectStageInclude,
} from '../payment-project-stages/payment-project-stages.models';

export const paymentStageInclude = {
	project: { select: { title: true } },
	architecturalProject: { select: { title: true } },
	cashFlows: {
		include: cashFlowInclude,
	},
	projectStages: {
		include: paymentProjectStageInclude,
	},
} satisfies Prisma.PaymentStageInclude;

export type PaymentStageEntityProps = Prisma.PaymentStageGetPayload<{
	include: typeof paymentStageInclude;
}>;

export const PaymentStageSchema = BaseSchema.extend({
	title: z
		.string()
		.min(1, 'Название должно быть не пустым')
		.max(255, 'Название не должно превышать 255 символов')
		.describe('Название'),
	date: z.coerce.date().describe('Плановая дата в формате ISO 8601').openapi({
		type: 'string',
		format: 'date-time',
	}),
	amount: z
		.number()
		.nonnegative('Сумма не может быть отрицательной')
		.describe('Плановая сумма'),
	isPaid: z.boolean().readonly().describe('Оплачен?'),
	paidAmount: z.number().readonly().describe('Оплаченная сумма'),

	projectId: id.nullish().describe('Идентификатор проекта'),
	architecturalProjectId: id
		.nullish()
		.describe('Идентификатор архитектурного проекта'),

	projectTitle: z.string().optional().readonly().describe('Проект'),
	architecturalProjectTitle: z
		.string()
		.optional()
		.readonly()
		.describe('Архитектурный проект'),
	accountTitle: z.string().optional().readonly().describe('Счет'),
	articleTitle: z.string().optional().readonly().describe('Статья'),
	workActTitle: z.string().optional().readonly().describe('Акт работ'),
	orderTitle: z.string().optional().readonly().describe('Заказ'),
	projectAgreementTitle: z
		.string()
		.optional()
		.readonly()
		.describe('Доп соглашение'),
	cashFlows: z.array(CashFlowSchema).describe('Список денежных потоков (ДДС)'),
	projectStages: z
		.array(PaymentProjectStageSchema)
		.describe('Список этапов оплаты'),
}).describe('Плановый платеж');

export class PaymentStageEntity extends createZodDto(PaymentStageSchema) {}

export function mapPaymentStage(
	props: PaymentStageEntityProps,
): PaymentStageEntity {
	const paidAmount = props.cashFlows.reduce(
		(a, b) => a.add(b.amount),
		new Prisma.Decimal(0),
	);
	return {
		...props,
		amount: props.amount.toNumber(),
		isPaid: paidAmount.eq(props.amount),
		paidAmount: paidAmount.toNumber(),
		projectTitle: props.project?.title,
		architecturalProjectTitle: props.architecturalProject?.title,
		cashFlows: props.cashFlows.map(mapCashFlow),
		projectStages: props.projectStages.map(mapPaymentProjectStage),
	};
}

export const CreatePaymentStageSchema = PaymentStageSchema.pick({
	title: true,
	date: true,
	amount: true,
	projectId: true,
	architecturalProjectId: true,
}).extend({
	projectStages: z.array(
		CreatePaymentProjectStageSchema.omit({
			paymentStageId: true,
		}),
	),
});

export class CreatePaymentStageDto extends createZodDto(
	CreatePaymentStageSchema,
) {}

export const CreatePaymentStagesSchema = z.array(CreatePaymentStageSchema);

export class CreatePaymentStagesDto extends createZodDto(
	CreatePaymentStagesSchema,
) {}

export const SplitPaymentStageSchema = z
	.array(z.number())
	.min(2)
	.describe('Массив значений на которые нужно разбить запрос');

export class SplitPaymentStageDto extends createZodDto(
	SplitPaymentStageSchema,
) {}

export const UpdatePaymentStageSchema = CreatePaymentStageSchema.partial();

export class UpdatePaymentStageDto extends createZodDto(
	UpdatePaymentStageSchema,
) {}
