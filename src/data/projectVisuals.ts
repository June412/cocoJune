import type { Localized, ProjectId } from './content'

export type ProjectVisual = {
  // Paths are relative to public/, e.g. 'illustrations/alice.png'.
  illustration?: string
  video?: string
  demo?: { video: string; poster: string; aspect: string; sound?: boolean; captions?: { timing: string; text: Localized }[] }
  // Hover previews wait for the pointer before playing and stay non-interactive.
  hoverPlay?: boolean
  // Video scale knob. Change this number (1 = base size, 1.2 = 20% larger).
  previewScale?: number
  // Independent crop knobs for the video content; values are percentages per edge.
  previewVideoCrop?: { top?: number; right?: number; bottom?: number; left?: number }
  // Uniform zoom for the video inside a fixed-size preview frame; preserves the video's proportions.
  previewVideoZoom?: number
  // Fill the common frame without stretching when a source has a different aspect ratio.
  previewVideoFit?: 'contain' | 'cover'
  // Border scale knob. This is independent from the video scale.
  previewBorderScale?: number
  // Match the source video's frame so the sewn border hugs the actual video edge.
  previewAspect?: string
  // Hand-stitched preview frame; assign a different colour per video.
  previewBorder?: 'red' | 'blue' | 'yellow'
  // A still image can also serve as the video's poster.
  cover?: string
  // Use an actual project/game/repository URL; unset links keep a visible placeholder.
  link?: { href: string; label: Localized }
  illustrationAlt?: Localized
  coverAlt: Localized
}

