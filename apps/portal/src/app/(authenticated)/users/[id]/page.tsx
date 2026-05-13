import { usersService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ChangePasswordButton } from '@/app-configuration/buttons/change-password-button';
import { OverviewTab } from '@/app/(authenticated)/contacts/[id]/_components/overview-tab';
import { OverviewUserInfo } from '@/app/(authenticated)/contacts/[id]/_components/overview-user-info';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { Divider, Text } from '@gravity-ui/uikit';
import { ScrollArea } from '@manage-easy/ui';
import { UserAvatarField } from './_components/user-avatar-field';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	const { data: user } = await usersService.getUser(Number(id));
	if (!user) {
		return {};
	}

	return {
		title: `${user.displayName} | Пользователи`,
	};
}

export default async function UserPage({ params }: { params: Params }) {
	const { id } = await params;
	const userId = Number(id);

	const { data } = await usersService.getUser(userId);
	if (!data) {
		return notFound();
	}

	return (
		<>
			<HeaderNavBar title={data.displayName} />
			<ScrollArea className="h-full">
				<div className="grid grid-cols-3 gap-[30px]">
					<div className="col-span-3 sm:col-span-1">
						<UserAvatarField userId={userId} />
					</div>
					<div className="col-span-3 flex flex-col gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px] sm:col-span-2">
						<div className="flex flex-col gap-[12px]">
							<div className="flex w-full items-center justify-between">
								<Text variant="subheader-2">Пользователь</Text>
							</div>
							<OverviewUserInfo userId={userId} />
						</div>
						{data.contactId && (
							<>
								<Divider />
								<div className="flex flex-col gap-[12px]">
									<div className="flex w-full items-center justify-between">
										<Text variant="subheader-2">Контактные данные</Text>
									</div>
									<OverviewTab contactId={data.contactId} isUser />
								</div>
							</>
						)}
						<Divider />
						<div className="flex flex-col gap-[12px]">
							<div className="flex w-full items-center justify-between">
								<Text variant="subheader-2">Безопасность</Text>
							</div>
							<ChangePasswordButton userId={userId} />
						</div>
					</div>
				</div>
			</ScrollArea>
		</>
	);
}
