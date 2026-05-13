'use client';

import { useSession } from '@/components/providers/session.provider';
import { env } from '@/lib/env';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { LogoTelegram, LogoYandex } from '@gravity-ui/icons';
import {
	ActionTooltip,
	Button,
	Card,
	ClipboardButton,
	Icon,
	Overlay,
	Text,
} from '@gravity-ui/uikit';
import { useGetOAuthAccounts } from '@manage-easy/sdk/hooks/oauthAccounts';
// import { useGetTelegramLink } from '@manage-easy/sdk/hooks/telegram';
import type { OAuthAccountEntity } from '@manage-easy/sdk/types';
import { For, Show } from '@manage-easy/ui';
import Link from 'next/link';

const UnlinkAccountDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/unlink-account').then(
		(e) => e.UnlinkAccountDialog,
	),
);

export function LinkedAccounts() {
	const session = useSession();
	const { data } = useGetOAuthAccounts();

	return (
		<div className="flex flex-col gap-4">
			<Show when={!!session.user.telegramId}>
				<TelegramCard />
			</Show>
			<For each={data}>
				{(account) => (
					<OAuthAccountCard
						key={`${account.providerId}_${account.providerUserId}`}
						account={account}
					/>
				)}
			</For>
			{/* // TODO */}
			{/* <Show when={!session.user.telegramId}>
				<LinkTelegramCard />
			</Show> */}
			<Show when={!data?.some((e) => e.providerId === 'Yandex')}>
				<LinkOAuthAccountCard provider="Yandex" />
			</Show>
		</div>
	);
}

function OAuthAccountCard({ account }: { account: OAuthAccountEntity }) {
	return (
		<ActionTooltip title="Отвязать аккаунт" openDelay={0}>
			<Card
				view="raised"
				type="action"
				className="!border-1 hover:!border-red-500"
				onClick={() => NiceModal.show(UnlinkAccountDialog, { account })}
			>
				<div className="flex items-center gap-2 px-6 py-4 hover:bg-red-500/10">
					<div className="flex w-full flex-col gap-2">
						<div className="flex items-center gap-2">
							{account.providerId === 'Yandex' && (
								<Icon data={LogoYandex} size={16} />
							)}
							<Text>{account.providerId}</Text>
						</div>
						<Text color="secondary">
							{account.email ?? account.providerUserId}
						</Text>
					</div>
					<div>
						<Button view="flat-danger">Отвязать</Button>
					</div>
				</div>
			</Card>
		</ActionTooltip>
	);
}

function LinkOAuthAccountCard({
	provider,
}: {
	provider: 'Yandex';
}) {
	return (
		<ActionTooltip title="Привязать аккаунт" openDelay={0}>
			<Link
				href={`${env.NEXT_PUBLIC_API_URL}/api/oauth/accounts/${provider.toLowerCase()}`}
				prefetch={false}
			>
				<Card
					view="raised"
					type="action"
					className="!border-1 hover:!border-blue-500"
				>
					<div className="flex items-center gap-2 px-6 py-4 hover:bg-blue-500/10">
						<div className="flex w-full flex-col gap-2">
							<div className="flex items-center gap-2">
								{provider === 'Yandex' && <Icon data={LogoYandex} size={16} />}
								<Text>{provider}</Text>
							</div>
							<Text color="secondary">Не привязан</Text>
						</div>
						<div>
							<Button view="flat-action">Привязать</Button>
						</div>
					</div>
				</Card>
			</Link>
		</ActionTooltip>
	);
}

//

function TelegramCard() {
	return (
		<ActionTooltip title="Перейти в телеграм-бота" openDelay={0}>
			<Link
				href={process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL as string}
				prefetch={false}
			>
				<Card
					view="raised"
					type="action"
					className="!border-1 hover:!border-blue-500"
				>
					<div className="flex items-center gap-2 px-6 py-4 hover:bg-blue-500/10">
						<div className="flex w-full flex-col gap-2">
							<div className="flex items-center gap-2">
								<Icon data={LogoTelegram} size={16} />
								<Text>Телеграм-бот</Text>
							</div>
							<Text color="secondary">
								{process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL as string}
							</Text>
						</div>
						<div>
							<Button view="flat-action">Перейти в бота</Button>
						</div>
					</div>
				</Card>
			</Link>
		</ActionTooltip>
	);
}

function LinkTelegramCard() {
	// TODO
	// const { data } = useGetTelegramLink();

	const data: undefined | Record<string, string> = {};
	return (
		<ActionTooltip title="Привязать телеграм-бота" openDelay={0}>
			{data ? (
				<Link href={data.link} prefetch={false} target="_blank">
					<Card
						view="raised"
						type="action"
						className="!border-1 hover:!border-blue-500"
					>
						<div className="flex items-center gap-2 px-6 py-4 hover:bg-blue-500/10">
							<div className="flex w-full flex-col gap-2">
								<div className="flex items-center gap-2">
									<Icon data={LogoTelegram} size={16} />
									<Text>Телеграм-бот</Text>
								</div>
								<Text color="secondary">Не привязан</Text>
							</div>
							<div className="flex items-center gap-2">
								<Button view="flat-action">Привязать</Button>
								<div
									onKeyDown={(e) => {
										e.preventDefault();
										e.stopPropagation();
									}}
									onClick={(e) => {
										e.preventDefault();
										e.stopPropagation();
									}}
								>
									<ClipboardButton
										text={`/start ${data.link.split('start=')[1]}`}
										size="m"
									/>
								</div>
							</div>
						</div>
					</Card>
				</Link>
			) : (
				<Card
					view="raised"
					type="action"
					className="!border-1 hover:!border-blue-500"
				>
					<div className="flex items-center gap-2 px-6 py-4 hover:bg-blue-500/10">
						<div className="flex w-full flex-col gap-2">
							<div className="flex items-center gap-2">
								<Icon data={LogoTelegram} size={16} />
								<Text>Телеграм-бот</Text>
							</div>
							<Text color="secondary">Не привязан</Text>
						</div>
						<div>
							<Button view="flat-action" loading>
								Привязать
							</Button>
						</div>
					</div>
					<Overlay />
				</Card>
			)}
		</ActionTooltip>
	);
}
