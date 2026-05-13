'use client';

import { Loader } from '@gravity-ui/uikit';
import { Overlay } from '@manage-easy/gravity-ui-extended';
import { useGetService } from '@manage-easy/sdk/hooks/services';
import { ServiceEntityType } from '@manage-easy/sdk/types';
import { useEffect, useState } from 'react';

export const ServicePageInner = ({ serviceId }: { serviceId: number }) => {
	const { data, isLoading } = useGetService(serviceId);
	const [iframeUrl, setIframeUrl] = useState<string | null>(null);

	useEffect(() => {
		const buildUrl = async () => {
			if (data?.type === ServiceEntityType.Iframe) {
				try {
					const url = new URL(data.payload);
					const signature = await signWithHMAC(url.toString(), data.secret);
					url.searchParams.set(
						'expires',
						(Date.now() + data.ttl * 60_000).toString(),
					);
					url.searchParams.set('sig', signature);

					setIframeUrl(url.toString());
				} catch (e) {
					console.error('Invalid iframe URL:', e);
				}
			}
		};

		buildUrl();
	}, [data]);

	if (
		!data ||
		(data.type === ServiceEntityType.Iframe && !iframeUrl) ||
		isLoading
	) {
		return (
			<div className="size-full relative">
				<Overlay visible>
					<Loader />
				</Overlay>
			</div>
		);
	}

	return (
		<div className="size-full relative">
			{data.type === ServiceEntityType.Iframe && iframeUrl && (
				<iframe
					className="size-full"
					title={data.title}
					src={iframeUrl}
					sandbox="allow-forms allow-same-origin"
				/>
			)}
		</div>
	);
};

async function signWithHMAC(message: string, secret: string): Promise<string> {
	const enc = new TextEncoder();

	const key = await crypto.subtle.importKey(
		'raw',
		enc.encode(secret),
		{ name: 'HMAC', hash: 'SHA-256' },
		false,
		['sign'],
	);

	const signature = await crypto.subtle.sign('HMAC', key, enc.encode(message));

	return bufferToHex(signature);
}

function bufferToHex(buffer: ArrayBuffer): string {
	return [...new Uint8Array(buffer)]
		.map((b) => b.toString(16).padStart(2, '0'))
		.join('');
}
