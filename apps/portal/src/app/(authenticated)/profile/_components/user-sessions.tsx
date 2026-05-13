'use client';

import { Compass, PersonPlanetEarth, Smartphone } from '@gravity-ui/icons';
import { Button, Card, Icon, Label, Text } from '@gravity-ui/uikit';
import {
	useGetSessions,
	useRevokeSession,
} from '@manage-easy/sdk/hooks/sessions';
import type { SessionEntity } from '@manage-easy/sdk/types';
import { For } from '@manage-easy/ui';

import { useSession } from '@/components/providers/session.provider';
import { LaptopIcon, TabletIcon } from 'lucide-react';

export function UserSessions() {
	const { id: currentSessionId } = useSession();
	const { data } = useGetSessions();

	const sessions = data?.sort((a, b) =>
		a.id === currentSessionId ? -1 : b.id === currentSessionId ? 1 : 0,
	);

	return (
		<For each={sessions}>
			{(session) =>
				session.id === currentSessionId ? (
					<CurrentSessionCard key={session.id} session={session} />
				) : (
					<SessionCard key={session.id} session={session} />
				)
			}
		</For>
	);
}

function CurrentSessionCard({
	session,
}: {
	session: SessionEntity;
}) {
	return (
		<Card view="raised" key={session.id} className="flex gap-2 px-6 py-4">
			<div className="flex w-full flex-col gap-2">
				<div className="flex items-center gap-2">
					{session.device?.type === 'mobile' ? (
						<Icon data={Smartphone} size={16} />
					) : session.device?.type === 'tablet' ? (
						<TabletIcon size={16} />
					) : (
						<LaptopIcon size={16} />
					)}
					<Text>{session.os?.name ?? 'Неизвестная система'}</Text>
					<Label theme="info">Это устройство</Label>
				</div>
				<div className="flex items-center gap-2">
					<Icon data={Compass} size={16} />
					<Text color="secondary">
						{session.browser ? (
							<>
								Браузер {session.browser.name} {session.browser.major}
							</>
						) : (
							<>Неизвестный браузер</>
						)}
					</Text>
				</div>
				<div className="flex items-center gap-2">
					<Icon data={PersonPlanetEarth} size={16} />
					<Text color="secondary">
						{session.ip ? (
							<>
								{[session.city || '', session.country || '']
									.filter(Boolean)
									.join(', ')
									.trim() || null}
								&nbsp; ({session.ip})
							</>
						) : (
							<>Неизвестный IP</>
						)}
					</Text>
				</div>
			</div>
		</Card>
	);
}

function SessionCard({
	session,
}: {
	session: SessionEntity;
}) {
	const { mutateAsync: revoke, isPending } = useRevokeSession();

	return (
		<Card
			key={session.id}
			view="raised"
			type="action"
			className="hover:!border-red-500 !border-1"
			onClick={() => revoke({ id: session.id })}
		>
			<div className="flex items-center gap-2 px-6 py-4 hover:bg-red-500/10">
				<div className="flex w-full flex-col gap-2">
					<div className="flex items-center gap-2">
						{session.device?.type === 'mobile' ? (
							<Icon data={Smartphone} size={16} />
						) : session.device?.type === 'tablet' ? (
							<TabletIcon size={16} />
						) : (
							<LaptopIcon size={16} />
						)}
						<Text>{session.os?.name ?? 'Неизвестная система'}</Text>
					</div>
					<div className="flex items-center gap-2">
						<Icon data={Compass} size={16} />
						<Text color="secondary">
							{session.browser ? (
								<>
									Браузер {session.browser.name} {session.browser.major}
								</>
							) : (
								<>Неизвестный браузер</>
							)}
						</Text>
					</div>
					<div className="flex items-center gap-2">
						<Icon data={PersonPlanetEarth} size={16} />
						<Text color="secondary">
							{session.ip ? (
								<>
									{[session.city || '', session.country || '']
										.filter(Boolean)
										.join(', ')
										.trim() || null}
									&nbsp; ({session.ip})
								</>
							) : (
								<>Неизвестный IP</>
							)}
						</Text>
					</div>
				</div>
				<div>
					<Button view="flat-danger" loading={isPending}>
						Завершить сессию
					</Button>
				</div>
			</div>
		</Card>
	);
}
