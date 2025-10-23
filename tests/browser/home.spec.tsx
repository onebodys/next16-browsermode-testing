/// <reference types="@vitest/browser/matchers" />
import type { ComponentProps } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import Home from '../../app/page'

vi.mock('next/image', () => ({
  __esModule: true,
  default: ({ priority: _priority, ...props }: ComponentProps<'img'> & { priority?: boolean }) => (
    <img {...props} />
  ),
}))

test('ヒーローテキストが表示される', async () => {
  const screen = await render(<Home />)
  await expect.element(
    screen.getByRole('heading', { name: 'To get started, edit the page.tsx file.' }),
  ).toBeVisible()
})

test('主要リンクが表示される', async () => {
  const screen = await render(<Home />)
  await expect.element(screen.getByRole('link', { name: 'Documentation' })).toBeInTheDocument()
  await expect.element(screen.getByRole('link', { name: 'Deploy Now' })).toBeVisible()
})
