import { mergeConfig, type UserConfig } from "vite";
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-docs",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: { builder: { viteConfigPath: ".storybook/vite.config.ts" } },
  },
  viteFinal: async (config) => {
    return mergeConfig(config, {
      base: process.env.STORYBOOK_BASE ?? "/",
      // Storybook ships its preview runtime as a single prebuilt module.
      // Keep Vite's 500 kB budget for all other preview chunks.
      plugins: [{
        name: "storybook-chunk-budget",
        apply: "build",
        generateBundle(_, bundle) {
          for (const chunk of Object.values(bundle)) {
            if (chunk.type !== "chunk" || chunk.name === "storybook-runtime") continue;
            const size = Buffer.byteLength(chunk.code) / 1000;
            if (size > 500) this.warn(`${chunk.fileName} exceeds 500 kB (${size.toFixed(2)} kB)`);
          }
        },
      }],
      build: {
        chunkSizeWarningLimit: 850,
        rolldownOptions: {
          output: {
            strictExecutionOrder: true,
            codeSplitting: {
              includeDependenciesRecursively: false,
              groups: [
                { name: "storybook-runtime", test: /\/storybook\/dist\/preview\/runtime\.js$/ },
                { name: "storybook-components", test: /\/storybook\/dist\/components\/index\.js$/ },
              ],
            },
          },
        },
      },
    } satisfies UserConfig);
  },
};
export default config;
