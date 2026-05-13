import { AbilityBuilder } from '@casl/ability';

import { AppAbility, RoleEnum } from './ability';
import { Role } from './roles';

type PermissionsByRole = (
	user: {
		id: number;
		role: `${RoleEnum}`;
	},
	builder: AbilityBuilder<AppAbility>,
) => void;

export const permissions: Record<Role, PermissionsByRole> = {
	Owner: (_, { can }) => {
		can('manage', 'all');
	},
	Admin: (_, { can }) => {
		can('manage', 'all');
	},
	Director: (_, { can }) => {
		can('manage', 'all');
	},
	Accountant: (_, { can }) => {
		can('manage', 'all');
	},
	Architect: (_, { can }) => {
		can('manage', 'all');
	},
	Estimator: (_, { can }) => {
		can('manage', 'all');
	},
	Foreman: (_, { can }) => {
		can('manage', 'all');
	},
	Manager: (_, { can }) => {
		can('manage', 'all');
	},
	Supplier: (_, { can }) => {
		can('manage', 'all');
	},
	Engineer: (_, { can }) => {
		can('manage', 'all');
	},
};
