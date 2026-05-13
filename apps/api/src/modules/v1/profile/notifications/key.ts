export const notificationKey = {
	projects: {
		reminder: {
			stageCompletion: 'projects:reminder:for-members:stage-completion',
			stageStatus: 'projects:reminder:for-members:stage-status',
		},
	},
	tasks: {
		assigned: 'task:assigned',
		reminder: {
			forCreator: {
				doneButNotCompleted:
					'tasks:reminder:for-creator:task-done-but-not-completed',
			},
			forAssignee: {
				overdue: 'tasks:reminder:for-assignee:task-overdue',
			},
		},
	},
};
