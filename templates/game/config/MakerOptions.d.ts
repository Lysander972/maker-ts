// Maker 0.0.47 的项目检查、发布配置及 project、settings、i18n、resources schema。
interface RuntimeOptions {
  multiplayer?: {
    enabled: boolean
    max_players?: number
    background_match?: boolean
    match_info?: Record<string, unknown>
    persistent_world?: Record<string, unknown>
  }
  [key: string]: unknown
}

interface Release {
  title?: string
  description?: string
  category?:
    | 'rpg'
    | 'casual'
    | 'action'
    | 'strategy'
    | 'simulation'
    | 'trivia'
    | 'arcade'
    | 'adventure'
    | 'card'
    | 'sports'
    | 'racing'
    | 'puzzle'
    | 'educational'
    | 'music'
    | 'word'
    | 'board'
  screen_orientation?: 'portrait' | 'landscape'
  trial_note?: string
  collection_type?: string
  app_platforms?: string
  app_id?: number
  developer_id?: number
  miniapp_id?: string
  gameplay_demo_video_id?: number
}

export interface ProjectOptions {
  version: `${number}.${number}.${number | '{x}'}`
  name?: string
  entry?: `${string}.lua`
  'entry@client'?: `${string}.lua`
  'entry@server'?: `${string}.lua`
  project_id?: string
  author?: { id: string; name?: string }
  description?: { short?: string; long?: string }
  taptap_publish?: Release
  assets?: {
    icon?: string
    screenshots?: string[]
    promotional_image?: string
    screenshot_urls?: string[]
    icon_url?: string
    promotional_image_url?: string
    cover_horizontal?: string
    cover_horizontal_url?: string
    cover_vertical?: string
    cover_vertical_url?: string
    square_promotional_image?: string
    square_promotional_image_url?: string
  }
  dc_publish_sync?: Record<string, unknown>
  metadata?: Record<string, unknown>
  '@runtime'?: RuntimeOptions
}

interface Source {
  tag?: string
  version?: `${number}.${number}.${number}`
  base_url?: string | [string, ...string[]]
}

export interface SettingsOptions {
  sources: {
    engine: Source & { tag: 'stable' }
    'engine-res': Source & { tag: 'stable' }
    'official-res': Source & { tag: 'stable' }
    [name: string]: Source
  }
  build: {
    generate_fs_path: true
    output_dir: '../dist'
    asset_dirs: ['../assets', '../scripts'] | ['../scripts', '../assets']
    asset_ignores: string[]
    fs_path_prefix?: string
    texture_cooking_ignores?: string[]
    tags?: Record<string, string>
    [
      platform: `${string}@${'android' | 'ios' | 'web' | 'pc' | 'linux' | 'macos' | 'windows'}`
    ]: unknown
  }
  upload?: Record<string, unknown>
  runtime?: RuntimeOptions
  '@runtime'?: RuntimeOptions
}

interface PatternRule {
  name: string
  pattern: string
  file_exts?: string[]
}

export interface I18nOptions {
  enabled?: boolean
  source_lang: string
  target_langs: [string, ...string[]]
  extract_rules?: (PatternRule & { group?: number })[]
  function_excludes?: string[]
  context_excludes?: {
    name: string
    prefix_pattern?: string
    suffix_pattern?: string
    file_exts?: string[]
  }[]
  content_excludes?: PatternRule[]
  file_exts?: string[]
  ignore_files?: string[]
  code?: {
    deferred_tr?: boolean
    concat_to_format?: boolean
    ignore_comments?: Record<string, string>
  }
  untranslated?: { fallback?: 'key' | 'source' }
  lang_to_display?: Record<string, string>
  translations_dir?: string
}

export interface ResourcesOptions {
  groups: Record<string, string[]>
  preload_groups: string[]
  '@runtime'?: RuntimeOptions
}
