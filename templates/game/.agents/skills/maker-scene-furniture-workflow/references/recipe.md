# 制作配方

配方描述素材和时序。以画布素材包根目录解析相对路径，实现见[TS 播放规则](game-integration.md)。将参考图和制作配方与最终游戏资源分开保存。
固定格式 version:1；size:[宽,高]；background 和 reference 必须与 size 同尺寸；playback.speed 默认 1。

    {
      "version": 1, "size": [1536, 864],
      "background": "source/empty.png", "reference": "source/full.png",
      "playback": {"speed": 1},
      "objects": [
        {
          "id": "chair", "label": "椅子", "category": "家具",
          "source": "source/chair.png", "bbox": [100, 300, 200, 300],
          "motion": "spring", "pivot": [0.5, 1], "duration": 1.2, "fps": 20,
          "start": 0, "speed": 1, "parent": null, "zIndex": 1
        },
        {
          "id": "chair_copy", "label": "第二把椅子",
          "reuseOf": "chair", "reuseReason": "同向同造型，仅摆放尺寸不同",
          "bbox": [600, 300, 160, 240], "start": 1.5, "speed": 1, "zIndex": 2
        }
      ]
    }

- bbox 是最终静态图的场景像素 xywh；不随裁切图尺寸变化。
- source 可为透明独立图或拆件图集；图集另填 extractRect:[左,上,右,下]，注意不是 xywh。
- 去透明边后缩放到 bbox 尺寸；可用 clipPolygon:[[归一化x,y],...] 排除人工确认的杂边，不能替代语义拆件。
- pivot 是静态图内归一化锚点；家具通常 [0.5,1]，布饰通常 [0.5,0]。
- motion:rock 适合高书柜，围绕底部锚点左右倾斜回摆、逐渐停稳；motion:slide 适合宽书桌，从左侧滑入并小幅摆动落稳。使用已烘焙的透明帧时，保留旋转留边，核对末帧与静态图一致。直接用 TS 控制的物件按时间插值，避免重复施加动画。
- motion:roll 用于地毯由上向下卷展。用独立透明帧表达卷筒收缩与纹理展开，静态图对应最后一帧。
- duration、start 单位为秒，转成播放数据时换算为毫秒。保留原始帧时长。
- reuseOf 直接引用唯一资源的实例 ID，不支持链式引用；不重复提供 source、motion、duration 或 pivot。独立 speed、start、bbox 保留。
- parent 是支撑依赖，不是相对坐标或变换继承。所有 bbox 都是场景绝对坐标；子物件至少等支撑物入场完成再出现。

## 已有逐帧动画

motion 设为 sequence，保留 source（最终静态图）、bbox，并提供 animationBox 与 sequence：

    {
      "motion": "sequence", "animationBox": [100, 280, 240, 160],
      "sequence": {
        "image": "source/unroll-atlas.png",
        "frames": [
          {"rect": [0, 0, 240, 160], "durationMs": 50},
          {"rect": [240, 0, 240, 160], "durationMs": 100}
        ]
      }
    }

rect 为图集像素 xywh，顺序就是播放顺序。使用等尺寸、未裁紧、未旋转的透明帧。animationBox 表示整个帧画幅在场景的位置，包含透明留边。序列复用实例也提供自己的 animationBox；不从静态 bbox 猜测留边。

交付时核对原始画幅与预览图。若附带 manifest.json，按 assetId 核对资源和帧信息。将最终图像加入外层 assets/，在 TS 中用 maker/assets 将资源 ID 映射到类型化成员。
