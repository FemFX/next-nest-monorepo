import { Type } from '@sinclair/typebox';

export const ProjectClientsInfoEntity = Type.Object({
	amount: Type.Number(),
	project: Type.String(),
});
