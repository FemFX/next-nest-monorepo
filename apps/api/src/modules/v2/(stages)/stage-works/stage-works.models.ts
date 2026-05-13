import { Prisma } from '@prisma/client';
import { idType, t } from 'src/libs/typebox';
import {
	WorkEntity,
	mapWork,
	workInclude,
} from '../../(works)/works/works.models';

const properties = {
	work: WorkEntity,
	workId: idType({ description: 'Id работы' }),
	stageId: idType({ description: 'Id этапа' }),
};

export const workOnStageInclude = {
	work: {
		include: workInclude,
	},
} satisfies Prisma.WorkOnStageInclude;

export type WorkOnStageEntityProps = Prisma.WorkOnStageGetPayload<{
	include: typeof workOnStageInclude;
}>;

export const WorkOnStageEntity = t.Object({
	work: properties.work,
	workId: properties.workId,
	stageId: properties.stageId,
});

export function mapWorkOnStage({
	work,
	...props
}: WorkOnStageEntityProps): typeof WorkOnStageEntity.static {
	return { ...props, work: mapWork(work) };
}

export const CreateWorkOnStageDto = t.Object({
	workId: properties.workId,
});

export const UpdateWorkOnStageDto = t.Partial(t.Object({}));
