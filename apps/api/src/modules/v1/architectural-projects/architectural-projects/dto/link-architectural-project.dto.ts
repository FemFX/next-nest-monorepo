import { Type } from '@sinclair/typebox';
import { idType } from 'src/libs/typebox';

export const LinkArchitecturalProject = Type.Object({
	projectId: idType(),
});
export const UnLinkArchitecturalProject = LinkArchitecturalProject;
