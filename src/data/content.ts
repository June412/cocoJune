import { galleryItems } from './drawingGallery'

export type Language = 'en' | 'zh'
export type Localized = { en: string; zh: string }
export const copy = (value: Localized, language: Language) => value[language]

export function formatProjectPeriod(period: string, language: Language) {
  return period.split(' — ').map(part => {
    if (part === 'Present') return language === 'zh' ? '至今' : 'Present'
    const [month, year] = part.split('.')
    if (language === 'zh') return year + ' 年 ' + Number(month) + ' 月'
    return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(Date.UTC(Number(year), Number(month) - 1)))
  }).join(' — ')
}

export type WorkCategory = 'games' | 'tools' | 'research'
export const workCategories: { id: WorkCategory; label: Localized }[] = [
  { id: 'games', label: { en: 'Games & XR', zh: '游戏与 XR' } },
  { id: 'research', label: { en: 'Interaction', zh: '交互设计' } },
  { id: 'tools', label: { en: 'Graphics & tools', zh: '图形与工具' } },
]
export type GalleryCategory = 'all' | 'character-design' | 'illustrations'
export const galleryCategories: { id: GalleryCategory; label: Localized }[] = [
  { id: 'all', label: { en: 'All', zh: '全部' } },
  { id: 'character-design', label: { en: 'Character design', zh: '角色设计' } },
  { id: 'illustrations', label: { en: 'Illustrations', zh: '插画' } },
]

export type ProjectId =
  | 'tinyroomies'
  | 'textile-toolkit'
  | 'alice'
  | 'between-sips'
  | 'perspective-freeze'
  | 'x-ray'
  | 'holdlight'
  | 'opengl-2d-greeting-card'
  | 'reality-link-cyber-travel'
export type ProjectEntry = {
  id: ProjectId
  title: string
  category: WorkCategory
  keywords: Localized[]
}
export type Project = ProjectEntry & {
  number: string
  discipline: Localized
  period: string
  ongoing: boolean
  role: Localized
  description: Localized
  overview: Localized
  contributions: Localized[]
  tools: string[]
  supervisors?: string[]
  note?: Localized
}

