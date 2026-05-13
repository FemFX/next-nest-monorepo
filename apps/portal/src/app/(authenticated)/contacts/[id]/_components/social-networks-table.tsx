import type { ReactNode } from 'react';

import { Pencil, TrashBin } from '@gravity-ui/icons';
import {
	Button,
	DefinitionList,
	Dialog,
	type DialogProps,
	DropdownMenu,
	Icon,
	Table,
	Tooltip,
	useMobile,
} from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { useDisclosure } from '@mantine/hooks';

import { socialNetworkPrefixMapper } from '@/app-configuration/mappers/social-networks';
import { CreateSocialNetworkModal } from '@/app-configuration/modals/create-social-network';
import { DeleteSocialNetworkDialog } from '@/app-configuration/modals/delete-social-network';
import { UpdateSocialNetworkModal } from '@/app-configuration/modals/update-social-network';
import { CreateButton } from '@/components/ui/create-button';
import { Link } from '@/components/ui/link';
import NiceModal from '@ebay/nice-modal-react';
import { ContactSocialNetworkEntity } from '@manage-easy/sdk/types';

export type DefinitionListEditableFieldProps = {
	title: string;
	contactId: number;
	field?: ReactNode;
	socialNetworks: ContactSocialNetworkEntity[];
	onClose?: () => void;
	onReset?: () => void;
	dialogProps?: EditableDialogProps;
};

export function DefinitionListSocialNetworkEditableField({
	field,
	socialNetworks,
	contactId,
	onClose,
	onReset,
	dialogProps,
}: DefinitionListEditableFieldProps) {
	const [isOpen, { open, close }] = useDisclosure();

	function onCloseDialog() {
		close();
		onReset?.();
		if (onClose) {
			setTimeout(() => {
				onClose();
			}, 500);
		}
	}

	const onSubmit = async () => {};
	return (
		<DefinitionList>
			<DefinitionList.Item name="Социальные сети">
				<div className="flex items-center gap-[12px]">
					{field || EmptyColumnSymbol}
					<Tooltip content="Редактировать" openDelay={0}>
						<Button size="xs" view="flat-secondary" onClick={open}>
							<Icon data={Pencil} size={14} />
						</Button>
					</Tooltip>

					<EditableDialog
						size="s"
						title="Социальные сети"
						{...dialogProps}
						isLoading={false}
						// isLoading={isLoading}
						isOpen={isOpen}
						onClose={onCloseDialog}
						onSubmit={async () => {
							await onSubmit().then(() => {
								onCloseDialog();
							});
						}}
					>
						<Table
							data={socialNetworks}
							columns={[
								{
									id: 'username',
									name: 'Логин',
									template: ({ username, platform }) => (
										<Link
											target="_blank"
											href={`${socialNetworkPrefixMapper[platform]}${username}`}
										>
											{username}
										</Link>
									),
								},
								{
									id: 'platform',
									name: 'Платформа',
									template: ({ platform }) => platform,
								},
								{
									width: '10%',
									id: 'actions',
									name: '',
									template: (data) => (
										<DropdownMenu
											items={[
												// {
												// 	action: () =>
												// 		NiceModal.show(CreateSocialNetworkModal, {
												// 			contactId,
												// 		}),
												// 	text: 'Добавить',
												// 	iconStart: (
												// 		<Icon data={Plus} size={16} className="mr-1.5" />
												// 	),
												// },
												{
													action: () =>
														NiceModal.show(UpdateSocialNetworkModal, {
															socialNetworkId: data.id,
															initial: data,
														}),
													text: 'Редактировать',
													iconStart: (
														<Icon data={Pencil} size={16} className="mr-1.5" />
													),
												},
												{
													action: () =>
														NiceModal.show(DeleteSocialNetworkDialog, {
															socialNetworkId: data.id,
														}),
													text: 'Удалить',
													theme: 'danger' as const,
													iconStart: (
														<Icon
															data={TrashBin}
															size={16}
															className="mr-1.5"
														/>
													),
												},
											]}
										/>
									),
								},
							]}
						/>
						<CreateButton
							onClick={() =>
								NiceModal.show(CreateSocialNetworkModal, {
									contactId,
								})
							}
						>
							Добавить
						</CreateButton>
					</EditableDialog>
				</div>
			</DefinitionList.Item>
		</DefinitionList>
	);
}

type EditableDialogProps = Omit<
	DialogProps,
	'disableOutsideClick' | 'onClose' | 'onOutsideClick' | 'open' | 'children'
>;

export function EditableDialog({
	size,
	title,
	children,
	onSubmit,
	isOpen,
	onClose,
	isLoading,
	...dialogProps
}: {
	title: string;
	children: ReactNode;
	isOpen: boolean;
	onClose: () => void;
	onSubmit: () => Promise<void>;
	isLoading: boolean;
} & EditableDialogProps) {
	const isMobile = useMobile();

	return (
		<Dialog
			{...dialogProps}
			disableOutsideClick={isMobile}
			open={isOpen}
			size={isMobile ? 's' : size}
			onClose={onClose}
			onOutsideClick={onClose}
		>
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					await onSubmit().then(() => {
						onClose();
					});
				}}
			>
				<Dialog.Header caption={title} />
				<Dialog.Body className="flex flex-col gap-[16px]">
					{children}
				</Dialog.Body>
			</form>
		</Dialog>
	);
}
