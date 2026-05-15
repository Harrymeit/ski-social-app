import { images } from '@/components/mvp-ui';

export const feedPosts = [
  {
    id: 'post-1',
    title: 'Mammoth 清晨第一趟缆车，雪面像刚铺好的奶油',
    author: 'Lina',
    image: images.powder,
    type: '短视频',
    meta: '12.8k likes · 高级道',
    height: 230,
    description:
      '早上 7:30 坐上第一趟 Panorama Gondola，山顶温度 -6°C，雪质干燥轻盈。从 Cornice Bowl 一路滑到 Main Lodge，中途在 McCoy Station 停下来喝了杯热巧克力。整个上午都在 Stump Alley 和 Face Lift 之间来回，雪面始终保持着刚压好的丝绒质感。下午风稍微大了一点，但能见度依然很好。建议带低光镜片，山顶云层变化快。',
    topics: ['#Mammoth', '#粉雪地图'],
  },
  {
    id: 'post-2',
    title: 'Tahoe 周末 48 小时雪山行程',
    author: 'Jay',
    image: images.lodge,
    type: '图文',
    meta: '收藏 3.2k · 行程',
    height: 180,
    description:
      '周五晚上从湾区出发，3.5 小时车程到达 Tahoe City 的 cabin。周六全天在 Palisades，上午走 KT-22 和 Headwall，下午转 Siberia Bowl。周日上午轻松滑 Alpine Meadows，下午泡温泉后返回。全程花费约 $380/人（含住宿、油费、lift ticket），适合中高级滑雪者。关键贴士：提前一周看天气预报，周日的雪质通常比周六好。',
    topics: ['#春季滑雪', '#Tahoe'],
  },
  {
    id: 'post-3',
    title: '新手第一次 Carving：我希望早点知道的 5 件事',
    author: 'Mika',
    image: images.trail,
    type: '攻略',
    meta: '评论 428 · 教学',
    height: 210,
    description:
      '1. 不要急着上陡坡——先在绿道上把刃的感觉练熟。2. 重心放在前脚，不是后脚。后脚用力只会让你打滑。3. 视线看你要去的地方，不是看你脚下的板。4. 手臂放松，自然下垂，不要挥舞。5. 找一个有经验的教练或朋友跟拍视频，回看自己的姿态比任何教程都直观。这五条是我从零到能稳定走刃的六个月里最大的教训。',
    topics: ['#Carving训练', '#新手'],
  },
  {
    id: 'post-4',
    title: 'Palisades 蓝鸟日，装备搭配实拍',
    author: 'Tai',
    image: images.gear,
    type: '穿搭',
    meta: '9.1k likes · 装备',
    height: 170,
    description:
      '蓝鸟天的光线条件最适合拍装备。上身 Arc\'teryx Sabre AR 外壳 + Atom LT 中层，下身 Burton AK Cyclic 雪裤。雪镜 Oakley Flight Deck Prizm Torch，头盔 POC Obex Spin。整套搭配偏 techwear 风格，深蓝 + 炭灰 + 橙色镜片点缀。温度 -4°C 到 2°C 区间非常舒适，透气性在下午升温时也够用。',
    topics: ['#雪山穿搭', '#Palisades'],
  },
];

export const resorts = [
  { id: 'mammoth', name: 'Mammoth Mountain', region: 'California', temp: '-6°C', snow: 'Powder 18cm', lifts: '21/25', image: images.resort },
  { id: 'tahoe', name: 'Palisades Tahoe', region: 'Lake Tahoe', temp: '-4°C', snow: 'Packed powder', lifts: '29/34', image: images.hero },
  { id: 'parkcity', name: 'Park City', region: 'Utah', temp: '-8°C', snow: 'Fresh 11cm', lifts: '37/41', image: images.map },
];

export const topics = ['#春季滑雪', '#Mammoth', '#雪山穿搭', '#Carving训练', '#女生滑雪局', '#粉雪地图'];

export const gear = [
  { id: 'gear-1', name: 'All-mountain 滑雪板', brand: 'Nidecker / Burton', price: '$629 起', image: images.gear, description: '全山板是绝大多数滑雪者最实用的选择。Nidecker Score 和 Burton Custom 都提供了出色的边缘抓地力和粉雪浮力，适合从机压雪道到浅粉的各种地形。推荐搭配中等硬度的 binding。', topics: ['滑雪板', 'All-mountain'] },
  { id: 'gear-2', name: '低光雪镜', brand: 'Oakley / Smith', price: '$188 起', image: images.powder, description: '低光条件下的视觉效果直接影响滑雪安全和体验。Oakley Flight Deck Prizm Hi-Pink 和 Smith 4D Mag ChromaPop Storm Rose Flash 都能在 flat light 下显著提升对比度，帮你识别雪面起伏。', topics: ['雪镜', '配件'] },
  { id: 'gear-3', name: 'MIPS 头盔', brand: 'POC / Giro', price: '$160 起', image: images.trail, description: 'MIPS（多向冲击保护系统）在斜向撞击时减少旋转力对大脑的影响。POC Obex Spin 和 Giro Ledge MIPS 都兼顾了轻量化和通风性，长时间佩戴也不会闷热。', topics: ['头盔', '护具'] },
  { id: 'gear-4', name: '高端雪服 Layering', brand: 'Arc\'teryx / Goldwin', price: '$420 起', image: images.lodge, description: '三层穿搭法是雪山舒适的关键：外层 Gore-Tex 防风防水，中层合成棉或羽绒保暖，内层 merino 羊毛排汗。Arc\'teryx Sabre AR 和 Goldwin Stealth Jacket 是当前口碑最好的外壳选择。', topics: ['穿搭', '雪服'] },
];

export const notifications = [
  { id: 'notif-1', icon: 'C', title: '评论通知', body: 'Mika 回复了你的 Mammoth 行程：周六几点集合？', time: '2m' },
  { id: 'notif-2', icon: 'L', title: '点赞通知', body: '你的雪山穿搭获得 128 个赞', time: '18m' },
  { id: 'notif-3', icon: 'F', title: '新粉丝', body: 'Lina 开始关注你', time: '1h' },
  { id: 'notif-4', icon: 'S', title: '系统通知', body: 'Palisades Tahoe 今日新增 8cm 新雪', time: '3h' },
];

export const conversations = [
  { id: 'conv-1', name: 'Lina', body: '明天雪况很好，我们可以走 Alpine Bowl。', time: '09:42', unread: '2' },
  { id: 'conv-2', name: 'Jay', body: '我带 GoPro，想拍一个短视频。', time: '昨天', unread: '' },
  { id: 'conv-3', name: 'Mika', body: '新手路线推荐收藏了，谢谢！', time: '周二', unread: '1' },
];
