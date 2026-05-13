import { ProjectAgreementInnerPage } from './_inner';

type Params = Promise<{ id: string; agreementId: string }>;

export default async function ProjectAgreementPage({
	params,
}: { params: Params }) {
	const { id, agreementId: agreementIdParam } = await params;
	const projectId = Number(id);
	const agreementId = Number(agreementIdParam);

	return (
		<ProjectAgreementInnerPage
			projectId={projectId}
			agreementId={agreementId}
		/>
	);
}
