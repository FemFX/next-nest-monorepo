import { useRejectTask, useUpdateTask } from '@manage-easy/sdk/hooks/tasks';
import { TaskStatus } from '@manage-easy/sdk/types';

export function useUpdateStatus(
	taskId: number,
	options?: { onSuccess?: () => void },
) {
	const { mutateAsync: update, isPending: isUpdatePending } = useUpdateTask({
		mutation: {
			onSuccess: async () => {
				options?.onSuccess?.();
			},
		},
	});
	const { mutateAsync: reject, isPending: isRejectPending } = useRejectTask({
		mutation: {
			onSuccess: async () => {
				options?.onSuccess?.();
			},
		},
	});

	const updateTaskStatus = async (status: TaskStatus, rejectReason?: string) =>
		status === TaskStatus.InProgress && rejectReason
			? reject({ id: taskId, data: { rejectReason } })
			: update({ id: taskId, data: { status } });

	return {
		updateTaskStatus,
		isLoading: isUpdatePending || isRejectPending,
	};
}
