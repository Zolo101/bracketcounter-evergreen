// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import "@poppanator/sveltekit-svg/dist/svg.d.ts";

declare global {
    const __BUILD_VERSION__: string;

    namespace App {
        // interface Error {}
        // interface Locals {}
        // interface PageData {}
        // interface PageState {}
        // interface Platform {}
    }
}
