import {
	Emoji,
	Mark,
	MarkdownEditorView,
	useMarkdownEditor,
} from '@gravity-ui/markdown-editor';
import client from '@manage-easy/sdk/client';
import type { StorageObjectEntity } from '@manage-easy/sdk/types';
import React from 'react';
import './styles.css';
import { cn } from '@manage-easy/cn';
import { emojiDefs } from './emoji';
import { parseInsertedUrlAsImage } from './imageUrl';

export function InlineMarkdownEditor({
	defaultValue,
	onChange,
	className,
	placeholder,
}: {
	placeholder?: string;
	defaultValue: string;
	onChange: (value: string) => void;
	className?: string;
}) {
	const editor = useMarkdownEditor({
		preset: 'yfm',
		initial: {
			markup: defaultValue,
			toolbarVisible: false,
			mode: 'wysiwyg',
		},
		md: {
			html: true,
			breaks: true,
			linkify: true,
			linkifyTlds: [],
		},
		wysiwygConfig: {
			extensions: (builder) =>
				builder
					.use(Mark)
					// .use(Color)
					.use(Emoji, { defs: emojiDefs }),
			extensionOptions: {
				imgSize: {
					parseInsertedUrlAsImage,
				},
			},
			placeholderOptions: placeholder
				? {
						value: placeholder,
					}
				: undefined,
		},
		experimental: {
			enableNewImageSizeCalculation: true,
			preserveEmptyRows: true,
			preserveMarkupFormatting: true,
		},
		handlers: {
			uploadFile: async (file) => {
				const formData = new FormData();
				formData.append('file', file);
				return client<StorageObjectEntity>({
					method: 'post',
					url: '/api/storage/upload',
					baseURL: process.env.NEXT_PUBLIC_API_URL,
					headers: {
						'Content-Type': 'multipart/form-data',
					},
					data: formData,
				}).then(({ data }) => ({
					url: `/view/${data.id}`,
				}));
			},
		},
	});

	React.useEffect(() => {
		if (editor.getValue() !== defaultValue) {
			editor.replace(defaultValue);
		}
	}, [editor, defaultValue]);

	React.useEffect(() => {
		function changeHandler() {
			const value = editor.getValue();
			if (value !== defaultValue) {
				onChange(value);
			}
		}

		editor.on('change', changeHandler);
		return () => {
			editor.off('change', changeHandler);
		};
	}, [editor, onChange, defaultValue]);

	return (
		<MarkdownEditorView
			editor={editor}
			settingsVisible={false}
			stickyToolbar={false}
			className={cn('inline-markdown-editor-wrapper', className)}
		/>
	);
}
