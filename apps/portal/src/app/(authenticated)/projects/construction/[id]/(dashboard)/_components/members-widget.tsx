'use client';
import { roleMapper } from '@/app-configuration/mappers/role';
import { AvatarStack } from '@/components/ui/avatar-stack';
import { UserLink } from '@/components/ui/user-link';
import { DefinitionList } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { Role, UserEntity } from '@manage-easy/sdk/types';
import { ScrollArea, SingleWidget } from '@manage-easy/ui';

export function MembersWidget({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { data: project } = useGetProject(projectId);

	const members = [
		...Object.entries(
			(project?.members ?? []).reduce(
				(roles, member) => {
					const role = member.user.role;
					if (!roles[role]) {
						roles[role] = [];
					}
					roles[role].push(member.user);
					return roles;
				},
				{} as Record<Role, UserEntity[]>,
			),
		).map(([role, users]) => ({
			name: roleMapper[role as Role],
			content:
				users.length > 0 ? (
					users.length > 1 ? (
						<AvatarStack
							avatarProps={{ size: 's' }}
							displayCount={2}
							items={users.map((member) => ({
								id: member.id,
								image: member.avatarId || undefined,
								name: member.displayName,
							}))}
						/>
					) : (
						<UserLink user={users[0]} />
					)
				) : (
					EmptyColumnSymbol
				),
		})),
	];

	return (
		<SingleWidget title="Участники" className={className}>
			<ScrollArea type="always">
				<DefinitionList className="px-[20px] py-[16px]" nameMaxWidth={150}>
					{members.map((member, i) => (
						<DefinitionList.Item key={i} name={member.name}>
							{member.content}
						</DefinitionList.Item>
					))}
				</DefinitionList>
			</ScrollArea>
		</SingleWidget>
	);
}
