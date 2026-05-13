'use client';
import { useSetCurrentPeerId } from '@/app/chat/_components/messenger';
import { useChatDrawerStore } from '@/components/layout/sidebar/content/chat-button';
import { usePresence } from '@/components/presence.context';
import { apiClient } from '@/lib/api-client';
import { useGetUsersOptions } from '@manage-easy/sdk/hooks/users';
import { PeerType } from '@repo/api-contracts';
import { Icon20BookmarkOutline } from '@vkontakte/icons';
import { Avatar, Tooltip } from '@vkontakte/vkui';
import { useMemo } from 'react';
import { useUser } from '../providers/session.provider';

export function LayoutRightPanel() {
	const setIsOpenChatDrawer = useChatDrawerStore((store) => store.setIsOpen);
	const setCurrentPeerId = useSetCurrentPeerId();
	const { data: users } = useGetUsersOptions(
		{
			excludeMe: true,
		},
		{
			query: {
				select: (data) =>
					data.map((user) => ({
						id: Number(user.value),
						title: user.content,
						type: PeerType.Direct,
						lastMessage: null,
						avatarUrl: null,
					})),
			},
		},
	);
	const user = useUser();
	const { data: peers } = apiClient.peers.getPeers.useQuery({
		queryKey: ['peers', 'getPeers'],
		select: (data) =>
			data.body.map((peer) => ({
				id: peer.id,
				title: peer.title,
				lastMessage: peer.lastMessage
					? {
							text: peer.lastMessage.text,
							date: new Date(peer.lastMessage.createdAt),
							sender:
								user.id === peer.lastMessage.senderId
									? 'Вы'
									: peer.lastMessage.senderName,
						}
					: null,
				avatarUrl: null, // TODO
				type: peer.type,
			})),
	});

	const customFavoritePeer = useMemo(
		() => ({
			id: user.id,
			title: 'Избранное',
			lastMessage: null,
			type: PeerType.Self,
			avatarUrl: null,
			participants: [
				{
					user: {
						id: user.id,
						displayName: user.displayName || 'Вы',
					},
					lastReadAt: new Date(),
				},
			],
		}),
		[user.id, user.displayName],
	);

	const { onlineUsers } = usePresence();

	const combinedPeers = useMemo(() => {
		const peerMap = new Map(peers?.map((peer) => [peer.id, peer]));

		const hasSelfPeer = peers?.some((peer) => peer.type === PeerType.Self);

		const merged = (users ?? []).map((user) => {
			const peer = peerMap.get(user.id);
			return peer ?? { ...user, lastMessage: null };
		});

		for (const peer of (peers ?? []).filter(
			(p) => p.type !== PeerType.Direct,
		)) {
			// if (!peerMap.has(peer.id)) {
			merged.push(peer);
			// }
		}

		if (!hasSelfPeer) {
			merged.unshift(customFavoritePeer);
		}

		return merged
			.map((item) => ({
				...item,
				isOnline:
					onlineUsers.includes(item.id) && item.type === PeerType.Direct,
			}))
			.sort((a, b) => {
				if (a.lastMessage && b.lastMessage) {
					return b.lastMessage.date.getTime() - a.lastMessage.date.getTime();
				}
				if (a.isOnline !== b.isOnline) {
					return b.isOnline ? 1 : -1;
				}
				if (a.lastMessage) return -1;
				if (b.lastMessage) return 1;
				return a.title.localeCompare(b.title);
			});
	}, [users, peers, onlineUsers, customFavoritePeer]);

	return (
		<div className="hidden! md:flex! h-screen w-[72px] flex-col overflow-y-scroll border-l border-white/50 bg-white/10 backdrop-blur-lg">
			{combinedPeers.map((user) => (
				<div key={user.id} className="px-[8px] py-[1px]">
					<button
						type="button"
						onClick={() => {
							setIsOpenChatDrawer(true);
							setCurrentPeerId(user.id);
						}}
						className="relative grid h-14 w-full cursor-pointer select-none grid-cols-[auto_1fr_auto] grid-rows-[1fr_1fr] items-center gap-y-0.5 whitespace-nowrap rounded-[8px] p-[8px] hover:bg-[rgba(0,16,61,0.04)]"
					>
						<Tooltip title={user.title} placement="left" appearance="black">
							<>
								{!user.avatarUrl && user.type === PeerType.Self && (
									<Avatar size={40} gradientColor={2}>
										<Icon20BookmarkOutline />
									</Avatar>
								)}
								{!user.avatarUrl && user.type !== PeerType.Self && (
									<Avatar
										size={40}
										gradientColor={((user.id % 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6}
										initials={getInitials(user.title)}
									>
										{user.isOnline && (
											<Avatar.BadgeWithPreset preset="online" />
										)}
									</Avatar>
								)}
							</>
						</Tooltip>
					</button>
				</div>
			))}
		</div>
	);
}

export function getInitials(name: string) {
	if (!name) return '';

	return name
		.split(' ')
		.map((word) => word[0]?.toUpperCase())
		.join('');
}
