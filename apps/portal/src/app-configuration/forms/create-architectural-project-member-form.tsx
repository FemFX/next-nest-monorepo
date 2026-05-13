import { Form, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';

import type { CreateArchitecturalProjectMemberDto } from '@manage-easy/sdk/types';
import { createArchitecturalProjectMemberDtoSchema } from '@manage-easy/sdk/zod';

import { UsersList } from '@/app-configuration/lists/users-list';
import { useCreateArchitecturalProjectMember } from '@manage-easy/sdk/hooks/architecturalProjectMembers';

export function CreateArchitecturalProjectMemberForm({
	architecturalProjectId,
	onSuccess,
}: {
	architecturalProjectId: number;
	onSuccess?: () => void;
}) {
	const form = useForm<CreateArchitecturalProjectMemberDto>({
		resolver: zodResolver(createArchitecturalProjectMemberDtoSchema),
		mode: 'onChange',
		defaultValues: {
			userId: undefined,
		},
	});

	const { mutateAsync: createProjectMember } =
		useCreateArchitecturalProjectMember({
			mutation: {
				onSuccess: async () => {
					form.reset();
					onSuccess?.();
				},
			},
		});

	return (
		<Form
			className="w-full"
			form={form}
			onSubmit={form.handleSubmit((data) =>
				createProjectMember({ projectId: architecturalProjectId, data }),
			)}
		>
			<UsersList
				// architecturalProjectId={architecturalProjectId}
				name="userId"
				architecturalProjectId={architecturalProjectId}
				control={form.control}
				onSubmit={form.handleSubmit((data) =>
					createProjectMember({ projectId: architecturalProjectId, data }),
				)}
			/>
		</Form>
	);
}
