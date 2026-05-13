import { CounterpartySelect } from '@/app-configuration/form-controls/counterparty';
import { EditableDialog } from '@/components/ui/editable-field';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { Pencil } from '@gravity-ui/icons';
import { Button, Icon, Text, Tooltip, User } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';

import {
	CounterpartyCategory,
	CounterpartyEntity,
	ProjectEntity,
} from '@manage-easy/sdk/types';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@manage-easy/ui';
import { formatPhoneNumber } from '@manage-easy/utils';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';

export function ProjectClientProperty({
	client,
	onSave,
	isLoading,
}: {
	client?: ProjectEntity['client'];
	isLoading: boolean;
	onSave: (values: Partial<ProjectEntity>) => Promise<void>;
}) {
	const [clientId, setClientId] = useState<number | null>(null);
	const [isOpen, { close, open }] = useDisclosure();
	return (
		<div className="flex items-center gap-[12px] px-[20px] py-[16px]">
			{client ? (
				<HoverCard closeDelay={0} openDelay={0}>
					<HoverCardTrigger>
						<User
							size="s"
							avatar={{ text: client?.title, theme: 'brand' }}
							name={client?.title}
							description={client?.email}
						/>
					</HoverCardTrigger>
					<HoverCardContent
						side="right"
						className="z-1000! flex w-[400px] flex-col gap-2"
					>
						<Text variant="subheader-2">{client.title}</Text>
						<Text>
							<span className="mr-1 font-bold">Почта:</span>
							{client.email ? (
								<Link href={`mailto:${client.email}`}>{client.email}</Link>
							) : (
								EmptyColumnSymbol
							)}
						</Text>
						<Text>
							<span className="mr-1 font-bold">Телефон:</span>
							{client.phone ? (
								<Link href={`tel:${client.phone}`}>
									{formatPhoneNumber(client.phone ?? '')}
								</Link>
							) : (
								EmptyColumnSymbol
							)}
						</Text>
					</HoverCardContent>
				</HoverCard>
			) : (
				EmptyColumnSymbol
			)}
			<Tooltip content="Редактировать" openDelay={0}>
				<Button size="xs" view="flat-secondary" onClick={open}>
					<Icon data={Pencil} size={14} />
				</Button>
			</Tooltip>
			<EditableDialog
				title="Клиент"
				// {...dialogProps}

				isLoading={isLoading}
				isOpen={isOpen}
				onClose={close}
				onSubmit={async () => {
					if (clientId) {
						await onSave({
							client: { id: clientId } as ProjectEntity['client'],
						}).then(() => {
							close();
						});
					}
				}}
			>
				<CounterpartySelect
					size="l"
					categories={[CounterpartyCategory.Client]}
					value={clientId}
					multiple={false}
					onUpdate={(e) => setClientId(e as number | null)}
				/>
			</EditableDialog>
		</div>
	);
}
export function ProjectClientPropertyInner({
	client,
}: { client: CounterpartyEntity }) {
	return (
		<HoverCard closeDelay={0} openDelay={0}>
			<HoverCardTrigger className="flex items-center gap-1">
				<User size="s" avatar={{ text: client.title, theme: 'brand' }} />
				<Link href={routes.counterparty(client.id)}>{client.title}</Link>
			</HoverCardTrigger>
			<HoverCardContent
				side="right"
				className="z-1000! flex w-[400px] flex-col gap-2"
			>
				<Text variant="subheader-2">{client.title}</Text>
				<Text>
					<span className="mr-1 font-bold">Почта:</span>
					{client.email ? (
						<Link href={`mailto:${client.email}`}>{client.email}</Link>
					) : (
						EmptyColumnSymbol
					)}
				</Text>
				<Text>
					<span className="mr-1 font-bold">Телефон:</span>
					{client.phone ? (
						<Link href={`tel:${client.phone}`}>
							{formatPhoneNumber(client.phone ?? '')}
						</Link>
					) : (
						EmptyColumnSymbol
					)}
				</Text>
			</HoverCardContent>
		</HoverCard>
	);
}
