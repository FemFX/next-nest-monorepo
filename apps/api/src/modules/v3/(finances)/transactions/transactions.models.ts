import { createZodDto } from '@anatine/zod-nestjs';
import { Prisma, TransactionType } from '@prisma/client';
import { Zod } from '@sinclair/typemap';
import { getValues } from '../../../../v3/lib/enum';
import { z } from '../../../../v3/lib/z';
import { BaseSchema, id } from '../../../../v3/schemas/base';
import { CreateBaseAttachmentDto } from '../../../v1/polymorphic/attachments/models';
import { CounterpartySchema } from '../../../v2/(counterparties)/counterparties/counterparties.models';
import {
	CashFlowSchema,
	CreateCashFlowSchema,
	cashFlowInclude,
	mapCashFlow,
} from '../cash-flows/cash-flows.models';
import { FinancialAccountSimpleSchema } from '../financial-accounts/financial-accounts.models';
import { getTransactionTitle } from './utils/get-transaction-title';

export const transactionInclude = {
	cashFlows: {
		include: cashFlowInclude,
	},
	fromAccount: true,
	toAccount: true,
	counterparty: true,
} satisfies Prisma.TransactionInclude;

export type TransactionEntityProps = Prisma.TransactionGetPayload<{
	include: typeof transactionInclude;
}>;

export const TransactionSchema = BaseSchema.extend({
	type: z
		.enum(getValues(TransactionType))
		.describe('Тип транзакции (Поступление/Расход/Перевод)'),
	title: z.string().readonly().describe('Название транзакции'),
	date: z.coerce.date().describe('Дата транзакции в формате ISO 8601').openapi({
		type: 'string',
		format: 'date-time',
	}),
	comment: z
		.string()
		.max(255, 'Комментарий не должен превышать 255 символов')
		.nullish()
		.describe('Комментарий к транзакции'),
	amount: z
		.number()
		.nonnegative('Сумма транзакции не может быть отрицательной')
		.describe('Общая сумма транзакции'),
	fromAccountId: id
		.nullish()
		.describe('Идентификатор счета-отправителя (для расхода и переводов)'),
	fromAccount:
		FinancialAccountSimpleSchema.nullish().describe('Счет отправителя'),
	toAccountId: id
		.nullish()
		.describe('Идентификатор счета-получателя (для поступлений и переводов)'),
	toAccount: FinancialAccountSimpleSchema.nullish().describe('Счет получателя'),
	counterparty: CounterpartySchema.nullish().describe('Контрагент'),
	counterpartyId: id.nullish().describe('Идентификатор контрагента'),
	cashFlows: z.array(CashFlowSchema).describe('Список денежных потоков (ДДС)'),
	cashFlowsAmount: z.number().describe('Общая сумма денежных потоков'),
})
	.describe('Финансовая операция')
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/TransactionType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class TransactionEntity extends createZodDto(TransactionSchema) {}

export function mapTransaction(
	props: TransactionEntityProps,
): TransactionEntity {
	return {
		...props,
		title: getTransactionTitle(props),
		amount: props.amount.toNumber(),
		cashFlows: props.cashFlows.map(mapCashFlow),
		cashFlowsAmount: props.cashFlows
			.reduce((sum, cf) => sum.add(cf.amount), new Prisma.Decimal(0))
			.toNumber(),
	};
}

export const CreateTransactionSchema = TransactionSchema.pick({
	type: true,
	date: true,
	comment: true,
	amount: true,
	fromAccountId: true,
	toAccountId: true,
	counterpartyId: true,
})
	.extend({
		cashFlows: z
			.array(
				CreateCashFlowSchema.omit({
					transactionId: true,
				}),
			)
			.describe('ДДС')
			.optional(),
		attachments: z
			.array(Zod(CreateBaseAttachmentDto))
			.describe('Вложения')
			.optional(),
	})
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/TransactionType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class CreateTransactionDto extends createZodDto(
	CreateTransactionSchema,
) {}

export const UpdateTransactionSchema = CreateTransactionSchema.omit({
	cashFlows: true,
	attachments: true,
})
	.partial()
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/TransactionType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class UpdateTransactionDto extends createZodDto(
	UpdateTransactionSchema,
) {}
