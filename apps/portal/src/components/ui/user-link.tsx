import type { UserEntity } from '@manage-easy/sdk/types';

import { Link } from '@/components/ui/link';
import { PersonaLabel } from '@/components/ui/persona-label';
import { routes } from '@/lib/routes';

export function UserLink({ user }: { user: UserEntity }) {
	return (
		<Link
			href={routes.user(user.id)}
			className="flex items-center justify-center"
		>
			<PersonaLabel
				avatar={user.avatarId ?? undefined}
				name={user.displayName}
			/>
		</Link>
	);
}
