export default {
  stories: ['../src/stories/**/*.stories.js', '../src/components/**/*.stories.js'],
  staticDirs: ['../public'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook-astro/framework', options: {} },
  core: { disableTelemetry: true },
};
