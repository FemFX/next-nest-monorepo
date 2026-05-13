import { createZodDto } from '@anatine/zod-nestjs';
import { PlanPaymentType, Prisma } from '@prisma/client';
import { Zod } from '@sinclair/typemap';
import dayjs from 'dayjs';
import { getValues } from '../../../../v3/lib/enum';
import { z } from '../../../../v3/lib/z';
import { BaseSchema, id } from '../../../../v3/schemas/base';
import { CreateBaseAttachmentDto } from '../../../v1/polymorphic/attachments/models';
import { CounterpartySchema } from '../../../v2/(counterparties)/counterparties/counterparties.models';
import {
	CashFlowSchema,
	cashFlowInclude,
	mapCashFlow,
} from '../cash-flows/cash-flows.models';

export const planPaymentInclude = {
	counterparty: true,
	project: { select: { title: true } },
	architecturalProject: { select: { title: true } },
	account: { select: { title: true } },
	cashFlows: {
		include: cashFlowInclude,
	},
	article: { select: { title: true } },
	projectAgreement: { select: { title: true } },
	workAct: { select: { createdAt: true } },
	supplyOrder: { select: { title: true } },
} satisfies Prisma.PlanPaymentInclude;

export type PlanPaymentEntityProps = Prisma.PlanPaymentGetPayload<{
	include: typeof planPaymentInclude;
}>;

export const PlanPaymentSchema = BaseSchema.extend({
	title: z
		.string()
		.min(1, 'Название должно быть не пустым')
		.max(255, 'Название не должно превышать 255 символов')
		.describe('Название'),
	description: z
		.string()
		.max(255, 'Комментарий не должен превышать 255 символов')
		.nullish()
		.describe('Комментарий'),
	type: z
		.enum(getValues(PlanPaymentType))
		.describe('Тип транзакции (income/outcome)'),
	date: z.coerce
		.date()
		.nullish()
		.describe('Плановая дата в формате ISO 8601')
		.openapi({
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
	projectAgreementId: id.nullish().describe('Идентификатор доп соглашения'),
	supplyOrderId: id.nullish().describe('Идентификатор заказа'),
	projectContractId: id.nullish().describe('Идентификатор договора проекта'),
	architecturalProjectContractId: id
		.nullish()
		.describe('Идентификатор договора архитектурного проекта'),
	workActId: id.nullish().describe('Идентификатор акта работ'),
	counterpartyId: id.nullish().describe('Идентификатор контрагента'),
	counterparty: CounterpartySchema.nullish().describe('Контрагент'),
	accountId: id.nullish().describe('Идентификатор счета'),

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
})
	.describe('Плановый платеж')
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/PlanPaymentType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class PlanPaymentEntity extends createZodDto(PlanPaymentSchema) {}

export function mapPlanPayment(
	props: PlanPaymentEntityProps,
): PlanPaymentEntity {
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
		accountTitle: props.account?.title,
		articleTitle: props.article?.title,
		cashFlows: props.cashFlows.map(mapCashFlow),
		workActTitle:
			props.workActId && props.workAct
				? `Заказ #${props.workActId} от ${dayjs(props.workAct.createdAt).format('YYYY-MM-DD')}`
				: undefined,
		projectAgreementTitle: props.projectAgreement?.title,
		orderTitle: props.supplyOrder?.title,
	};
}

export const CreatePlanPaymentSchema = PlanPaymentSchema.pick({
	title: true,
	description: true,
	type: true,
	date: true,
	amount: true,
	projectId: true,
	architecturalProjectId: true,
	projectAgreementId: true,
	supplyOrderId: true,
	projectContractId: true,
	architecturalProjectContractId: true,
	workActId: true,
	counterpartyId: true,
	accountId: true,
})
	.extend({
		attachments: z
			.array(Zod(CreateBaseAttachmentDto))
			.describe('Вложения')
			.optional(),
	})
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/PlanPaymentType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class CreatePlanPaymentDto extends createZodDto(
	CreatePlanPaymentSchema,
) {}

export const CreatePlanPaymentsSchema = z.array(CreatePlanPaymentSchema);

export class CreatePlanPaymentsDto extends createZodDto(
	CreatePlanPaymentsSchema,
) {}

export const SplitPlanPaymentSchema = z
	.array(z.number())
	.min(2)
	.describe('Массив значений на которые нужно разбить запрос');

export class SplitPlanPaymentDto extends createZodDto(SplitPlanPaymentSchema) {}

export const UpdatePlanPaymentSchema = CreatePlanPaymentSchema.omit({
	attachments: true,
})
	.partial()
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/PlanPaymentType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class UpdatePlanPaymentDto extends createZodDto(
	UpdatePlanPaymentSchema,
) {}
