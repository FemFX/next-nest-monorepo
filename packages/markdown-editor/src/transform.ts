import { transform as yfmCut } from '@diplodoc/cut-extension';
import { transform as yfmFile } from '@diplodoc/file-extension';
import { transform as foldingHeadings } from '@diplodoc/folding-headings-extension';
import transform from '@diplodoc/transform';
import '@diplodoc/folding-headings-extension/runtime';
import { transform as yfmHtmlBlock } from '@diplodoc/html-extension';
import { transform as yfmTabs } from '@diplodoc/tabs-extension';
import anchors from '@diplodoc/transform/lib/plugins/anchors';
import checkbox from '@diplodoc/transform/lib/plugins/checkbox';
import code from '@diplodoc/transform/lib/plugins/code';
import deflist from '@diplodoc/transform/lib/plugins/deflist';
import imsize from '@diplodoc/transform/lib/plugins/imsize';
import meta from '@diplodoc/transform/lib/plugins/meta';
import monospace from '@diplodoc/transform/lib/plugins/monospace';
import notes from '@diplodoc/transform/lib/plugins/notes';
import sup from '@diplodoc/transform/lib/plugins/sup';
import yfmTable from '@diplodoc/transform/lib/plugins/table';
import video from '@diplodoc/transform/lib/plugins/video';

// import color from '@gravity-ui/markdown-editor/markdown-it/color';
import { bare as emoji } from '@gravity-ui/markdown-editor/markdown-it/emoji';
import ins from '@gravity-ui/markdown-editor/markdown-it/ins';
import mark from '@gravity-ui/markdown-editor/markdown-it/mark';
import sub from '@gravity-ui/markdown-editor/markdown-it/sub';
import { emojiDefs } from './emoji';

export const YFM_HTML_BLOCK_RUNTIME = 'extension:yfm-html-block';

export function toHTML(value: string) {
	return transform(value, {
		html: true,
		breaks: true,
		linkify: true,
		linkifyTlds: [],
		needToSanitizeHtml: false,
		plugins: [
			anchors,
			code,
			yfmCut({
				bundle: false,
			}),
			deflist,
			yfmFile({
				bundle: false,
			}),
			(md) => md.use(imsize, { enableInlineStyling: true }),
			meta,
			monospace,
			notes,
			sup,
			yfmTabs({
				bundle: false,
				features: {
					enabledVariants: {
						regular: true,
						radio: true,
						dropdown: false,
						accordion: false,
					},
				},
			}),
			video,
			yfmTable,
			(md) => md.use(emoji, { defs: emojiDefs }),
			checkbox,
			// color,
			ins,
			mark,
			sub,
			yfmHtmlBlock({
				bundle: false,
				runtimeJsPath: YFM_HTML_BLOCK_RUNTIME,
				head: `<base target="_blank" />
          <style>
            html, body {
              margin: 0;
              padding: 0;
            }
          </style>`,
			}),
			foldingHeadings({ bundle: false }),
		],
	}).result.html;
}
