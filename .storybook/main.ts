import type { StorybookConfig } from '@storybook/core-common'
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: [],
  framework: '@storybook/react',
}
export default config
