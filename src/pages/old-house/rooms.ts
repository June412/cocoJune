type Copy = [en: string, zh: string]
type Room = {
  name: Copy; theme: Copy; difficulty: number; focus: Copy; keepsake: Copy
  alt: Copy; palette: [hex: string, en: string, zh: string][]; steps: Copy[]
}

export const rooms: Room[] = [
  {
    name: ['Entryway', '玄关'], theme: ['Cracks Can Be Mended', '裂痕可以接上'], difficulty: 1,
    keepsake: ['Brass Key', '黄铜钥匙'], focus: ['Perspective freeze and a freely moving lamp.', '视角冻结与自由移灯。'],
    alt: ['The puppet stands on the entry cabinet. A broken plank faces the shoe box across the gap.', '木偶站在玄关柜上，断板与对面的鞋盒之间隔着一道缺口。'],
    palette: [['#EAE0C8','Linen','亚麻'],['#7C8A3E','Olive','橄榄绿'],['#8B5438','Oak','橡木'],['#453F63','Shadow','影紫']],
    steps: [
      ['Align the plank and freeze a level bridge.', '对齐断板，拍成一座平桥。'],
      ['Push the shoe box to the wall and lower the lamp.', '将鞋盒推近墙面，压低台灯。'],
      ['Guide the shadow up the low step to meet the puppet.', '让墙影踏上矮影阶，与木偶会合。'],
    ],
  },
  {
    name: ['Study','书房'], theme: ['Stretch the Light to Look Back','拉长光线回望'], difficulty: 2,
    keepsake: ['Tassel Bookmark','流苏书签'], focus: ['An inverse shadow lift, a hold switch and a diagonal shadow crane.', '反向影梯、持续压板与斜向影吊臂。'],
    alt: ['A little chair faces the study desk and bookcase. A liftable screen divides the two sides.', '小椅子朝向书桌和书架，一道能升降的屏风隔开书房两侧。'],
    palette: [['#B8CEC6','Sage','鼠尾草绿'],['#5D3B2C','Walnut','胡桃木'],['#D8A852','Brass','黄铜'],['#3C3B5E','Shadow','影紫']],
    steps: [
      ['Lower the lamp. The rising shadow lifts the figure onto the switch and opens the screen.', '压低台灯，让升高的箱影托起墙影。踩住压板，屏风开启。'],
      ['Push the book crate through. The shadow stays on the sill.', '把书箱推过屏风，墙影留在窗台。'],
      ['Pull the lamp low and far right to catch her with a diagonal shadow.', '把灯拉到右下方，用斜影接住窗台上的同伴。'],
      ['Sweep the lamp left to ferry her to the bookshelf exit.', '向左扫灯，将墙影送到书架出口。'],
    ],
  },
  {
    name: ['Parlor','客厅'], theme: ['The Path Behind Becomes a Screen','走过的路成为屏风'], difficulty: 3,
    keepsake: ['Lace Coaster','蕾丝杯垫'], focus: ['A curved lamp arm, a steep amber screen and two shadows that can meet.', '弧形灯臂、琥珀色陡板，以及可拼接的两道投影。'],
    alt: ['A low cabinet, tea crate and high shelf inside the parlor form two paths at different heights.', '客厅的矮柜、茶箱和高层隔板错落排开，形成两层路径。'],
    palette: [['#EDD5C0','Peach','浅桃'],['#638EA1','Porcelain','瓷蓝'],['#A66872','Rose','玫瑰'],['#4E3E5C','Shadow','影紫']],
    steps: [
      ['Freeze a teal bridge and push the crate to the far ledge.', '拍出青绿平桥，把茶箱推到对岸边缘。'],
      ['Undo the bridge. Crouch and aim up at the same plank.', '撤回桥，蹲低后仰拍同一块木板。'],
      ['Freeze a steep amber screen above 35°.', '把超过 35° 的陡板拍成琥珀色屏风。'],
      ['Swing the lamp until the two shadows meet high on the wall.', '转动灯臂，让两段影子在高处接成一条路。'],
    ],
  },
  {
    name: ['Attic','阁楼'], theme: ['Learning to Let Go','学会取舍'], difficulty: 4,
    keepsake: ['Brass Button','黄铜纽扣'], focus: ['A fixed-height rail, one freeze slot, a skylight and a trapdoor.', '定高直轨、唯一的冻结位置、天窗光带和活板门。'],
    alt: ['The suitcase sits between furniture platforms under the attic beams. Skylight cuts across the back wall.', '阁楼的皮箱夹在几座家具平台之间，天窗的光带横过后墙。'],
    palette: [['#E8D6AC','Straw','稻草'],['#8F4834','Brick','砖红'],['#CBE4F5','Skylight','天光'],['#3E4864','Shadow','影紫']],
    steps: [
      ['Push the suitcase up onto platform B to enlarge its shadow.', '把皮箱推上 B 台，放大箱影。'],
      ['Ride the shadow across the skylight to the alcove. Unlock C.', '乘影越过天窗光带，停入影龛并解锁 C 台。'],
      ['Recall the first bridge and expose a new span from B to C.', '撤回第一座桥，重拍从 B 到 C 的桥。'],
      ['Press the C switch, bring the shadow across, then turn the box to drop the case through the hatch.', '压住 C 台开关，接回墙影，再翻盒让皮箱落下活板门。'],
    ],
  },
  {
    name: ['Storage Room','储藏室'], theme: ['Supported First, Then Seen from Above','先承托，再站高看'], difficulty: 4,
    keepsake: ['Yarn Ball','毛线团'], focus: ['A top-down exposure turns the same wardrobe from a shadow ladder into a low ramp.', '俯拍压缩，把同一个衣柜从影梯变成矮坡。'],
    alt: ['A tall wardrobe rises between stacks of luggage and cartons in the storage room.', '储藏室中的高衣柜立在行李与纸箱之间。'],
    palette: [['#BCCAD8','Dust blue','雾蓝'],['#8A4E3F','Cedar','红杉'],['#E4DDD2','Chalk','粉白'],['#35385A','Shadow','影紫']],
    steps: [
      ['Keep the wardrobe tall. Climb its shadow to the exit switch.', '保留高衣柜，让墙影沿柜影攀上开门开关。'],
      ['Leave the shadow on the middle wall ledge.', '将墙影安置在半高的安全影台。'],
      ['Stand tall and photograph the wardrobe from above to flatten it.', '站高俯拍，把衣柜压成矮台。'],
      ['Cross the low shadow step and walk the puppet up the flattened wardrobe.', '墙影跨过矮影阶，木偶沿柜顶登上出口。'],
    ],
  },
  {
    name: ['Corner Hallway','转角走廊'], theme: ['Seeing Past the Illusion','绕过错觉看见全貌'], difficulty: 5,
    keepsake: ['House Doorplate','旧屋门牌'], focus: ['An L-shaped rail, a false alignment and a lattice opening connect shadows across two walls.', 'L 形灯轨、深度错觉与漏光的窗格，让影路横跨两面墙。'],
    alt: ['The last hallway bends around a pillar. A projecting staircase faces the old door and the lattice.', '最后一段走廊绕过立柱，伸出的阶梯朝向木格与家门。'],
    palette: [['#E9C8B6','Plaster','灰泥'],['#4D3127','Dark oak','深橡木'],['#FFF2C2','Dawn','晨光'],['#463858','Shadow','影紫']],
    steps: [
      ['Look past the false straight line. Freeze the first bridge to the corner pillar.', '绕开正面的共线错觉，先把第一座桥搭到转角立柱。'],
      ['Push the case onto the pillar and rotate the box 90°.', '把皮箱推上立柱，再将木盒转过 90°。'],
      ['Slide the lamp around the L-rail to carry the shadow onto the side wall.', '沿 L 形轨道过弯，让箱影载着墙影转上侧墙。'],
      ['Use the second bridge to block the lattice light. Reunite at the doorway.', '以第二座桥遮住格窗的漏光，在门槛前会合。'],
    ],
  },
]
