import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { TrashBin } from '@gravity-ui/icons';
import { Button, Card, Icon, Text } from '@gravity-ui/uikit';
import {
	getGanttDataQueryKey,
	useDeleteGanttLink,
} from '@manage-easy/sdk/hooks/projects';
import { useQueryClient } from '@tanstack/react-query';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const DeleteProjectWorkRelationDialog = NiceModal.create<{
	source: { id: number; title: string };
	target: { id: number; title: string };
	onSuccess?: () => void;
	projectId: number;
}>(({ source, target, projectId, onSuccess }) => {
	const queryClient = useQueryClient();
	const modal = useModal();
	const { mutateAsync: deleteLink } = useDeleteGanttLink({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getGanttDataQueryKey(projectId),
				});
				onSuccess?.();
				await modal.hide();
			},
		},
	});

	return (
		<BaseDialogWrapper size="m" title="Свойства связи">
			<div className="flex flex-col pb-5">
				<Card className="p-5!">{target.title}</Card>
				<div className="my-2 flex items-center justify-between">
					<Text>Зависит от</Text>
					<Button
						onClick={() =>
							deleteLink({
								source: source.id,
								target: target.id,
							})
						}
					>
						<Icon data={TrashBin} />
						Удалить связь
					</Button>
				</div>
				<Card className="p-5!">{source.title}</Card>
			</div>
		</BaseDialogWrapper>
	);
});
