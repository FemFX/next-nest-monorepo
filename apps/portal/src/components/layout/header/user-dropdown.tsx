'use client';

import { useUser } from '@/components/providers/session.provider';
import { UserAvatar } from '@/components/ui/user-avatar';
import { useSignOut } from '@/hooks/api/use-sign-out';
import { routes } from '@/lib/routes';
import {
	ArrowToggle,
	Button,
	DropdownMenu,
	Text,
	useMobile,
} from '@gravity-ui/uikit';
// import { CSSProperties } from "react";
import { CSSProperties } from '@gravity-ui/uikit';
import { useGetCurrentSession } from '@manage-easy/sdk/hooks/sessions';
import { useRouter } from 'next/navigation';

function useUserInfo() {
	const { id, avatarId, displayName } = useUser();

	const { data } = useGetCurrentSession({
		query: {
			select: ({ user: { id, avatarId, displayName } }) => ({
				avatarId,
				displayName,
				id,
			}),
		},
	});

	return {
		displayName: data?.displayName ?? displayName,
		avatarId: data?.avatarId ?? avatarId,
		id: data?.id ?? id,
	};
}

export function UserDropdown() {
	const router = useRouter();
	const isMobile = useMobile();
	const { displayName, avatarId, id } = useUserInfo();
	const { mutateAsync: signOut } = useSignOut();

	return (
		<DropdownMenu
			size="l"
			items={[
				{
					text: 'Профиль',
					action: () => {
						router.push(routes.profile);
					},
				},
				{
					text: 'Выйти',
					theme: 'danger',
					action: () => {
						void signOut(null as never);
					},
				},
			]}
			popupProps={{
				className: 'md:min-w-[180px] min-w-[100px]',
				placement: isMobile ? 'bottom-end' : 'bottom',
			}}
			renderSwitcher={(props) => (
				<Button
					{...props}
					className="sm:ml-[12px]! h-auto! overflow-hidden! rounded-[24px]! bg-white! pl-0! pr-[8px]! md:pr-[12px]! ml-[4px] flex items-center"
					size="l"
					view="outlined"
					style={
						{
							'--g-button-border-radius': '24px',
						} as CSSProperties
					}
				>
					<div className="flex items-center">
						<div className="flex items-center p-[3px]">
							{/* <Avatar
								className="size-[30px] overflow-hidden rounded-full"
								imgUrl={
									avatarId ? getStorageObjectViewUrl(avatarId) : undefined
								}
								text={displayName}
							/> */}
							<UserAvatar
								className="size-[30px] overflow-hidden rounded-full"
								name={displayName}
								avatarId={avatarId || undefined}
								id={id}
							/>
						</div>
						{!isMobile && (
							<Text className="ml-[8px]" variant="body-2">
								{displayName}
							</Text>
						)}
						<ArrowToggle
							className="ml-0 md:ml-[8px]"
							direction="bottom"
							size={isMobile ? 12 : 16}
						/>
					</div>
				</Button>
			)}
		/>
	);
}
