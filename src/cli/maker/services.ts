import { basename, extname } from 'node:path'
import { MakerOptions, type Field, type Fields, type Values } from './options.ts'
import { z } from 'zod'
import { Dict, Option } from 'static-oop-for-aot'
import {
  MakerDestination,
  type MakerDestinationError,
} from '../../application/maker/destination.ts'
import { MakerReceipt, type Render } from './receipts.ts'

/**
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 */
interface ServiceDefinition {
  name: string
  tool: string
  about: string
  guide: string[]
  fields: Fields
  readonly render: Render
}
interface ServiceDraft extends ServiceDefinition, Partial<ServiceSettings> {}
export interface Service extends ServiceDefinition, ServiceSettings {}
interface ServiceSettings {
  example: string
  build: boolean
  configuration: boolean
  workbench: string
  extension: string
  translate: (input: Values) => Values
  renderText: (message: string) => string
}

class ServiceInputError extends Error {
  private readonly label: string = 'ServiceInputError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
import type { ServiceRequest } from '../../application/maker/protocol.ts'
interface DialogueLine {
  character_name: string
  text: string
}
interface VideoReference {
  role: string
  url: string
}
export class MakerServices {
  private constructor() {}
  public static readonly services: readonly Service[] = MakerServices.create()
  private static create(): Service[] {
    const required: Partial<Field> = { required: true }
    const many: Partial<Field> = { multiple: true }
    const output: Field = MakerOptions.option(
      '文件',
      '保存到 assets/ 下的相对路径，省略时使用官方默认目录',
    )
    const prompt: Field = MakerOptions.option('描述', '生成内容', required)
    const imageFields: Fields = {
      prompt,
      size: MakerOptions.option('宽x高', '最终像素尺寸，例如 256x256', {
        ...required,
        target: 'target_size',
      }),
      output,
      name: MakerOptions.option('名称', '不含扩展名，指定 --output 时从文件名推断'),
      reference: MakerOptions.option(
        '参考图',
        '路径或 URL，可重复，最多 14 张。image3 最多 3 张，seedream 最多 10 张',
        { ...many, target: 'reference_images' },
      ),
      transparent: MakerOptions.flag('生成透明背景'),
      ratio: MakerOptions.choices('1:1 2:3 3:2 3:4 4:3 9:16 16:9 21:9 5:4 4:5', '画面比例', {
        target: 'aspect_ratio',
      }),
      model: MakerOptions.choices('default nanobanana gpt image3 seedream', '图像模型'),
      quality: MakerOptions.choices('low medium high xhigh max auto', '图像质量'),
      resolution: MakerOptions.choices('0.5K 1K 2K 4K', '生成分辨率'),
      thinking: MakerOptions.choices('minimal high', '推理强度', { target: 'thinking_level' }),
      seed: MakerOptions.number('整数', '随机种子'),
    }
    const character: Field = MakerOptions.option('角色', '角色名称', {
      ...required,
      target: 'character_name',
    })
    const noPreview: Field = MakerOptions.flag('隐藏远端预览链接', 'suppress_preview_links')
    const taskId: Field = MakerOptions.option('ID', '创建任务返回的 ID')
    const audioName: Field = MakerOptions.option('名称', '音频文件名，不含扩展名', {
      target: 'output_name',
    })
    const imageExample: string = '--prompt "金色硬币" --size 256x256 --output assets/ui/coin.png'
    const imageGuide: string =
      '用户未指定模型时用 default。每张本地图片或 data URL 最多 10 MiB。优先使用返回的本地路径。'
    const voiceGuide: string =
      '先用 npm run maker -- canvas audio-characters --q <角色> 核对角色和音色路由。重名或绑定不可用时先解决，豆包路由使用画布音频功能。'
    const selectionGuide: string[] = [voiceGuide, '同一项目逐个角色完成试音和确认。']
    const serviceDrafts: ServiceDraft[] = [
      {
        name: 'submit',
        tool: 'maker_build_current_directory',
        workbench: 'build',
        build: true,
        about: '构建并自检。云端只提交当前仓库，本地同步完整游戏仓库并发起平台构建。',
        guide: [
          '仅在明确要求提交、推送产物或远端构建时使用。先用 npm run maker -- doctor 核对绑定。本地试玩用 npm run maker -- runtime start。',
          '提交前检查待推送内容和重复素材。assets/ 变更达 80 个文件时可建议每批至多 80 个，素材和 .meta 一起提交。',
          '单个素材达 20 MiB 或合计达 200 MiB 时提醒一次即可。以上建议不阻止提交。',
          '超时先核对远端状态和本地诊断，避免重复提交。构建成功后用 npm run maker -- logs watch 查看云端运行日志。',
        ],
        fields: {
          message: MakerOptions.option('说明', '提交说明'),
          'commit-cloud': MakerOptions.option(
            '路径',
            '先提交该路径的云端改动，再同步完整游戏仓库。先用 npm run maker -- doctor --cloud-diff 核对并保留所需内容',
          ),
          entry: MakerOptions.option('TS 文件', '游戏入口，如 src/main.ts'),
          'client-entry': MakerOptions.option('TS 文件', '客户端入口', { target: 'entry_client' }),
          'server-entry': MakerOptions.option('TS 文件', '服务端入口', { target: 'entry_server' }),
          multiplayer: MakerOptions.flag('开启多人游戏', 'enabled'),
          'single-player': MakerOptions.option('', '关闭多人游戏', {
            negative: true,
            target: 'enabled',
          }),
          'max-players': MakerOptions.number('人数', '最大人数 2–100'),
          'background-match': MakerOptions.flag('后台匹配'),
          match: MakerOptions.choices('free_match free_match_with_ai', '匹配方式', {
            target: 'desc_name',
          }),
          'match-players': MakerOptions.number('人数', '开始所需人数', { target: 'player_number' }),
          'start-now': MakerOptions.flag('立即开始', 'immediately_start'),
          'match-timeout': MakerOptions.number('秒', '等待 AI 补位时间'),
          'persistent-world': MakerOptions.flag('开启持久世界'),
          'timeout-ms': MakerOptions.number('毫秒', '远端构建超时'),
        },
        translate: MakerServices.submitRequest,
        render: MakerReceipt.submission,
      },
      {
        name: 'image generate',
        tool: 'generate_image',
        about: '按描述生成 PNG 图片。用 --output 指定文件，或用 --name 自动命名。',
        guide: ['一次生成一张新图。修改原图用 npm run maker -- image edit。', imageGuide],
        fields: imageFields,
        extension: '.png',
        translate: MakerServices.imageRequest,
        render: MakerReceipt.image,
        example: imageExample,
      },
      {
        name: 'image edit',
        tool: 'edit_image',
        about: '按描述编辑原图。用 --output 指定新 PNG 文件，或用 --name 自动命名。',
        guide: [
          '--image 指定原图，--reference 补充参考图。image3、seedream 的张数上限包含原图。',
          imageGuide,
        ],
        fields: {
          image: MakerOptions.option('原图', '源图片路径或 URL', required),
          ...imageFields,
        },
        extension: '.png',
        translate: MakerServices.imageRequest,
        render: MakerReceipt.image,
        example:
          '--image assets/ui/coin.png --prompt "改为银色" --size 256x256 --output assets/ui/silver.png',
      },
      {
        name: 'model',
        tool: 'create_3d_asset',
        about: '生成或查询模型。继续任务时提供资产和步骤 ID。',
        guide: [
          '直接生成用 direct。需要预览时用 reviewed，向用户展示全部预览，等明确同意后再用 continue。',
          '用 query 查进度，get_options 查步骤选项，post_process 做后处理。优先使用返回的本地文件。',
        ],
        fields: {
          action: MakerOptions.choices(
            'start continue query get_options post_process',
            '任务操作',
            required,
          ),
          'asset-id': MakerOptions.option('ID', '模型资产 ID'),
          'task-id': taskId,
          'step-id': MakerOptions.option('步骤', '继续任务或查看选项的步骤'),
          prompt: MakerOptions.option('描述', '模型外观'),
          front: MakerOptions.option('图片', '正面'),
          back: MakerOptions.option('图片', '背面'),
          left: MakerOptions.option('图片', '左侧'),
          right: MakerOptions.option('图片', '右侧'),
          strategy: MakerOptions.choices('direct reviewed reviewed_multiview', '生成策略', {
            target: 'generation_strategy',
          }),
          subject: MakerOptions.choices('biped quadruped scenery other', '审核模式下的主体类别', {
            target: 'subject_type',
          }),
          quality: MakerOptions.choices('fast balanced high_quality', '模型质量', {
            target: 'quality_tier',
          }),
          operation: MakerOptions.choices('rig texture retopology convert', '后处理操作'),
          option: MakerOptions.option('键=值', '服务支持的高级选项，可重复', many),
          confirm: MakerOptions.flag('确认当前步骤'),
          output: MakerOptions.option('目录', '模型和预览图保存到 assets/ 下的目录'),
        },
        example: '--action query --asset-id 123 --output assets/props/robot',
        translate: MakerServices.modelRequest,
        render: MakerReceipt.model,
      },
      {
        name: 'music',
        tool: 'text_to_music',
        about: '生成配乐。指定风格和曲名时启用自定义模式。',
        guide: [
          '背景音乐或歌曲用此命令，音效用 npm run maker -- sound generate。',
          '普通模式可引用公开 HTTP(S) 地址或已有远端映射的素材。自定义模式用 --style 和 --title。',
          '服务每 20 秒查一次进度，最长等待 50 分钟。超时保留任务 ID，先核对原任务。',
        ],
        fields: {
          prompt,
          output,
          style: MakerOptions.option('风格', '音乐风格'),
          title: MakerOptions.option('曲名', '自定义曲名'),
          instrumental: MakerOptions.flag('纯音乐'),
          avoid: MakerOptions.option('风格', '要排除的风格', { target: 'negativeTags' }),
          vocal: MakerOptions.choices('m f', '歌声音色', { target: 'vocalGender' }),
          image: MakerOptions.option('图片', '参考图片，最多 5 张', {
            ...many,
            target: 'imageUrls',
          }),
          video: MakerOptions.option('视频', '参考视频，最多 1 个', {
            ...many,
            target: 'videoUrls',
          }),
          audio: MakerOptions.option('音频', '参考音频，总参考数最多 10 个', {
            ...many,
            target: 'audioUrls',
          }),
        },
        translate: MakerServices.musicRequest,
        render: MakerReceipt.music,
      },
      {
        name: 'video create',
        tool: 'create_video_task',
        about:
          '创建视频任务。按输入自动选择文字、首尾帧或多媒体参考模式。成片用 video query 保存。',
        guide: [
          '仅在用户明确要求生成视频时调用。按秒估算积分，时长省略或为 -1 时按模型最长时长计算。',
          '2.0 每秒 200 积分，最长 15 秒。2.5 每秒 300 积分，最长 30 秒。',
          'wan 最长 30 秒。480p、720p、1080p 每秒分别 42、84、168 积分，省略分辨率按 1080p 计。',
          '仅当预估超过 1000 积分时，告知估算值并说明实际扣费以生成结果为准。',
          '等用户明确同意后，在原参数上加 --confirmed。未超出门槛时省略此选项。',
          '参考图片、视频、音频单个上限分别为 30、50、15 MiB。返回待处理任务后至少等 120 秒再查询。',
        ],
        fields: {
          prompt: MakerOptions.option('描述', '纯文字模式必填'),
          first: MakerOptions.option('图片', '首帧'),
          last: MakerOptions.option('图片', '尾帧'),
          image: MakerOptions.option('图片', '参考图，可重复', many),
          video: MakerOptions.option('视频', '参考视频，可重复', many),
          audio: MakerOptions.option('音频', '参考音频，可重复', many),
          model: MakerOptions.choices('default 2.0 2.5 wan', '视频模型'),
          resolution: MakerOptions.choices('480p 720p 1080p', '分辨率'),
          ratio: MakerOptions.choices('16:9 4:3 1:1 3:4 9:16 21:9 adaptive', '画面比例'),
          duration: MakerOptions.number('秒', '视频时长，-1 由模型决定'),
          'generate-audio': MakerOptions.flag('生成有声视频'),
          'no-audio': MakerOptions.option('', '静音', { negative: true, target: 'generate_audio' }),
          'no-last-frame': MakerOptions.option('', '省略尾帧链接', {
            negative: true,
            target: 'return_last_frame',
          }),
          'web-search': MakerOptions.flag('文字模式下联网搜索', 'enable_web_search'),
          'no-preview': noPreview,
          'expires-in': MakerOptions.number('秒', '任务过期时间', {
            target: 'execution_expires_after',
          }),
          confirmed: MakerOptions.flag('仅在创作者确认费用后使用', 'user_confirmed'),
        },
        translate: MakerServices.videoRequest,
        render: MakerReceipt.video,
        example: '--first assets/ui/coin.png --prompt "金币旋转" --duration 5',
      },
      {
        name: 'video query',
        tool: 'query_video_task',
        about: '查询原任务，完成后保存视频。',
        guide: [
          '创建返回待处理任务或并发受限时查原任务。仍在处理时至少间隔 120 秒，完成后查询可释放任务名额。',
          '优先使用本地视频和尾帧，仅在需要外部分享时提供远端链接。',
        ],
        fields: { 'task-id': { ...taskId, ...required }, output, 'no-preview': noPreview },
        extension: '.mp4',
        render: MakerReceipt.video,
        example: '--task-id 123 --output assets/video/opening.mp4',
      },
      {
        name: 'sound generate',
        tool: 'text_to_sound_effect',
        about: '合成单个音效。',
        guide: [
          '用中文或英文描述声音。时长为近似值，超过 120 秒请分段生成并自行拼接。优先使用本地音频。',
        ],
        fields: {
          prompt: MakerOptions.option('描述', '声音描述', { ...required, target: 'text' }),
          output,
          name: audioName,
          duration: MakerOptions.number('秒', '大于 0，最多 120 秒', {
            target: 'duration_seconds',
          }),
          loop: MakerOptions.flag('无缝循环'),
          reference: MakerOptions.option('图片', '参考图，最多 5 MiB', {
            target: 'reference_image',
          }),
        },
        translate: MakerServices.soundRequest,
        render: MakerReceipt.sound,
      },
      {
        name: 'dialogue',
        tool: 'text_to_dialogue',
        about: '按输入顺序合成已绑定角色的对白。',
        guide: [
          voiceGuide,
          '缺少音色时先用 npm run maker -- voice audition 试音，再用 npm run maker -- voice confirm 绑定。',
          '用 [sad]、[laughing] 和标点控制语气与停顿。优先使用本地对白。',
        ],
        fields: {
          line: MakerOptions.option('角色:台词', '每句一个 --line', { ...required, ...many }),
          output,
          name: audioName,
          language: MakerOptions.option('语言', '默认 cmn', { target: 'language_code' }),
          stability: MakerOptions.number('数值', '0–1，默认 0.5'),
        },
        translate: MakerServices.dialogueRequest,
        render: MakerReceipt.dialogue,
        example: '--line "店主:欢迎！" --line "玩家:你好" --output assets/audio/shop.mp3',
      },
      {
        name: 'voice audition',
        tool: 'audition_voices_for_character',
        about: '生成角色试音候选。',
        guide: [
          ...selectionGuide,
          '按角色性格和说话方式准备试音台词。试听文件不作正式素材。',
          '向用户展示全部临时试听，等明确选择后再确认音色。',
        ],
        fields: {
          character,
          description: MakerOptions.option('描述', '角色音色', {
            ...required,
            target: 'character_description',
          }),
          line: MakerOptions.option('台词', '至少 100 个字符', {
            ...required,
            target: 'audition_line',
          }),
          count: MakerOptions.number('数量', '1–3 个候选，默认 3 个', {
            target: 'candidate_count',
          }),
        },
        translate: MakerServices.auditionRequest,
        render: MakerReceipt.audition,
      },
      {
        name: 'voice confirm',
        tool: 'confirm_character_voice',
        about: '为角色保存选中的音色。',
        guide: [
          ...selectionGuide,
          '仅在用户明确选定试音编号后传 --index，明确接受推荐时才可省略。',
          '每次确认占用一个 ElevenLabs 音色名额。绑定后用 npm run maker -- dialogue 合成对白。',
        ],
        fields: {
          character,
          index: MakerOptions.number('编号', '从 1 开始，明确接受推荐时可省略', {
            target: 'selected_index',
          }),
        },
        render: MakerReceipt.voice,
        example: '--character 店主 --index 2',
      },
      {
        name: 'qrcode',
        tool: 'generate_test_qrcode',
        workbench: 'qrcode',
        build: true,
        about: '为绑定的游戏生成手机测试二维码。',
        guide: [
          '仅用于用户要求扫码测试，或广告查询提示缺少应用或开发者身份。可能上传测试版本并创建 TapTap 应用。',
          '首次省略 --orientation。仅在缺少方向时请用户选择横屏或竖屏，确认后重试。已有方向不可修改。',
        ],
        fields: {
          orientation: MakerOptions.choices('portrait landscape', '已确认的屏幕方向', {
            target: 'confirmed_screen_orientation',
          }),
        },
        render: MakerReceipt.qrcode,
        renderText: MakerReceipt.qrMessage,
      },
      {
        name: 'whitelist',
        tool: 'add_test_whitelist',
        configuration: true,
        about: '授权指定 TapTap 用户测试当前游戏。',
        guide: ['先完成首次提交和测试二维码生成。仅填写用户明确提供的 TapTap 用户 ID。'],
        fields: { 'user-id': MakerOptions.number('ID', 'TapTap 用户 ID', required) },
        render: MakerReceipt.whitelist,
      },
      {
        name: 'ads',
        tool: 'get_ad_config',
        configuration: true,
        about: '查询当前游戏广告位。',
        guide: [
          '先查广告接入指南，用 npm run maker -- doctor 核对项目配置，再查询广告状态。缺少配置时不要自动提交。',
          '缺少应用或开发者身份时先用 npm run maker -- qrcode 一次，再查广告。未开通时展示提示和链接，等用户处理后再查。',
          '远端同步只更新云端配置。接入和测试前核对 .project/settings.json 中的 @runtime.ad。',
        ],
        fields: {},
        render: MakerReceipt.ads,
      },
      {
        name: 'feedback',
        tool: 'get_debug_feedbacks',
        about: '查看反馈和附件。默认只读，--mark-processed 会标记为已处理。',
        guide: [
          '仅读取已下载的本地日志和截图。候选路径和远端地址不代表文件已下载。',
          '用 --session-id 查本局日志。如有更多历史，按返回进度继续。',
        ],
        fields: {
          'developer-id': MakerOptions.number('ID', '开发者 ID'),
          limit: MakerOptions.number('条数', '默认 5 条'),
          status: MakerOptions.choices('all unread processed', '反馈状态'),
          'mark-processed': MakerOptions.flag('取回未处理项并标记', 'fetch_and_mark_processed'),
          'moment-id': MakerOptions.option('ID', '帖子 ID'),
          'user-id': MakerOptions.option('ID', '玩家 ID'),
          'session-id': MakerOptions.option('ID', '查询本局日志', { target: 'game_session_id' }),
        },
        translate: (source: Values): Values => {
          const input: Values = { ...source }
          if (
            input.fetch_and_mark_processed === true &&
            (typeof input.status === 'string' ||
              typeof input.moment_id === 'string' ||
              typeof input.game_session_id === 'string')
          )
            throw new ServiceInputError(
              '--mark-processed 仅适用于拉取未处理反馈，请移除状态、帖子或游戏局选项',
            )
          if (typeof input.status === 'string')
            input.status = ['all', 'unread', 'processed'].indexOf(z.string().parse(input.status))
          if (input.fetch_and_mark_processed !== true) input.fetch_and_mark_processed = false
          return input
        },
        render: MakerReceipt.feedback,
      },
    ]

    return serviceDrafts.map((draft: ServiceDraft): Service => ({
      example: '',
      build: false,
      configuration: false,
      workbench: '',
      extension: '',
      translate: (input: Values): Values => input,
      renderText: (message: string): string => message,
      ...draft,
    }))
  }
  private static imageRequest(this: void, input: Values): Values {
    if (typeof input.name !== 'string' || input.name.length === 0)
      throw new ServiceInputError('请用 --output 指定图片文件，或用 --name 命名')
    const size: string[] = String(input.target_size).split('x')
    if (
      size.length !== 2 ||
      size.some((n: string): boolean => !Number.isInteger(Number(n)) || Number(n) <= 0)
    )
      throw new ServiceInputError('--size 需要宽x高，例如 256x256')
    return input
  }

