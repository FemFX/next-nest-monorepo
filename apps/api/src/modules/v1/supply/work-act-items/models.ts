import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { idType, t } from 'src/libs/typebox';

export const workActItemInclude = {
	projectWork: { select: { work: { select: { title: true } } } },
} satisfies Prisma.WorkActItemInclude;

export type WorkActItemEntityProps = Prisma.WorkActItemGetPayload<{
	include: typeof workActItemInclude;
}>;

export const WorkActItemEntity = Type.Object({
	id: idType(),
	amount: Type.Number({
		description: 'Сумма',
		minimum: 0,
		max: 1_000_000_000,
	}),
	comment: t.Nullable(Type.String()),
	workActId: idType(),
	title: Type.String(),
});

export function mapWorkActItem(
	props: WorkActItemEntityProps,
): typeof WorkActItemEntity.static {
	return {
		id: props.id,
		amount: props.amount.toNumber(),
		comment: props.comment,
		workActId: props.workActId,
		title: props.projectWork.work.title,
	};
}

export const CreateWorkActItemDto = Type.Composite([
	Type.Pick(WorkActItemEntity, ['amount'] as const),
	Type.Object({
		comment: Type.Optional(Type.String()),
		projectWorkId: idType(),
	}),
]);

export const UpdateWorkActItemDto = Type.Composite([
	Type.Partial(Type.Pick(CreateWorkActItemDto, ['amount', 'comment'] as const)),
]);