export const projects: Project[] = [
  {
    id: 'tinyroomies',
    number: '01',
    title: 'TinyRoomies',
    category: 'games',
    keywords: [
      { en: 'mixed reality', zh: '混合现实' },
      { en: 'joinery', zh: '榫卯' },
      { en: 'furniture making', zh: '家具制作' },
    ],
    discipline: { en: 'Mixed reality · Game design', zh: '混合现实 · 游戏设计' },
    period: '07.2026 — 11.2026',
    ongoing: false,
    role: { en: 'Game designer, 3D artist & developer', zh: '游戏设计 / 3D 美术 / 开发' },
    description: {
      en: 'Five tiny residents bring their workshop into the player’s room.',
      zh: '一间小小的工坊，五位迷你住客，在真实房间里一起制作家具。',
    },
    overview: {
      en: 'A mixed-reality crafting game for Quest 3. Five miniature residents move into the player’s physical room, bringing furniture requests, conversations, and a reason to make things by hand.',
      zh: '一款面向 Quest 3 的混合现实手作游戏。五位迷你住客来到玩家的真实房间，通过家具委托、对话和互动，连接虚拟角色与现实空间。',
    },
    contributions: [
      {
        en: 'Integrated controller input, surface calibration, spatial mapping, anchor recovery, and depth occlusion for crafting and furniture placement.',
        zh: '整合控制器输入、表面校准、空间映射、锚点恢复与深度遮挡，支持现实空间中的制作与家具摆放。',
      },
      {
        en: 'Built mortise-and-tenon assembly checks and hammering, sanding, carving, and painting interactions with visual, audio, and haptic feedback.',
        zh: '实现榫卯的对齐、插入方向、深度与装配顺序检查，以及敲击、打磨、雕刻、涂色与视听触觉反馈。',
      },
      {
        en: 'Modeled furniture, tools, and a fold-out suitcase workshop; rigged and animated characters; connected resident requests to crafting and furniture-use animations.',
        zh: '制作家具、工具与可展开的手提箱工坊，完成角色绑定和动画，并将住客任务连接到制作流程与家具使用动画。',
      },
    ],
    tools: ['Unity', 'C#', 'Blender', 'OpenXR', 'Meta XR'],
    note: { en: 'Supervised by Nan Xiang, XJTLU.', zh: '指导老师：西交利物浦大学 Nan Xiang。' },
  },
  {
    id: 'textile-toolkit',
    number: '02',
    title: 'Textile Studio',
    category: 'tools',
    keywords: [
      { en: 'fabric shaders', zh: '织物着色器' },
      { en: 'embroidery', zh: '刺绣' },
      { en: 'editor tools', zh: '编辑器工具' },
    ],
    discipline: { en: 'Technical art · Tools', zh: '技术美术 · 工具' },
    period: '03.2026 — 07.2026',
    ongoing: false,
    role: { en: 'Technical artist & graphics programmer', zh: '技术美术 / 图形程序开发' },
    description: {
      en: 'Exploring the texture of cloth, one shader and one stitch at a time.',
      zh: '从一束纱线到一块织物，用着色器和工具探索布料的质感。',
    },
    overview: {
      en: 'A set of textile authoring tools for Unity, combining fabric shaders with surface decoration workflows. Knit, corduroy, and satin materials sit alongside tools for stitches, embroidery, appliqué, and edge binding.',
      zh: '面向 Unity 的织物创作工具集，将针织、灯芯绒、缎面着色器，与缝线、刺绣、贴布和包边等表面装饰工具结合。',
    },
    contributions: [
      {
        en: 'Developed HLSL/ShaderLab fabric shaders in Unity URP, using textile references to model weave patterns and light response.',
        zh: '基于织物参考，在 Unity URP 中用 HLSL / ShaderLab 构建编织图案与光照响应。',
      },
      {
        en: 'Created editor tools for mesh-region selection, weave scale and direction, and surface decorations on static meshes.',
        zh: '开发网格区域选择、编织尺度与方向调整，以及静态网格表面装饰的编辑器工具。',
      },
      {
        en: 'Implemented reusable presets and editable layers, with export of meshes, materials, textures, and shaders.',
        zh: '实现可复用的 ScriptableObject 预设与可编辑图层，支持网格、材质、纹理与着色器导出。',
      },
    ],
    tools: ['Unity URP', 'HLSL', 'ShaderLab', 'C#'],
  },
  {
    id: 'alice',
    number: '03',
    title: 'Alice',
    category: 'games',
    keywords: [
      { en: 'doll repair', zh: '玩偶修补' },
      { en: 'stitching', zh: '针线交互' },
      { en: 'sound design', zh: '声音设计' },
    ],
    discipline: { en: 'Game design · Textile interactions', zh: '游戏设计 · 织物交互' },
    period: '06.2026 — 09.2026',
    ongoing: false,
    role: { en: 'Game designer, 3D artist & developer', zh: '游戏设计 / 3D 美术 / 开发' },
    description: {
      en: 'Mending dolls, pulling threads, and finding the stories held in small things.',
      zh: '修补玩偶，牵起线头，也慢慢发现小物件承载的故事。',
    },
    overview: {
      en: 'A desktop doll-repair game in Unity. Players repair and return customers’ dolls, discovering their stories through each request. Textile interactions and a pencil-hatched visual treatment shape the workshop.',
      zh: '一款使用 Unity 开发的桌面玩偶修复游戏。玩家修复并归还顾客的玩偶，通过每次委托发现故事；织物互动与铅笔排线的视觉表现共同构成工坊体验。',
    },
    contributions: [
      {
        en: 'Implemented needle insertion, stitch placement, and thread pulling, including position and tension checks and local fabric deformation.',
        zh: '实现穿针、落针和拉线交互，加入位置与张力检查，用可见线条和局部织物形变表现修补进度。',
      },
      {
        en: 'Applied custom textile shaders to clothing, yarn hair, and ribbons, with screen-space pencil hatching layered by luminance.',
        zh: '将自定义织物着色器应用于服装、毛线头发与丝带，并根据亮度叠加屏幕空间铅笔排线。',
      },
      {
        en: 'Created paper-textured menus, synchronized tool sounds, and time-of-day and weather variations with distinct lighting and ambience.',
        zh: '制作纸张质感菜单、同步工具音效，以及具有不同光照和环境音的昼夜与天气变化。',
      },
    ],
    tools: ['Unity', 'C#', 'Blender', 'HLSL'],
  },
  {
    id: 'between-sips',
    number: '04',
    title: 'Between Sips',
    category: 'games',
    keywords: [
      { en: 'tea pouring', zh: '双杯分茶' },
      { en: 'platforming', zh: '平台跳跃' },
      { en: 'branching dialogue', zh: '分支对话' },
    ],
    discipline: { en: '2D game · Hand-painted worlds', zh: '2D 游戏 · 手绘场景' },
    period: '01.2026 — 05.2026',
    ongoing: false,
    role: { en: 'Game & level design · Original art & animation', zh: '游戏与关卡设计 · 原画与角色动作' },
    description: {
      en: 'A hand-painted journey through information overload, tea, and a slower way of living.',
      zh: '在手绘世界中穿过信息过载，用一杯茶的时间找回生活的节奏。',
    },
    overview: {
      en: 'An old-city teahouse is the setting for this hand-painted story demo. A pot of Chaozhou gongfu tea brings Evan to the keeper’s table. Inside his memories lies the Endless Playback Factory.',
      zh: '这个手绘故事 Demo 从旧城巷里的一间茶寮开始。Evan 坐到主理人对面，桌上正泡着潮州工夫茶。他记忆里的世界，是一座无尽播放工厂。',
    },
    contributions: [
      {
        en: 'I adapted Chaozhou gongfu tea for two cups and designed three ways the guest could respond on returning to the table.',
        zh: '我把潮州工夫茶的待客节奏改编成双杯泡茶交互，并设计了回到茶桌时的三种回应。',
      },
      {
        en: 'I arranged the platforms by hand and revised the deep factory around a single downhill journey and an uphill return.',
        zh: '我手工摆放平台，把深层工厂反复调整成一段顺带下行、再逆带爬回来的路线。',
      },
      {
        en: 'I supplied the original paintings and character poses, and led design iteration in Unity.',
        zh: '我绘制了原画和角色动作，并主导关卡与玩法在 Unity 里的迭代。',
      },
    ],
    tools: ['Unity', 'Photoshop', 'Procreate', 'Spine', 'After Effects'],
  },
  {
    id: 'holdlight',
    number: '07',
    title: 'HoldLight',
    category: 'research',
    keywords: [
      { en: 'accessible climbing', zh: '无障碍攀岩' },
      { en: 'route preview', zh: '路线预览' },
      { en: 'audio cues', zh: '语音引导' },
    ],
    discipline: { en: 'Accessibility · Human–computer interaction', zh: '无障碍 · 人机交互' },
    supervisors: ['Yue Li'],
    period: '02.2026 — 03.2026',
    ongoing: false,
    role: {
      en: 'UI design lead and front-end developer, with contributions to user studies and hold-colour recognition',
      zh: '主导 UI 设计，开发前端，参与用户实验与岩点颜色识别',
    },
    description: {
      en: 'Making climbing routes easier to understand for blind and low-vision climbers.',
      zh: '让盲人和低视力攀岩者更容易理解攀岩路线。',
    },
    overview: {
      en: 'Twelve blind and low-vision climbers tested a mobile system that previews a route by audio before the climb and gives short directions to the next hold on the wall.',
      zh: '12 位盲人和低视力攀岩者测试了这套手机引导系统。他们在上墙前分层收听路线预览，攀爬时根据简短的语音提示寻找下一处岩点。',
    },
    contributions: [
      {
        en: 'Led UI design and developed the React/TypeScript front end for scanning, preview, and guidance.',
        zh: '主导 UI 设计，使用 React / TypeScript 开发扫描、路线预览与引导的前端界面。',
      },
      {
        en: 'Contributed to hold-color classification using segmented color features, HSV rules, and a lightweight classifier.',
        zh: '参与岩点颜色分类，结合分割区域的颜色特征、HSV 规则与轻量分类器。',
      },
      {
        en: 'Contributed to user testing and a survey of 11 blind and low-vision climbers. Produced the course portfolio and poster.',
        zh: '参与用户测试及面向 11 位盲人和低视力攀岩者的问卷调查，制作课程作品集与海报。',
      },
    ],
    tools: ['React', 'MediaPipe Pose', 'OpenCV'],
    note: {
      en: 'Supervised by Yue Li, XJTLU. Published at ASSETS ’26.',
      zh: '指导老师：西交利物浦大学 Yue Li。相关论文发表于 ASSETS ’26。',
    },
  },
  {
    id: 'perspective-freeze',
    number: '05',
    title: 'Perspective Freeze',
    category: 'research',
    keywords: [
      { en: 'forced perspective', zh: '强制透视' },
      { en: 'mesh deformation', zh: '网格形变' },
      { en: 'tabletop puzzles', zh: '桌面解谜' },
    ],
    discipline: { en: 'VR · Interaction research', zh: '虚拟现实 · 交互研究' },
    period: '09.2026 — Present',
    supervisors: ['Nan Xiang'],
    ongoing: true,
    role: { en: 'Interaction and game design · Unity development', zh: '交互设计、游戏设计与 Unity 开发' },
    description: {
      en: 'A shift in viewpoint reveals a shape the user can freeze in place.',
      zh: '用户改变观察位置，就能发现新的形状，再把它固定下来。',
    },
    overview: {
      en: 'In Perspective Freeze, players reshape an object by changing their viewpoint. I’m exploring this interaction in Old House, a Quest 3 puzzle prototype. A planned study will compare it with direct 3D manipulation and test how well players can predict the frozen shape.',
      zh: '在 Perspective Freeze 中，玩家换一个角度观察，就能改变物体的形状。《旧屋》是我用来探索这一交互的 Quest 3 解谜原型。后续实验将比较视角冻结与直接三维操控，并研究玩家能否预判冻结后的形状。',
    },
    contributions: [
      {
        en: 'Designed and prototyped the interaction in Unity/C#, including persistent geometry and collision support.',
        zh: '在 Unity / C# 中设计并开发交互原型，实现几何体持久化与碰撞支持。',
      },
      {
        en: 'Planned a comparison with direct 3D manipulation around efficiency, accuracy, shape predictability, and physical effort.',
        zh: '计划与直接三维操控进行对比，关注任务效率、精度、形状可预测性，以及改变视角所需的身体负担。',
      },
      {
        en: 'Prototyping tabletop VR puzzles in Old House using frozen objects and the shadows they cast.',
        zh: '在《旧屋》原型中设计桌面 VR 谜题，探索冻结后的物体与投影如何配合。',
      },
    ],
    tools: ['Unity', 'C#', 'Quest 3'],
    note: {
      en: 'Supervised by Nan Xiang, Xi’an Jiaotong-Liverpool University.',
      zh: '指导老师 · Nan Xiang，西交利物浦大学',
    },
  },
  {
    id: 'x-ray',
    number: '06',
    title: 'Volumetric X-ray',
    category: 'tools',
    keywords: [
      { en: 'volume rendering', zh: '体渲染' },
      { en: 'ray marching', zh: '光线步进' },
      { en: 'attenuation', zh: '射线衰减' },
    ],
    discipline: { en: 'Graphics · Compute shaders', zh: '图形 · 计算着色器' },
    period: '08.2026 — 10.2026',
    ongoing: false,
    role: { en: 'Graphics development', zh: '图形开发' },
    description: {
      en: 'Turning CT volumes into simulated X-ray projections, on the GPU.',
      zh: '用 GPU 将 CT 体数据转化为模拟 X 射线投影。',
    },
    overview: {
      en: 'A Unity/HLSL compute-shader renderer that generates simulated X-ray projections from CT volumes using cone-beam ray marching and Beer–Lambert attenuation.',
      zh: '基于 Unity / HLSL 计算着色器的渲染器，使用锥束光线步进与 Beer–Lambert 衰减，从 CT 体数据生成模拟 X 射线投影。',
    },
    contributions: [
      {
        en: 'Implemented GPU projection rendering and DICOM import.',
        zh: '实现 GPU 投影渲染与 DICOM 数据导入。',
      },
      {
        en: 'Added projection controls and image/data export.',
        zh: '加入投影参数控制，以及图像和数据导出。',
      },
      {
        en: 'Validated GPU projections against CPU calculations and synthetic volumes with known analytical solutions.',
        zh: '通过 CPU 计算以及具有已知解析解的合成体数据验证 GPU 投影。',
      },
    ],
    tools: ['Unity', 'HLSL', 'Compute shaders', 'DICOM'],
    note: { en: 'Supervised by Nan Xiang, XJTLU.', zh: '指导老师：西交利物浦大学 Nan Xiang。' },
  },
]