  /** @external-input-exempt 按官方 Maker 工具的动态字段分组，透传原始值。 */
  private static group(source: Values, keys: readonly string[]): [Values, Values] {
    const entries: readonly (readonly [string, unknown])[] = Dict.entries(source)
    return [
      Dict.fromEntries(
        entries.filter(([key]: readonly [string, unknown]): boolean => keys.includes(key)),
      ),
      Dict.fromEntries(
        entries.filter(([key]: readonly [string, unknown]): boolean => !keys.includes(key)),
      ),
    ]
  }
  private static submitRequest(this: void, source: Values): Values {
    const [multi, remaining]: [Values, Values] = MakerServices.group(source, [
      'enabled',
      'max_players',
      'background_match',
    ])
    const [match, rest]: [Values, Values] = MakerServices.group(remaining, [
      'desc_name',
      'player_number',
      'immediately_start',
      'match_timeout',
    ])
    if (typeof multi.max_players === 'number' && (multi.max_players < 2 || multi.max_players > 100))
      throw new ServiceInputError('--max-players 范围为 2–100')
    if (
      typeof match.player_number === 'number' &&
      typeof multi.max_players === 'number' &&
      match.player_number > multi.max_players
    )
      throw new ServiceInputError('--match-players 不能超过 --max-players')
    if (Dict.keys(match).length > 0) multi.match_info = match
    const { persistent_world, ...input }: Values = rest
    if (typeof persistent_world === 'boolean')
      multi.persistent_world = { enabled: persistent_world }
    if (Dict.keys(multi).length > 0) input.multiplayer = multi
    return input
  }
  private static modelRequest(this: void, source: Values): Values {
    const [payload, remaining]: [Values, Values] = MakerServices.group(source, [
      'prompt',
      'generation_strategy',
      'quality_tier',
      'operation',
      'subject_type',
      'confirm',
    ])
    const [views, rest]: [Values, Values] = MakerServices.group(remaining, [
      'front',
      'left',
      'back',
      'right',
    ])
    if (Dict.keys(views).length > 0) payload.images = views
    const { option, ...input }: Values = rest
    if (Array.isArray(option)) {
      payload.options = Dict.fromEntries(
        option.map((pair: string): [string, NonNullable<z.util.JSONType>] => {
          const i: number = pair.indexOf('=')
          if (i <= 0 || i === pair.length - 1) throw new ServiceInputError('--option 需要 键=值')
          const value: string = pair.slice(i + 1)
          return [
            pair.slice(0, i),
            value === 'true' || value === 'false'
              ? value === 'true'
              : Number.isFinite(Number(value))
                ? Number(value)
                : value,
          ]
        }),
      )
    }
    if (
      input.action === 'query' &&
      typeof input.asset_id !== 'string' &&
      typeof input.task_id !== 'string'
    )
      throw new ServiceInputError('模型查询需要 --asset-id 或 --task-id')
    if (
      input.action === 'continue' &&
      (typeof input.asset_id !== 'string' || typeof input.step_id !== 'string')
    )
      throw new ServiceInputError('继续模型任务需要 --asset-id 和 --step-id')
    if (
      input.action === 'post_process' &&
      (typeof input.asset_id !== 'string' || typeof payload.operation !== 'string')
    )
      throw new ServiceInputError('模型后处理需要 --asset-id 和 --operation')
    if (
      input.action === 'start' &&
      payload.generation_strategy === 'reviewed' &&
      typeof payload.prompt === 'string' &&
      typeof payload.subject_type !== 'string'
    )
      throw new ServiceInputError('审核模式的文字输入需要 --subject')
    if (Dict.keys(payload).length > 0) input.payload = payload
    return input
  }
  private static references(kind: string, list: object): VideoReference[] {
    return z
      .array(z.string())
      .parse(list)
      .map((url: string): VideoReference => ({ role: 'reference_' + kind, url }))
  }
  private static videoRequest(this: void, source: Values): Values {
    const { first, last, image, video, audio, ...rest }: Values = source
    const references: boolean = Array.isArray(image) || Array.isArray(video) || Array.isArray(audio)

    if (typeof last === 'string' && typeof first !== 'string')
      throw new ServiceInputError('--last 需要同时指定 --first')
    if (typeof first === 'string' && references)
      throw new ServiceInputError('首尾帧和多媒体参考不能同时使用')
    const input: Values = MakerServices.videoMode(source, rest, references)
    if (input.enable_web_search === true && input.mode !== 'text_to_video')
      throw new ServiceInputError('--web-search 仅适用于文字生成视频')
    return input
  }
  private static dialogueRequest(this: void, input: Values): Values {
    const { line, ...rest }: Values = input
    return {
      ...rest,
      inputs: z
        .array(z.string())
        .parse(line)
        .map((item: string): DialogueLine => {
          const split: number = item.indexOf(':')
          if (split < 1 || item.slice(split + 1).trim().length === 0)
            throw new ServiceInputError('--line 需要 "角色:台词"')
          return { character_name: item.slice(0, split).trim(), text: item.slice(split + 1).trim() }
        }),
    }
  }
  private static musicRequest(this: void, source: Values): Values {
    const input: Values = { ...source }
    const images: number = Array.isArray(input.imageUrls) ? input.imageUrls.length : 0
    const videos: number = Array.isArray(input.videoUrls) ? input.videoUrls.length : 0
    const audio: number = Array.isArray(input.audioUrls) ? input.audioUrls.length : 0
    if (images > 5 || videos > 1 || images + videos + audio > 10)
      throw new ServiceInputError('配乐最多使用 5 张图片、1 个视频，参考素材总数不超过 10')
    if (
      input.instrumental === true ||
      typeof input.style === 'string' ||
      typeof input.title === 'string'
    )
      input.customMode = true
    if (
      input.customMode === true &&
      (typeof input.style !== 'string' || typeof input.title !== 'string')
    )
      throw new ServiceInputError('自定义配乐需要 --style 和 --title')
    if (
      input.customMode === true &&
      (Array.isArray(input.imageUrls) ||
        Array.isArray(input.videoUrls) ||
        Array.isArray(input.audioUrls))
    )
      throw new ServiceInputError('参考素材仅适用于普通配乐')
    return input
  }
  private static soundRequest(this: void, input: Values): Values {
    if (
      typeof input.duration_seconds === 'number' &&
      (input.duration_seconds <= 0 || input.duration_seconds > 120)
    )
      throw new ServiceInputError('--duration 必须大于 0 且不超过 120 秒')
    return input
  }
  private static auditionRequest(this: void, input: Values): Values {
    if (Array.from(String(input.audition_line)).length < 100)
      throw new ServiceInputError('--line 试音台词至少需要 100 个字符')
    if (
      typeof input.candidate_count === 'number' &&
      (!Number.isInteger(input.candidate_count) ||
        input.candidate_count < 1 ||
        input.candidate_count > 3)
    )
      throw new ServiceInputError('--count 需要 1–3 的整数')
    return input
  }
  public static serviceMessage(service: Service, message: string): string {
    let result: string = service.renderText(message)
    for (const { name, tool } of MakerServices.services)
      result = result.replaceAll(tool, 'npm run maker -- ' + name)
    return result
  }

