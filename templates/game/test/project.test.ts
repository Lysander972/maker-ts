import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'

/**
 * @need implementation: GAME_SCREENSHOTS_IMPL
 */
function checkScreenshots(): void {
  const project = JSON.parse(readFileSync('.project/project.json', 'utf8'))
  const screenshots = project.assets?.screenshots
  if (screenshots === undefined) return
  assert.ok(Array.isArray(screenshots), 'assets.screenshots 应为数组')
  for (const [index, file] of screenshots.entries()) {
    const slot = 'assets.screenshots[' + index + ']'
    if (file === '') {
      const url = project.assets.screenshot_urls?.[index]
      const synced = project.dc_publish_sync?.baseFields?.screenshot_urls?.[index]
      assert.ok(
        typeof url === 'string' &&
          url.startsWith('https://') &&
          URL.canParse(url) &&
          new URL(url).hostname,
        slot + ' 需要同位置的 HTTPS 截图地址',
      )
      assert.equal(url, synced, slot + ' 与开发者中心的截图地址不一致')
    } else {
      assert.ok(
        typeof file === 'string' &&
          !file.includes('\\') &&
          !file.includes(':') &&
          file.split('/').every((part: string) => !['', '.', '..'].includes(part)),
        slot + ' 需要项目相对路径',
      )
      assert.ok(statSync(file, { throwIfNoEntry: false })?.isFile(), slot + ' 找不到截图 ' + file)
    }
  }
}

/**
 * @need verification: GAME_SCREENSHOTS_TEST
 */
test('GAME_SCREENSHOTS_TEST 发布截图使用项目相对路径或已同步的 HTTPS 地址', checkScreenshots)
