// import adapter from "@sveltejs/adapter-netlify";
import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { sveltekit } from "@sveltejs/kit/vite";
import { enhancedImages } from "@sveltejs/enhanced-img";
import { defineConfig, type Plugin } from "vite";
import svg from "@poppanator/sveltekit-svg";

const buildVersion = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const deploymentVersion = (): Plugin => ({
    name: "deployment-version",
    apply: "build",
    generateBundle() {
        this.emitFile({
            type: "asset",
            fileName: "version.json",
            source: JSON.stringify({ version: buildVersion })
        });
    }
});

export default defineConfig({
    define: {
        __BUILD_VERSION__: JSON.stringify(buildVersion)
    },
    plugins: [
        tailwindcss(),
        enhancedImages(),
        sveltekit({
            // Consult https://svelte.dev/docs/kit/integrations
            // for more information about preprocessors
            compilerOptions: { experimental: { async: true } },
            preprocess: vitePreprocess(),
            // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
            // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
            // See https://svelte.dev/docs/kit/adapters for more information about adapters.
            adapter: adapter()
        }),
        svg({ svgoOptions: { plugins: [{ name: "prefixIds" }] } }),
        deploymentVersion()
    ]
});
