import { UserAvatar } from '@/components/ui/user-avatar';
import { useGetUser } from '@manage-easy/sdk/hooks/users';

export const TopAssignee = ({ id, count }: { id: number; count: number }) => {
	const { data } = useGetUser(id);

	return (
		<div>
			<div className="mb-1 font-bold">Лучший исполнитель</div>
			<div className="flex gap-1.5">
				{data && (
					<>
						<UserAvatar
							id={data.id}
							className="size-[30px] overflow-hidden rounded-full"
							avatarId={data.avatarId || undefined}
							name={data.displayName}
						/>
						<div className="flex flex-col">
							<div>{data.displayName}</div>
							{Number(count)}
						</div>
					</>
				)}
			</div>
		</div>
	);
};
