import { sessionsService } from '@manage-easy/sdk/axios';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';
import { UserAvatarField } from '../users/[id]/_components/user-avatar-field';
import { PersonaInformation } from './_components/personal-information';
import { ProfileNavBar } from './_components/profile-navbar';

export const metadata: Metadata = {
	title: 'Мой профиль',
};

export default async function ProfilePage() {
	const session = await sessionsService.getCurrentSession().then((e) => e.data);

	return (
		<>
			<ProfileNavBar />
			<ScrollArea className="size-full">
				<div className="grid w-full grid-cols-3 gap-[30px]">
					{session.user?.id && (
						<div className="col-span-3 sm:col-span-1">
							<UserAvatarField userId={session.user.id} />
						</div>
					)}
					<div className="col-span-3 flex flex-col gap-[30px] sm:col-span-2">
						{session.user?.id && (
							<PersonaInformation userId={session.user.id} />
						)}
					</div>
				</div>
			</ScrollArea>
		</>
	);
}
