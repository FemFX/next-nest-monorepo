import { Type } from '@sinclair/typebox';
import { idType } from 'src/libs/typebox';

export const CreateGanttLinkDto = Type.Object({
	source: idType(),
	target: idType(),
});
