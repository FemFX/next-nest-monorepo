import { Role } from '@manage-easy/sdk/types';

export const checkRoleAccess = ({
	isAdmin,
	role,
	url,
}: {
	role: Role;
	isAdmin: boolean;
	url: string;
}) => {
	if (isAdmin) {
		return true;
	}

	if (url.startsWith('projects/architectural')) {
		if (role === 'Supplier' || role === 'Foreman') {
			return false;
		}
	}
	if (url.startsWith('projects/construction')) {
		if (url.includes('construction')) {
			// Ход строительства
		}
		if (url.includes('work-schedule')) {
			if (role === 'Architect') {
				return false;
			}
		}
		if (url.includes('estimate')) {
			// Смета
		}
		if (url.includes('supply')) {
			if (role === 'Architect') {
				return false;
			}
		}
		if (url.includes('finances')) {
			if (
				[
					'Manager',
					'Supplier',
					'Architect',
					'Foreman',
					'Estimator',
					'Engineer',
				].includes(role)
			) {
				return false;
			}
		}
		if (url.includes('design')) {
			if (role === 'Supplier') {
				return false;
			}
		}
		if (url.includes('documents')) {
			// Документы
		}
		if (url.includes('activities')) {
			// Лента
		}
		if (url.includes('settings')) {
			if (role !== 'Manager') {
				return false;
			}
		}
	}

	if (url.startsWith('contacts')) {
	}
	if (url.startsWith('counterparties')) {
		if (role === 'Architect') {
			return false;
		}
	}
	if (url.startsWith('finances')) {
		if (role !== 'Accountant') {
			return false;
		}
	}
	if (url.startsWith('reports')) {
		if (role !== 'Accountant') {
			return false;
		}
	}
	if (url.startsWith('settings')) {
		return false;
	}
	if (url.startsWith('supply')) {
	}
	if (url.startsWith('users')) {
		return false;
	}

	if (
		url.startsWith('stages') ||
		url.startsWith('works') ||
		url.startsWith('resources')
	) {
		if (role === 'Manager' || role === 'Architect') {
			return false;
		}
	}

	return true;
};
