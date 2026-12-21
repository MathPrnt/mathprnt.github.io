import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'dark',
    brandTitle: 'Mathieu Parent · Design system',
    appBg: '#211e20',
    appContentBg: '#211e20',
    barBg: '#211e20',
    colorSecondary: '#555568',
    textColor: '#e9efec',
  }),
});
