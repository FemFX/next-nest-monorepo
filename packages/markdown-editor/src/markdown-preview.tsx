import '@diplodoc/transform/dist/css/yfm.css';
import '@diplodoc/transform/dist/js/yfm';

import { YfmStaticView } from '@gravity-ui/markdown-editor';
import { toHTML } from './transform';

export function MarkdownPreview({ value }: { value: string }) {
	return <YfmStaticView html={toHTML(value)} />;
}
