import { expect, test, type Page } from '@playwright/test'

/**
 * Asserts that the current viewport has zero horizontal scroll overflow.
 */
async function expectNoHorizontalOverflow(page: Page) {
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  )
  expect(hasOverflow).toBe(false)
}

test.describe('Fritzi E2E — Desktop & Mobile', () => {
  test('lands directly on Roadmap with SEO tags, Fritzi icon, and About Fritzi dialog', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    await page.goto('/')

    // Verify SEO title & description metadata for Fritzi
    await expect(page).toHaveTitle(/Fritzi/i)
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content')
    expect(metaDesc).toContain('A1')
    expect(metaDesc).toContain('B1')

    // Lands directly on the stepping-stone Roadmap (no standalone Home tab)
    await expect(page.getByText(/Daily 1-Hour Habit/i)).toBeVisible()
    await expectNoHorizontalOverflow(page)

    // Open rightmost '?' About Fritzi dialog and verify privacy guarantee & C1 roadmap
    await page.getByRole('button', { name: /About Fritzi/i }).click()
    const aboutDialog = page.getByRole('dialog')
    await expect(aboutDialog).toBeVisible()
    await expect(
      aboutDialog.getByText(/We do not store any of your data\. Everything lives in your browser/i),
    ).toBeVisible()
    await expect(aboutDialog.getByText(/Coming Next · B2 → C1/i)).toBeVisible()
    await expect(aboutDialog.getByRole('button', { name: /Share with Friends/i })).toBeVisible()
    await expectNoHorizontalOverflow(page)

    await page.keyboard.press('Escape')
    await expect(aboutDialog).toBeHidden()
    expect(errors).toEqual([])
  })

  test('navigates A1, A2, and B1 roadmap phases and completes a full bite-sized lesson with TutorAvatar', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    await page.goto('/')
    await expect(page.getByText(/Daily 1-Hour Habit/i)).toBeVisible()

    // Verify all 3 CEFR tabs exist and show authentic grammar modules
    await page.getByRole('tab', { name: /A2/i }).click()
    await expect(page.getByText(/Dative Case & Two-Way Prepositions/i)).toBeVisible()

    await page.getByRole('tab', { name: /B1/i }).click()
    await expect(page.getByText(/Genitive Case & Relative Clauses/i)).toBeVisible()
    await expect(page.getByText(/Passive Voice & Konjunktiv II/i)).toBeVisible()

    // Switch back to A1 and complete Lesson 1 end-to-end
    await page.getByRole('tab', { name: /A1/i }).click()
    await page.getByRole('button', { name: /Start First Lesson/i }).click()

    // Step 1: Quick Bit — verify 2D Duolingo-style Fritzi TutorAvatar renders cleanly
    const lessonAvatar = page.getByTestId('tutor-avatar')
    await expect(lessonAvatar).toBeVisible()
    await expect(lessonAvatar).toHaveAttribute('data-costume', 'default')
    await expect(lessonAvatar).toHaveAttribute('data-renderer', 'duolingo-2d')
    await expect(lessonAvatar.locator('svg').first()).toBeVisible()
    await expect(page.getByText(/Read any German word with 5 phonetic rules/i)).toBeVisible()
    await expectNoHorizontalOverflow(page)
    await page.getByRole('button', { name: /^Continue$/i }).click()

    // Step 2: Ear Training (Listen)
    await page.getByRole('button', { name: 'The street is beautiful.' }).click()
    await expect(page.getByTestId('tutor-avatar')).toBeVisible()
    await page.getByRole('button', { name: /^Continue$/i }).click()

    // Step 3: Speak Out Loud (use quiet-room self-check button in headless E2E)
    await page.getByRole('button', { name: /I said it aloud/i }).click()
    await page.getByRole('button', { name: /^Continue$/i }).click()

    // Step 4: Final Speak Out Loud -> Finish Lesson
    await page.getByRole('button', { name: /I said it aloud/i }).click()
    await page.getByRole('button', { name: /Finish Lesson/i }).click()

    // Completion screen shows XP earned and celebrating TutorAvatar
    await expect(page.getByText(/Lesson Complete!/i)).toBeVisible()
    await expect(page.getByTestId('tutor-avatar')).toBeVisible()
    await page.getByRole('button', { name: /Back to Roadmap/i }).click()

    // Confirm streak and XP updated
    await expect(page.getByText(/1d streak/i)).toBeVisible()
    expect(errors).toEqual([])
  })

  test('verifies Speaking Studio (TutorAvatar + A1–B1 Role-Plays) and Unified SM-2 Review', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    await page.goto('/')

    // Navigate to Speaking Studio (works on both desktop top nav and mobile bottom nav)
    await page.getByRole('button', { name: /^Speak$/i }).first().click()
    await expect(page.getByRole('heading', { name: /Speaking Studio/i })).toBeVisible()
    await expect(page.getByTestId('tutor-avatar')).toBeVisible()
    await expect(page.getByText(/German Job Interview \(B1\)/i)).toBeVisible()
    await expectNoHorizontalOverflow(page)

    // Verify category filter pills filter the 16 daily scenarios cleanly
    await page.getByRole('button', { name: /Health & Bureaucracy/i }).click()
    await expect(page.getByText(/Bürgeramt/i).first()).toBeVisible()
    await expectNoHorizontalOverflow(page)
    await page.getByRole('button', { name: /^All \(16\)$/i }).click()

    // Launch Berlin Café Role-Play and confirm 2D Duolingo-style 'barista' + Scenario Vocabulary Warm-Up
    await page.getByRole('button', { name: /Start Role-Play/i }).first().click()
    const rolePlayAvatar = page.getByTestId('tutor-avatar')
    await expect(rolePlayAvatar).toBeVisible()
    await expect(rolePlayAvatar).toHaveAttribute('data-costume', 'barista')
    await expect(rolePlayAvatar).toHaveAttribute('data-renderer', 'duolingo-2d')
    await expect(rolePlayAvatar.locator('svg').first()).toBeVisible()
    await expect(page.getByText(/Scenario Vocabulary \(5 key words\)/i)).toBeVisible()
    await expectNoHorizontalOverflow(page)
    await page.getByRole('button', { name: /^Missions$/i }).click()

    // Navigate to Smart Review (SM-2) — must be empty before studying anything
    await page.getByRole('button', { name: /^Review$/i }).first().click()
    await expect(page.getByRole('heading', { name: /Smart Review \(SM-2\)/i })).toBeVisible()
    await expect(page.getByText(/Nothing to review yet/i)).toBeVisible()
    await expectNoHorizontalOverflow(page)

    // Search Goethe dictionary, add a word to review, then verify it appears in My Review Deck
    await page.getByRole('tab', { name: /Goethe Dictionary/i }).click()
    await page.getByPlaceholder(/Search German or English/i).fill('Bahnhof')
    await expect(page.getByText(/Bahnhof/i).first()).toBeVisible()
    await page.getByRole('button', { name: /Add to Review/i }).first().click()

    await page.getByRole('tab', { name: /My Review Deck/i }).click()
    await page.getByRole('button', { name: /Reveal Meaning/i }).click()
    await page.getByRole('button', { name: /Got It/i }).click()
    expect(errors).toEqual([])
  })

  test('opens Grammar Reference Cheat Sheet with 4-case table and toggles Dark Mode cleanly', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    await page.goto('/')

    // Open Grammar Reference Cheat Sheet dialog from top bar
    await page.getByRole('button', { name: /Open A1–B1 Grammar Reference/i }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()

    // Verify all 4 German cases appear in the Articles & 4 Cases table
    await expect(dialog.getByText('Nominativ', { exact: true })).toBeVisible()
    await expect(dialog.getByText('Akkusativ', { exact: true })).toBeVisible()
    await expect(dialog.getByText('Dativ', { exact: true })).toBeVisible()
    await expect(dialog.getByText('Genitiv', { exact: true })).toBeVisible()
    await expect(dialog.getByText('der / ein', { exact: true })).toBeVisible()
    await expect(dialog.getByText('den / einen', { exact: true })).toBeVisible()
    await expectNoHorizontalOverflow(page)

    // Close dialog via Escape
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()

    // Toggle Dark Mode on and off and confirm html.dark class switches cleanly
    const html = page.locator('html')
    await expect(html).not.toHaveClass(/\bdark\b/)

    await page.getByRole('button', { name: /Switch to dark mode/i }).click()
    await expect(html).toHaveClass(/\bdark\b/)
    await expectNoHorizontalOverflow(page)

    await page.getByRole('button', { name: /Switch to light mode/i }).click()
    await expect(html).not.toHaveClass(/\bdark\b/)
    expect(errors).toEqual([])
  })

  test('persists starting level preference (A2) and exposes Profile Export Progress', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    await page.goto('/')

    // Go to Progress / Settings, verify Export Progress button, and select A2 as starting level
    await page.getByRole('button', { name: /^Progress$/i }).first().click()
    await expect(page.getByRole('button', { name: /Export Progress \(JSON\)/i })).toBeVisible()
    await expectNoHorizontalOverflow(page)
    await page.getByRole('button', { name: /Start at A2/i }).click()

    // Reload page and confirm A2 is still selected in IndexedDB
    await page.reload()
    await page.getByRole('button', { name: /^Roadmap$/i }).first().click()
    await expect(page.getByText(/Dative Case & Two-Way Prepositions/i)).toBeVisible()

    // Confirm zero horizontal overflow on the winding stepping-stone trail
    await expectNoHorizontalOverflow(page)
    expect(errors).toEqual([])
  })
})
