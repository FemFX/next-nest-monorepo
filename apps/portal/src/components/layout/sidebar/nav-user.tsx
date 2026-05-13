'use client';

import { ChevronsUpDown, LogOut, User } from 'lucide-react';

import { useUser } from '@/components/providers/session.provider';
import { UserAvatar } from '@/components/ui/user-avatar';
import { useSignOut } from '@/hooks/api/use-sign-out';
import { routes } from '@/lib/routes';
import {
	Avatar,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from '@manage-easy/ui';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export function NavUser() {
	const router = useRouter();
	const user = useUser();
	const { isMobile } = useSidebar();
	const { mutateAsync: signOut } = useSignOut();
	const [mount, setMount] = useState(false);

	useEffect(() => {
		setMount(true);
	}, []);

	if (!mount) return null;

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<SidebarMenuButton
							size="lg"
							className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
						>
							<Avatar className="h-8 w-8 rounded-lg">
								<UserAvatar
									className="size-[30px] overflow-hidden rounded-full"
									avatarId={user.avatarId ?? ''}
									name={user.displayName}
								/>
							</Avatar>
							<div className="grid flex-1 text-left text-sm leading-tight">
								<span className="truncate font-semibold">
									{user.displayName}
								</span>
								<span className="truncate text-xs">{user.email}</span>
							</div>
							<ChevronsUpDown className="size-4 ml-auto" />
						</SidebarMenuButton>
					</DropdownMenuTrigger>
					<DropdownMenuContent
						className="min-w-56 w-[--radix-dropdown-menu-trigger-width] rounded-lg"
						side={isMobile ? 'bottom' : 'right'}
						align="end"
						sideOffset={4}
					>
						<DropdownMenuLabel className="p-0 font-normal">
							<div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
								<Avatar className="h-8 w-8 rounded-lg">
									<UserAvatar
										className="size-[30px] overflow-hidden rounded-full"
										avatarId={user.avatarId ?? ''}
										name={user.displayName}
									/>
								</Avatar>
								<div className="grid flex-1 text-left text-sm leading-tight">
									<span className="truncate font-semibold">
										{user.displayName}
									</span>
									<span className="truncate text-xs">{user.email}</span>
								</div>
							</div>
						</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem
								className="cursor-pointer"
								onClick={() => router.push(routes.profile)}
							>
								<User />
								Профиль
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuItem
							className="text-red-500! cursor-pointer"
							onClick={() => {
								void signOut(null as never);
							}}
						>
							<LogOut />
							Выйти
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}
