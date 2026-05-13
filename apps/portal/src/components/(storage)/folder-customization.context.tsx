import { DropdownMenuItem } from '@gravity-ui/uikit';
import React from 'react';

type FolderType = 'projectMediaFiles' | 'default' | string;

type FolderCustomization = {
	headerComponents?: React.ReactNode[];
	fileActions?: DropdownMenuItem[];
	folderActions?: DropdownMenuItem[];
};

type FolderCustomizations = Record<FolderType, FolderCustomization>;

const FolderCustomizationContext = React.createContext<{
	getCustomizations: (type: FolderType) => FolderCustomization;
	registerCustomizations: (
		type: FolderType,
		config: FolderCustomization,
	) => void;
}>({
	getCustomizations: () => ({}),
	registerCustomizations: () => {},
});

export const useFolderCustomization = () =>
	React.useContext(FolderCustomizationContext);

export const FolderCustomizationProvider: React.FC<React.PropsWithChildren> = ({
	children,
}) => {
	const [customizations, setCustomizations] =
		React.useState<FolderCustomizations>({
			projectMediaFiles: {
				headerComponents: [],
				folderActions: [
					{
						action: () => {},
						text: 'Назначить',
					},
				],
			},
			default: {},
		});

	const value = {
		getCustomizations: (type: FolderType) =>
			customizations[type] || customizations.default,

		registerCustomizations: (type: FolderType, config: FolderCustomization) => {
			setCustomizations((prev) => ({
				...prev,
				[type]: {
					...prev[type],
					...config,
					fileActions: [
						...(prev[type]?.fileActions || []),
						...(config.fileActions || []),
					],
					folderActions: [
						...(prev[type]?.folderActions || []),
						...(config.folderActions || []),
					],
				},
			}));
		},
	};

	return (
		<FolderCustomizationContext.Provider value={value}>
			{children}
		</FolderCustomizationContext.Provider>
	);
};
