import {
	counterpartyCategoryMapper,
	counterpartyCategoryThemeMapper,
} from '@/app-configuration/mappers/counterparty-category';
import { Label } from '@gravity-ui/uikit';
import { CounterpartyCategory } from '@manage-easy/sdk/types';

export const CounterpartyCategoryLabel = ({
	category,
}: { category: CounterpartyCategory }) => (
	<Label theme={counterpartyCategoryThemeMapper[category]}>
		{counterpartyCategoryMapper[category]}
	</Label>
);
export const CounterpartyCategoryEmptyLabel = ({
	category,
}: { category: CounterpartyCategory }) => (
	<Label
		size="s"
		className="size-4!"
		theme={counterpartyCategoryThemeMapper[category]}
	>
		&nbsp;
	</Label>
);
