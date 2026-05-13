import { DropdownMenu, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { For } from '@manage-easy/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import {
	DynamicPersonaLabel,
	PersonaLabel,
} from '@/components/ui/persona-label';

import './styles.scss';
import { useUsers } from '@/components/users-context';
import { routes } from '@/lib/routes';
import { useGetUser } from '@manage-easy/sdk/hooks/users';
import { Avatar } from '@vkontakte/vkui';
import { UserAvatar } from '../user-avatar';
import type { AvatarStackProps, DynamicAvatarStackProps } from './types';

export function AvatarStack({
	displayCount = 2,
	className,
	items,
	avatarProps = {},
	wide,
}: AvatarStackProps) {
	const { users: data } = useUsers();
	const users = items.map((item) => ({
		...data[item.id],
		className: item.className,
	}));
	const router = useRouter();
	return (
		<div
			className={cn('g-avatarStack', className, 'items-start!', {
				'pl-0!': wide,
			})}
		>
			<For each={users.slice(0, displayCount)}>
				{(item) =>
					wide ? (
						<Link
							key={item.id}
							href={routes.user(item.id)}
							prefetch={false}
							className="flex"
						>
							<PersonaLabel
								id={Number(item.id)}
								name={item.displayName ?? ''}
								avatar={item.avatarId || undefined}
							/>
						</Link>
					) : (
						<Link
							key={item.id}
							href={routes.user(item.id)}
							prefetch={false}
							className="flex"
						>
							<Tooltip key={item.id} content={item.displayName} openDelay={0}>
								<UserAvatar
									// TODO
									// {...avatarProps}
									id={Number(item.id)}
									avatarId={item.avatarId || undefined}
									name={item.displayName as string}
									className={cn(
										'g-avatarStack__avatar rounded-full! overflow-hidden!',
										avatarProps.className,
										item.className,
									)}
								/>
							</Tooltip>
						</Link>
					)
				}
			</For>
			{users.length > displayCount && (
				<DropdownMenu
					switcherWrapperClassName="g-avatarStack__moreButton"
					items={users.slice(displayCount).map((item) => ({
						className: 'mt-1 ml-1.5',
						action: () => router.push(routes.user(item.id)),
						iconStart: (
							<UserAvatar
								// TODO
								// {...avatarProps}
								id={Number(item.id)}
								avatarId={item.avatarId || undefined}
								name={item.displayName as string}
								size={24}
								className={cn(
									'g-avatarStack__avatar rounded-full! overflow-hidden!',
									avatarProps.className,
									item.className,
								)}
							/>
						),
						text: item.displayName,
					}))}
					popupProps={{
						placement: 'top-start',
					}}
					renderSwitcher={(props) => (
						<button
							className="g-avatarStack__moreButton"
							type="button"
							{...props}
						>
							<Avatar
								// {...avatarProps}
								size={28}
								initials={`${(items.length - displayCount).toString()}+`}
								className={cn(
									'g-avatarStack__moreAvatar ',
									avatarProps.className,
								)}
							/>
						</button>
					)}
				/>
			)}
		</div>
	);
}
export function DynamicAvatarStack({
	displayCount = 2,
	className,
	items,
	avatarProps = {},
	wide,
}: DynamicAvatarStackProps) {
	const router = useRouter();
	return (
		<div
			className={cn('g-avatarStack', className, {
				'pl-0!': wide,
			})}
		>
			<For each={items.slice(0, displayCount)}>
				{(item) => (
					<Link key={item} href={routes.user(item)} prefetch={false}>
						<DynamicAvatar id={item} />
					</Link>
				)}
			</For>
			{items.length > displayCount && (
				<DropdownMenu
					switcherWrapperClassName="g-avatarStack__moreButton"
					items={items.slice(displayCount).map((item) => ({
						className: 'mt-1',
						action: () => router.push(routes.user(item)),
						iconStart: <DynamicPersonaLabel id={item} />,
					}))}
					popupProps={{
						placement: 'top-start',
					}}
					renderSwitcher={(props) => (
						<button
							className="g-avatarStack__moreButton"
							type="button"
							{...props}
						>
							<Avatar
								// {...avatarProps}
								size={28}
								initials={`${(items.length - displayCount).toString()}+`}
								className={cn(
									'g-avatarStack__moreAvatar ',
									avatarProps.className,
								)}
							/>
						</button>
					)}
				/>
			)}
		</div>
	);
}
function DynamicAvatar({ id }: { id: number }) {
	const { data, isPending } = useGetUser(id);
	if (isPending || !data) return null;

	return (
		<UserAvatar
			id={id}
			avatarId={data.avatarId || undefined}
			name={data.displayName}
		/>
	);
}