  /** @throws {MakerDestinationError} */
  public static serviceInput(service: Service, root: string, input: Values): ServiceRequest {
    const { output, ...parameters }: Values = input
    let destination: Option<string> = Option.None()
    if (typeof output === 'string') {
      const path: string = MakerDestination.asset(
        root,
        output,
        service.tool === 'create_3d_asset',
        service.extension,
      )
      destination = Option.Some(path)
      const stem: string = basename(path, extname(path))
      const field: Option<Field> = Option.fromUndefined(service.fields.name)
      if (field.isSome()) {
        const key: string = field.get().target.length > 0 ? field.get().target : 'name'
        return {
          payload: service.translate({ ...Dict.fromEntries([[key, stem]]), ...parameters }),
          destination,
        }
      }
    }
    return { payload: service.translate(parameters), destination }
  }

  private static videoMode(source: Values, rest: Values, references: boolean): Values {
    const input: Values = { ...rest }
    const { first, last, image, video, audio }: Values = source
    if (typeof first === 'string') {
      input.mode = typeof last === 'string' ? 'first_last_frame' : 'first_frame'
      input.images = [
        { role: 'first_frame', url: first },
        ...(typeof last === 'string' ? [{ role: 'last_frame', url: last }] : []),
      ]
    } else if (references) {
      input.mode = 'multi_modal_reference'
      if (Array.isArray(image)) input.images = MakerServices.references('image', image)
      if (Array.isArray(video)) input.videos = MakerServices.references('video', video)
      if (Array.isArray(audio)) input.audios = MakerServices.references('audio', audio)
    } else {
      if (typeof input.prompt !== 'string') throw new ServiceInputError('文字生成视频需要 --prompt')
      input.mode = 'text_to_video'
    }
    return input
  }
}
