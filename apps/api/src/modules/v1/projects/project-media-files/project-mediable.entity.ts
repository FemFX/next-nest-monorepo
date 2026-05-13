import { Injectable, NotFoundException, PipeTransform } from '@nestjs/common';

export enum MediableEntity {
	Stage = 'stage',
	Work = 'work',
	Report = 'report',
}

export enum PathMediableEntity {
	Stage = 'stages',
	Work = 'works',
	Report = 'reports',
}

export const pathToMediableEntity: Record<PathMediableEntity, MediableEntity> =
	{
		[PathMediableEntity.Work]: MediableEntity.Work,
		[PathMediableEntity.Stage]: MediableEntity.Stage,
		[PathMediableEntity.Report]: MediableEntity.Report,
	};

@Injectable()
export class MediableEntityPipe implements PipeTransform {
	transform(value: never) {
		if (!(value in pathToMediableEntity)) {
			throw new NotFoundException();
		}

		return pathToMediableEntity[value as PathMediableEntity];
	}
}
export function transformMediableEntity(
	value: PathMediableEntity,
): MediableEntity {
	if (!(value in pathToMediableEntity)) {
		throw new NotFoundException();
	}

	return pathToMediableEntity[value as PathMediableEntity];
}
