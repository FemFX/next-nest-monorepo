'use client';

import { AddPasswordButton } from '@/app-configuration/buttons/add-password-button';
import { ChangePasswordButton } from '@/app-configuration/buttons/change-password-button';
import { DeletePasswordButton } from '@/app-configuration/buttons/delete-password-button';
import { useGetCurrentSession } from '@manage-easy/sdk/hooks/sessions';
import { ScrollArea } from '@manage-easy/ui';

export const ProfileSecurityInnerPage = () => {
	const { data } = useGetCurrentSession();
	const user = data?.user;
	return (
		<ScrollArea className="h-full">
			{user && (
				<div className="flex flex-col gap-[30px]">
					<div className="flex gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px]">
						{user.hasPassword && <ChangePasswordButton userId={user.id} />}
						{user.hasPassword ? (
							<DeletePasswordButton userId={user.id} />
						) : (
							<AddPasswordButton userId={user.id} />
						)}
					</div>
				</div>
			)}
		</ScrollArea>
	);
};
