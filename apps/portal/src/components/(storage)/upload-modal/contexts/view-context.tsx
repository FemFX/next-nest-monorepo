'use client';
import {
	type ReactNode,
	createContext,
	use,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from 'react';

import { UploadModalView } from '@/components/(storage)/upload-modal/types';

interface UploadManagerViewContextType {
	currentView: UploadModalView;
	onReturnToBaseView: () => void;
	openStorageManager: () => void;
	openLinkManager: () => void;
	openCamera: () => void;
}

const UploadManagerViewContext = createContext<
	UploadManagerViewContextType | undefined
>(undefined);

export const UploadManagerViewProvider = ({
	isOpen,
	children,
}: {
	isOpen: boolean;
	children: ReactNode;
}) => {
	const [currentView, setCurrentView] = useState<UploadModalView>(
		UploadModalView.Base,
	);

	useEffect(() => {
		if (!isOpen) {
			setCurrentView(UploadModalView.Base);
		}
	}, [isOpen]);

	const onReturnToBaseView = useCallback(() => {
		setCurrentView(UploadModalView.Base);
	}, []);

	const openStorageManager = useCallback(() => {
		setCurrentView(UploadModalView.Storage);
	}, []);

	const openLinkManager = useCallback(() => {
		setCurrentView(UploadModalView.Url);
	}, []);

	const openCamera = useCallback(() => {
		setCurrentView(UploadModalView.Camera);
	}, []);

	const contextValue = useMemo(
		() => ({
			currentView,
			onReturnToBaseView,
			openStorageManager,
			openLinkManager,
			openCamera,
		}),
		[
			currentView,
			onReturnToBaseView,
			openStorageManager,
			openLinkManager,
			openCamera,
		],
	);

	return (
		<UploadManagerViewContext value={contextValue}>
			{children}
		</UploadManagerViewContext>
	);
};

export const useUploadManagerViewContext = (): UploadManagerViewContextType => {
	const context = use(UploadManagerViewContext);
	if (!context) {
		throw new Error(
			'useUploadManagerViewContext must be used within a UploadManagerViewContext',
		);
	}
	return context;
};
