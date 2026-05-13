'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import { memo } from 'react';

const CreateProjectWorkDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-work').then(
		(e) => e.CreateProjectWorkDialog,
	),
);

export const EstimateEditorWorkAdder = memo(
	({
		stageId,
		projectId,
		order,
	}: {
		stageId: number;
		projectId: number;
		order?: number;
	}) => {
		return (
			<Can I="create" a="ProjectWork">
				<div className="border border-transparent py-[16px]">
					<div className="h-8 pl-[calc(35px)] pr-[24px]">
						<CreateButton
							view="outlined-action"
							size="m"
							onClick={() =>
								NiceModal.show(CreateProjectWorkDialog, {
									stageId,
									projectId,
									order,
									inProgress: true,
								})
							}
						>
							Добавить работу
						</CreateButton>
					</div>
				</div>
			</Can>
		);
	},
);
