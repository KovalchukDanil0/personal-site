import "unplugin-icons/types/svelte";

declare global {
	namespace App {
		interface BlogMetadataType {
			title: string;
			description: string;
			date: Date;
		}

		interface BlogGlobType {
			metadata: BlogMetadataType;
		}

		export interface ThemeState {
			value: () => Theme | undefined;
		}
	}
}