export const projectIndex: ProjectEntry[] = [
  ...projects,
  {
    id: 'reality-link-cyber-travel',
    title: 'Reality Link: Cyber Travel',
    category: 'tools',
    keywords: [
      { en: 'neon city', zh: '霓虹城市' },
      { en: 'looping streets', zh: '循环街区' },
      { en: 'cloud rides', zh: '乘云漫游' },
    ],
  },
  {
    id: 'opengl-2d-greeting-card',
    title: 'Pixel Light Greeting Card',
    category: 'tools',
    keywords: [
      { en: 'pixel art', zh: '像素画' },
      { en: 'flashlight search', zh: '手电寻猫' },
      { en: 'fireworks', zh: '烟花' },
    ],
  },
]

export type Publication = {
  title: string
  authors: string
  venue: string
  url: string
}

export const holdLightPaper: Publication = {
  title:
    'HoldLight: Making Indoor Climbing More Accessible for Blind and Low-Vision Climbers through Layered Route Preview and Real-Time Next-Hold Guidance',
  authors: 'Chenyu Du, Junyan He, Jiafei Sun, Yue Li',
  venue: 'ACM ASSETS ’26',
  url: 'https://doi.org/10.1145/3797867.3829070',
}

export const publications: Publication[] = [
  holdLightPaper,
  {
    title: 'Real-Time 3-DoF Robotic Grasp Detection via Keypoint Regression',
    authors:
      'Xiaoyu Xia, Chengcheng Hu, Leyi Liu, Junyan He, Kaiyue Chen, Yuhao Jin, Yong Yue, Xiaohui Zhu',
    venue: 'ICAC 2026',
    url: 'https://doi.org/10.1109/ICAC70325.2026.11712412',
  },
  {
    title: 'Semantic-aware Lightweight Temporal Enhancement for Skeleton-based Action Recognition',
    authors: 'Jiayi Chu, Yuxiao Tang, Qizhong Gao, Junyan He, Xiaohui Zhu, Yong Yue',
    venue: 'ICAC 2026',
    url: 'https://doi.org/10.1109/ICAC70325.2026.11712510',
  },
]

