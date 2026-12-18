import { render, screen } from '@testing-library/svelte';
import { expect, test } from 'vitest';
import Page from './+page.svelte';

test('shows the name of the app', () => {
  render(Page);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Roedy Webmail');
  expect(document.title).toBe('Roedy Webmail');
});