// Generated character studies can be replaced with the author's own drawings.
// Unset illustration paths fall back to the original inline composition studies.
export const projectVisuals: Record<ProjectId, ProjectVisual> = {
  tinyroomies: {
    illustration: 'illustrations/tinyroomies-line-v2.webp',
    video: 'projects/tinyroomies/media/tea-table-card.mp4',
    cover: 'projects/tinyroomies/media/tea-table-card.webp',
    hoverPlay: true,
    previewAspect: '16 / 9',
    previewScale: 1.2,
    previewBorderScale: 1.03,
    previewBorder: 'red',
    illustrationAlt: { en: 'A bespectacled succulent-pot resident eagerly stepping forward', zh: '戴眼镜的多肉盆栽住客正好奇地迈步向前' },
    coverAlt: { en: 'The TinyRoomies residents gather around a wooden tea table in mixed reality.', zh: 'TinyRoomies 的住客在混合现实场景中围坐在木茶桌旁。' },
  },
  alice: {
    illustration: 'illustrations/alice-line-v7.webp',
    video: 'projects/alice-preview.mp4',
    cover: 'projects/alice-preview.webp',
    hoverPlay: true,
    previewScale: 1.2, // 外框尺寸与 HoldLight 一致
    previewBorderScale: 1.03, // 外框尺寸与 HoldLight 一致
    previewAspect: '16 / 9',
    previewVideoCrop: { top: 1.5, right: 0, bottom: 1.5, left: 0 },
    previewVideoZoom: 1.3, // 只放大 Alice 视频内容，保持比例并在框内裁边
    previewBorder: 'blue',
    illustrationAlt: { en: 'A simple damaged bunny-eared cloth doll tilted diagonally, with a needle and thread beside her', zh: '整体倾斜的简洁兔耳破损布娃娃，针线放在旁边' },
    coverAlt: { en: 'Alice doll-repair workshop', zh: 'Alice 玩偶修复工坊' },
  },
  'between-sips': {
    illustration: 'illustrations/between-sips-line-v3.webp',
    demo: { video: 'projects/between-sips/overview.mp4', poster: 'projects/between-sips/overview.webp', aspect: '16 / 9', sound: true },
    video: 'projects/between-sips-preview.mp4',
    cover: 'projects/between-sips-preview.webp',
    hoverPlay: true,
    previewScale: 1.2,
    previewBorderScale: 1.03,
    previewAspect: '16 / 9',
    previewBorder: 'yellow',
    illustrationAlt: { en: 'A simple cup of hot tea with two curls of steam', zh: '一杯冒着两缕热气的茶' },
    coverAlt: { en: 'The hand-painted world of Between Sips', zh: 'Between Sips 的手绘世界' },
  },
  'textile-toolkit': {
    illustration: 'illustrations/textile-toolkit-line-v3.webp',
    video: 'projects/textile-toolkit-preview.mp4',
    cover: 'projects/textile-toolkit-preview.webp',
    hoverPlay: true,
    previewScale: 1.2,
    previewBorderScale: 1.03,
    previewAspect: '16 / 9',
    previewVideoFit: 'cover',
    previewBorder: 'red',
    illustrationAlt: { en: 'A little hedgehog pincushion with five round-headed sewing pins on its back', zh: '圆背上插着五根球头缝纫针的小刺猬针插' },
    coverAlt: { en: 'Textile Toolkit materials and authoring tools', zh: 'Textile Toolkit 的织物材质与创作工具' },
  },
  'perspective-freeze': {
    illustration: 'illustrations/perspective-freeze-line-v1.webp',
    cover: 'projects/perspective-freeze/old-house/turning-box.webp',
    previewAspect: '16 / 9',
    previewScale: 1.2,
    previewBorderScale: 1.03,
    demo: {
      video: 'projects/perspective-freeze/old-house/gameplay-10s.mp4',
      poster: 'projects/perspective-freeze/old-house/turning-box.webp', aspect: '16 / 9', sound: true,
      captions: [
        { timing: '00:00:00.000 --> 00:00:02.300', text: { en: 'The wooden puppet crosses the frozen plank.', zh: '木偶走过冻结的木板。' } },
        { timing: '00:00:02.300 --> 00:00:05.433', text: { en: 'The puppet pushes a box towards the wall.', zh: '木偶把箱子推向墙边。' } },
        { timing: '00:00:05.433 --> 00:00:08.233', text: { en: 'The shadow figure walks along a strip of shade on the wall.', zh: '墙影沿着投影的上缘前进。' } },
        { timing: '00:00:08.233 --> 00:00:10.000', text: { en: 'The wooden box turns to reveal another room.', zh: '木盒转动，露出另一间房。' } },
      ],
    },
    previewBorder: 'blue',
    illustrationAlt: { en: 'A small figure looking at a cube through a frame', zh: '透过取景框看方块的小人' },
    coverAlt: { en: 'The tabletop box in Old House turns to reveal a miniature study.', zh: '《旧屋》的桌面木盒转动，露出一间微缩书房。' },
  },
  'x-ray': {
    illustration: 'illustrations/x-ray-line-v2.webp',
    video: 'projects/x-ray-preview.mp4',
    cover: 'projects/x-ray-preview.webp',
    hoverPlay: true,
    previewScale: 1.2,
    previewBorderScale: 1.03,
    previewAspect: '16 / 9',
    previewBorder: 'blue',
    illustrationAlt: { en: 'A little cube balancing on one foot and holding up its wobbling cross-section slices', zh: '单脚踮起、举手扶住头顶摇晃切片的小方块' },
    coverAlt: { en: 'Volumetric X-ray rendering', zh: '体数据 X 射线渲染' },
  },
  'opengl-2d-greeting-card': {
    illustration: 'illustrations/greeting-lantern-line-v1.webp',
    illustrationAlt: { en: 'A light bulb tilts to the right inside two rings of light', zh: '一盏向右倾斜的小灯，四周泛着两圈光晕' },
    cover: 'projects/reports/card/preview.jpg',
    video: 'projects/reports/card/preview.mp4',
    hoverPlay: true,
    previewScale: 1.2,
    previewBorderScale: 1.03,
    previewAspect: '960 / 530',
    previewBorder: 'yellow',
    demo: { video: 'projects/reports/card/demo.mp4', poster: 'projects/reports/card/demo.jpg', aspect: '1440 / 798' },
    link: { href: 'https://github.com/June412/opengl-2d-greeting-card', label: { en: 'View on GitHub', zh: '在 GitHub 查看' } },
    coverAlt: { en: 'Interactive campus greeting card', zh: '校园互动贺卡' },
  },
  'reality-link-cyber-travel': {
    illustration: 'illustrations/cyber-cloud-cat-line-v3.webp',
    illustrationAlt: { en: 'A cyber cat faces away with its beaded tail raised. A tilted ring circles its cloud mount. Two long rays shine beneath it, and a few irregular specks float alongside.', zh: '小猫背对着我们站在云上，翘着珠串尾巴。光环斜绕云身，两条长长的光线从云下散开，旁边浮着几颗大小不一的粒子。' },
    cover: 'projects/reports/travel/preview.jpg',
    video: 'projects/reports/travel/preview.mp4',
    hoverPlay: true,
    previewScale: 1.2,
    previewBorderScale: 1.03,
    previewAspect: '800 / 398',
    previewBorder: 'blue',
    demo: { video: 'projects/reports/travel/demo.mp4', poster: 'projects/reports/travel/demo.jpg', aspect: '1280 / 636' },
    link: { href: 'https://github.com/June412/reality-link-cyber-travel', label: { en: 'View on GitHub', zh: '在 GitHub 查看' } },
    coverAlt: { en: 'Interactive 3D cyberpunk city', zh: '可交互的 3D 赛博朋克城市' },
  },
  holdlight: {
    demo: { video: 'projects/holdlight/demo.mp4', poster: 'projects/holdlight/route-guidance.png', aspect: '16 / 9' },
    illustration: 'illustrations/holdlight-line-v2.webp',
    video: 'projects/holdlight-preview.mp4',
    cover: 'projects/holdlight-preview.webp',
    hoverPlay: true,
    previewScale: 1.2, // 调视频尺寸：改这里，例如 1.1 / 1.25
    previewBorderScale: 1.03, // 调缝线框尺寸：改这里
    previewVideoCrop: { top: 1.5, right: 0, bottom: 1.5, left: 0 }, // 按边裁剪百分比，不会拉伸
    previewAspect: '16 / 9',
    previewBorder: 'red',
    illustrationAlt: { en: 'A little climber gripping four holds beside a vertical wall line', zh: '沿着竖直墙线攀爬、手脚抓踩四个岩点的小攀岩者' },
    coverAlt: { en: 'HoldLight climbing route guidance', zh: 'HoldLight 攀岩路线引导' },
  },
}

export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const previewBorderUrl = (border: NonNullable<ProjectVisual['previewBorder']>) =>
  assetUrl(`borders/knit-border-${border}-v4.webp`)