export type ResearchStudy = Pick<Project, 'period' | 'ongoing' | 'supervisors'> & {
  title: Localized
  summary: Localized
  projectId?: ProjectId
  approximatePeriod?: boolean
}

export const researchStudies: ResearchStudy[] = [
  ...projects.filter(project => project.category === 'research').map(project => ({
    projectId: project.id,
    title: { en: project.title, zh: project.title },
    summary: project.overview,
    period: project.period,
    ongoing: project.ongoing,
    supervisors: project.supervisors,
  })),
  {
    title: { en: 'Robotic Grasp Detection', zh: '机器人抓取检测' },
    supervisors: ['Yong Yue'],
    period: '08.2025 — 04.2026',
    ongoing: false,
    summary: {
      en: 'The system predicts two contact points in an RGB image to set the gripper’s position, angle and opening. I helped collect images, calibrate the setup, tune parameters and debug the detector.',
      zh: '系统从 RGB 图像中预测两个接触点，据此确定夹爪的位置、角度和开口宽度。我参与了图像采集、实验标定、参数调整和检测器调试。',
    },
  },
  {
    title: { en: 'Skeleton-based Action Recognition', zh: '基于骨架的动作识别' },
    supervisors: ['Yong Yue', 'Xiaohui Zhu'],
    period: '08.2025 — 04.2026',
    ongoing: false,
    approximatePeriod: true,
    summary: {
      en: 'During training, descriptions of actions and body parts help the model learn which joints matter for each movement. It then recognises an action from the joint trajectories alone.',
      zh: '训练时，模型借助对动作和身体部位的文字描述，学习每种动作应关注哪些关节。识别时，只需输入关节的运动轨迹。',
    },
  },
]

export type GalleryItem = {
  id: string
  src: string
  width: number
  height: number
  title: Localized
  alt: Localized
  category: GalleryCategory
  layout: 'compact' | 'regular' | 'large' | 'featured'
}
export { galleryItems }
export const email = 'Junyan.He23@student.xjtlu.edu.cn'
export const github = 'https://github.com/June412'
export const cvUrl = `${import.meta.env.BASE_URL}Junyan_He_CV.pdf?v=eb4df08524`
