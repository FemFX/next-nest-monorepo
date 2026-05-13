import type { TaskMemberRole } from './TaskMemberRole';

export type UpdateTaskMemberDto = {
	/**
	 * @type string | undefined
	 */
	role?: TaskMemberRole;
};
