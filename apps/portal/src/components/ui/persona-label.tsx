import { UserLabel } from '@gravity-ui/uikit';
import { useGetUser } from '@manage-easy/sdk/hooks/users';
import { useUsers } from '../users-context';
import { UserAvatar } from './user-avatar';

export function PersonaLabel({
	id,
	name,
	avatar,
	view = 'outlined',
}: {
	id?: number;
	name?: string;
	avatar?: string;
	view?: 'clear' | 'outlined';
}) {
	const { users } = useUsers();
	const user = id ? users[id] : undefined;
	return (
		<div
			className={`g-user-label g-user-label_view_${view || 'outlined'} g-user-label_size_s`}
		>
			<div className="g-user-label__main">
				<div className="g-user-label__avatar">
					<div
						className="g-avatar g-avatar_size_s g-avatar_theme_normal g-avatar_view_filled"
						role="img"
					>
						{/* <div className="g-avatar__text">АД</div> */}
						<UserAvatar
							size={28}
							className="g-avatar__text"
							id={id}
							name={name || user?.displayName || ''}
							avatarId={avatar || user?.avatarId || undefined}
						/>
					</div>
				</div>
				<div className="g-user-label__info">
					<span className="g-user-label__text">
						{name || user?.displayName}
					</span>
				</div>
			</div>
		</div>
	);
}
export function DynamicPersonaLabel({
	id,
	view,
}: {
	id: number;
	view?: 'clear' | 'outlined';
}) {
	const { data, isPending } = useGetUser(id);
	if (isPending || !data) return null;
	return (
		<PersonaLabel
			id={id}
			view={view}
			name={data.displayName}
			avatar={data.avatarId || undefined}
		/>
	);
}
function PersonaLabelOld({
	name,
	avatar,
	view = 'outlined',
}: {
	name: string;
	avatar?: string;
	view?: 'clear' | 'outlined';
}) {
	return (
		<UserLabel
			view={view}
			text={name}
			avatar={{
				imgUrl: avatar,
				text: name,
			}}
		/>
	);
}
