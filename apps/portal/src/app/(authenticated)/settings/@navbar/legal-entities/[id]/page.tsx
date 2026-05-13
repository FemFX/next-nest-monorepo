import { LegalEntityHeaderNavBar } from './_inner';

type Params = Promise<{ id: string }>;

export default async function ProjectsSettingsNavbarSlot({
	params,
}: { params: Params }) {
	const { id } = await params;

	return <LegalEntityHeaderNavBar id={Number(id)} />;
}
