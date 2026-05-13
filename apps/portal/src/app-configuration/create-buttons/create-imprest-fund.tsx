'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ArrowUturnCwRight } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { Coins, ReceiptRussianRuble } from 'lucide-react';

const CreateImprestFundModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-imprest-fund').then(
		(e) => e.CreateImprestFundModal,
	),
);

export function CreateImprestFundButton({
	type,
	fromAccountId,
	toAccountId,
}: {
	type: 'outcome' | 'betray' | 'return';
	fromAccountId?: number;
	toAccountId?: number;
}) {
	return (
		<Button
			onClick={() =>
				NiceModal.show(CreateImprestFundModal, {
					type,
					fromAccountId,
					toAccountId,
				})
			}
			size="l"
			view="action"
		>
			<Button.Icon>
				{type === 'outcome' ? (
					<ReceiptRussianRuble size={16} />
				) : type === 'betray' ? (
					<Coins size={16} />
				) : (
					<Icon data={ArrowUturnCwRight} />
				)}
			</Button.Icon>

			{type === 'outcome' ? 'Расход' : type === 'betray' ? 'Выдать' : 'Вернуть'}
		</Button>
	);
}
