'use client';

import NiceModal from '@ebay/nice-modal-react';
import { ArrowRightArrowLeft, Minus, Plus } from '@gravity-ui/icons';
import {
	Button,
	type ButtonSize,
	Icon,
	type IconData,
} from '@gravity-ui/uikit';
import type { TransactionEntity } from '@manage-easy/sdk/types';

import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

type CreateTransactionType = 'income' | 'outcome' | 'transfer';

const CreateTransactionModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-transaction').then(
		(e) => e.CreateTransactionModal,
	),
);

export function CreateTransactionButton({
	type,
	onSuccess,
	size,
	isFlat = false,
	toAccountId,
	fromAccountId,
}: {
	type: CreateTransactionType;
	onSuccess?: (data?: TransactionEntity) => void;
	isFlat?: boolean;
	size?: ButtonSize;
	toAccountId?: number;
	fromAccountId?: number;
}) {
	return (
		<Can I="create" a="Transaction">
			<Button
				size={size ?? 'l'}
				view={isFlat ? 'flat-action' : 'action'}
				onClick={() =>
					NiceModal.show(CreateTransactionModal, {
						type,
						onSuccess,
						toAccountId,
						fromAccountId,
					})
				}
			>
				<Icon data={config[type].icon} />
				{config[type].title}
			</Button>
		</Can>
	);
}

const config: Record<
	CreateTransactionType,
	{
		icon: IconData;
		title: string;
	}
> = {
	income: {
		title: 'Поступление',
		icon: Plus,
	},
	outcome: {
		title: 'Расход',
		icon: Minus,
	},
	transfer: {
		title: 'Перевод',
		icon: ArrowRightArrowLeft,
	},
};
