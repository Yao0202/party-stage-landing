export type SimulatorTabId = 'muyu' | 'money' | 'lottery';

export type GameCategory = 'all' | 'speed' | 'team' | 'lottery';

export interface HighlightItem {
  number: string;
  title: string;
  painPoint: string;
  solution: string;
  metric: string;
}

export interface GameModule {
  id: string;
  code: string;
  title: string;
  category: Exclude<GameCategory, 'all'>;
  categoryLabel: string;
  playerMode: string;
  interaction: string;
  stageVisual: string;
  simulatorTab?: SimulatorTabId;
  featured?: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  unit: string;
  capacity: string;
  subtitle: string;
  recommended?: boolean;
  recommendedLabel?: string;
  features: string[];
  ctaLabel: string;
  actionType: 'sandbox' | 'booking';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface MockEmployee {
  id: string;
  name: string;
  dept: string;
  initials: string;
  accent: string;
  tenure: string;
}

export const NAV_LINKS = [
  { label: '核心優勢', href: '#highlights' },
  { label: '遊戲與3D抽獎展示', href: '#showcase' },
  { label: '方案價格', href: '#pricing' },
  { label: '常見問題', href: '#faq' },
];

export const STAGE_IMAGES = {
  galaBackdrop: '/src/assets/images/gala_stage_backdrop_1795680660953.jpg',
  cosmosBackdrop: '/src/assets/images/lottery_cosmos_bg_1795680661946.jpg',
};

export const HIGHLIGHTS: HighlightItem[] = [
  {
    number: '01',
    title: '一鍵報到連動 3D 抽獎',
    painPoint: '傳統紙本摸彩箱耗時核對、名單漏登，抽到離職或未到場員工全場冷場。',
    solution:
      '支援 LINE 頭貼自動帶入，名單匯入即刻生成 3D 旋轉球體，支援年資過濾與「未到場一鍵作廢補抽」，財務核銷報表即刻匯出。',
    metric: '5 分鐘完成名單建置',
  },
  {
    number: '02',
    title: 'iOS 搖一搖自動授權與防呆',
    painPoint: 'iPhone Safari 預設封鎖陀螺儀權限，導致半數同仁在賽馬開跑後完全沒反應。',
    solution:
      '內建 iPhone 感應器權限引導與「左/右腳交替點擊」備援模式，一鍵完成授權檢測，確保全場 iOS 與 Android 手機 100% 順暢計分。',
    metric: '100% 跨機型相容',
  },
  {
    number: '03',
    title: '65ms 智慧防作弊鎖定',
    painPoint: '物理連點器與斷線重整導致排行榜分數歸零或爭議不斷，主持人現場難以收尾。',
    solution:
      '後端自動過濾物理連點器異常封包，斷線重連自動恢復分數與電子賓果卡片，全程公平透明，杜絕獎金賽爭議。',
    metric: '65ms 異常封包過濾',
  },
  {
    number: '04',
    title: '單一連結全場自動分隊',
    painPoint: '百人晚宴逐桌手動分配隊伍與換房號，耗掉寶貴節目時間、現場混亂失控。',
    solution:
      '全場掃描同一個 QR Code 進場，系統自動依桌次或奇偶均勻分配紅藍兩隊，免手動開房配對，主持人一鍵切換全場遊戲畫面。',
    metric: '150ms 全場即時同步',
  },
];

export const GAME_CATEGORIES: { id: GameCategory; label: string; count: number }[] = [
  { id: 'all', label: '全部模組', count: 7 },
  { id: 'speed', label: '個人手速競速', count: 3 },
  { id: 'team', label: '紅藍團隊對抗', count: 2 },
  { id: 'lottery', label: '運氣與3D抽獎', count: 2 },
];

export const GAME_MODULES: GameModule[] = [
  {
    id: 'horse',
    code: 'HORSE',
    title: '賽馬 / 賽龍舟競速',
    category: 'speed',
    categoryLabel: '個人手速競速',
    playerMode: '100–500 人個人衝刺',
    interaction: '搖晃手機或左/右腳交替點擊，系統即時換算步頻加速度。',
    stageVisual: '大螢幕即時顯示前 10 名頭貼衝刺排名，最後 5 秒觸發氮氣噴火特效與衝線慢動作。',
    simulatorTab: 'money',
  },
  {
    id: 'money',
    code: 'MONEY',
    title: '瘋狂數鈔票',
    category: 'speed',
    categoryLabel: '個人手速競速',
    playerMode: '30 秒極限手速賽',
    interaction: '手指向上滑動千元大鈔，滑得越快鈔票飛出越密集，手感爽度破表。',
    stageVisual: '大螢幕即時堆疊黃金鈔票柱狀圖與現金總額跳動，最後倒數全場沸騰。',
    simulatorTab: 'money',
  },
  {
    id: 'muyu',
    code: 'MUYU',
    title: '敲木魚積功德',
    category: 'speed',
    categoryLabel: '個人手速競速',
    playerMode: '高互動暖場必備',
    interaction: '可自訂老闆 Q 版頭像或公司吉祥物，全場狂敲累積個人與全體功德值。',
    stageVisual: '大螢幕滿版飄出「準時下班」「年終加倍」「Bug 退散」金光彈幕，氣氛零冷場。',
    simulatorTab: 'muyu',
  },
  {
    id: 'tug',
    code: 'TUG',
    title: '瘋狂團隊拔河',
    category: 'team',
    categoryLabel: '紅藍團隊對抗',
    playerMode: '掃碼自動分紅藍隊',
    interaction: '掃碼即刻自動分隊，全場同隊瘋狂連點拉動中央巨型拔河繩。',
    stageVisual: '大螢幕即時顯示雙方拉力數值、火焰火花與紅藍陣營勝負瞬間，凝聚跨部門士氣。',
  },
  {
    id: 'balloon',
    code: 'BALLOON',
    title: '瘋狂吹氣球',
    category: 'team',
    categoryLabel: '紅藍團隊對抗',
    playerMode: '雙隊團體爆發戰',
    interaction: '紅藍兩隊比拼充氣點擊速度，壓力表隨全隊輸出即時飆升。',
    stageVisual: '大螢幕兩顆巨型氣球同步膨脹震動，率先撐爆氣球觸發全場震撼爆破與彩帶特效。',
  },
  {
    id: 'bingo',
    code: 'BINGO',
    title: '全場電子賓果連線賽',
    category: 'lottery',
    categoryLabel: '運氣與3D抽獎',
    playerMode: '無紙化百人連線',
    interaction: '系統自動發放每人專屬 5x5 賓果卡，免發紙卡免找筆，斷線重連不遺失。',
    stageVisual: '大螢幕開號後手機自動標記、即時偵測聽牌人數與首位連線中獎者，省去繁複對獎。',
  },
  {
    id: 'lottery3d',
    code: '3D LOTTERY',
    title: 'Three.js 3D 星空球體抽獎',
    category: 'lottery',
    categoryLabel: '運氣與3D抽獎',
    playerMode: '尾牙最高潮視覺壓軸',
    interaction: '支援主持人平板遙控開獎、依年資篩選名單、以及未到場一鍵作廢補抽。',
    stageVisual: '斐波那契球面均勻分布員工 LINE 頭貼卡片，支援單抽電影級特寫、10 人連抽網格排版與財務核銷報表匯出。',
    simulatorTab: 'lottery',
    featured: true,
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: '免費體驗版',
    price: 'NT$ 0',
    unit: '免費試用',
    capacity: '同時在線上限 15 人',
    subtitle: '適合企劃團隊內部彩排與硬體連線實測',
    features: [
      '同時在線上限 15 人體驗場',
      '開放 2 款基礎舞台互動遊戲',
      '完整雙螢幕投影與手機端操作實測',
      '體驗房資料保留 24 小時',
    ],
    ctaLabel: '立即免費試玩',
    actionType: 'sandbox',
  },
  {
    id: 'standard',
    name: '標準派對版',
    price: 'NT$ 3,990',
    unit: '/ 場',
    capacity: '同時在線上限 100 人',
    subtitle: '中小型企業尾牙、春酒、婚禮互動首選方案',
    recommended: true,
    recommendedLabel: '最受歡迎 / 推薦',
    features: [
      '同時在線上限 100 人流暢同場',
      '全 6 款互動遊戲 ＋ 3D 星空球體抽獎',
      'Excel 員工名單匯入與中獎報表匯出',
      '活動前後 7 天開通使用與完整彩排',
      '65ms 防作弊鎖定與斷線自動復原',
    ],
    ctaLabel: '預約開通此方案',
    actionType: 'booking',
  },
  {
    id: 'enterprise',
    name: '企業旗艦版',
    price: 'NT$ 9,900',
    unit: '/ 場',
    capacity: '同時在線上限 300 人',
    subtitle: '大型企業年會與高規格品牌晚宴專屬配置',
    features: [
      '同時在線上限 300 人（可擴充至 500 人）',
      '全功能開放 ＋ 自訂企業 Logo 與舞台主視覺',
      'LINE 頭貼自動抓取與報到牆串接',
      '專屬技術顧問活動當日線上即時待命',
      '獨立高併發伺服器節點保障 150ms 同步',
    ],
    ctaLabel: '預約開通此方案',
    actionType: 'booking',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '飯店 Wi-Fi 很慢，百人同時遊玩會不會卡頓或斷線？',
    answer:
      '本系統採用極輕量 WebSocket 封包架構，單次點擊傳輸量不到 120 Bytes，員工使用自己手機的 4G / 5G 行動網路即可順暢遊玩，完全不依賴擁擠的飯店公共 Wi-Fi；大螢幕主控端僅需接上飯店有線網路或穩定熱點，即可維持 150ms 超低延遲同步。即使現場個別手機短暫訊號中斷，系統也會在重連後自動恢復分數與賓果卡片。',
  },
  {
    question: '參加尾牙或婚禮的員工與賓客需要下載 App 或註冊帳號嗎？',
    answer:
      '完全不需要！免下載任何 App、免繁瑣註冊流程。賓客只要打開手機內建相機或 LINE 掃描大螢幕上的 QR Code，3 秒內即可透過瀏覽器直接進場。系統也支援直接帶入 LINE 顯示名稱與頭貼，讓大螢幕排行榜與 3D 抽獎畫面更有親切感。',
  },
  {
    question: '3D 抽獎如果抽到剛好去洗手間或未到場的員工怎麼辦？',
    answer:
      '主持人控台內建「未到場一鍵作廢補抽」機制。若唱名三次未上台，主持人點一下作廢按鈕，系統會立即記錄該筆為作廢狀態、自動排除該員於重複中獎清單外，並立刻重新啟動 3D 球體補抽下一位幸運得主，全程節奏流暢不冷場，會後匯出的財務核銷報表也會清楚標記正式得主與作廢紀錄。',
  },
  {
    question: '企業報帳需要三聯式發票或正式報價單，請問如何開立？',
    answer:
      '我們全面支援開立台灣合法「三聯式電子發票」（含統編與公司抬頭）及用印正式報價單，方便福委會、HR 或採購部門進行內部請款與核銷。預約開通時告知公司統編與抬頭，我們會在 1 個工作天內寄出正式報價單，並於款項確認後開立電子發票。',
  },
  {
    question: '活動前我們需要多久時間準備？可以提前到飯店彩排測試嗎？',
    answer:
      '標準開局設定僅需 5 分鐘：匯入 Excel 名單、設定獎項名稱與開啟想玩的遊戲即可上線。凡預訂「標準派對版」以上方案，均包含活動前後共 7 天的系統開通權限，您可隨時在辦公室或提前一天至飯店宴會廳連接投影機進行完整彩排，並支援一鍵清除測試資料，正式開演零失誤。',
  },
];

export const MOCK_EMPLOYEES: MockEmployee[] = [
  { id: 'E01', name: '林思妤', dept: '產品設計部', initials: '思妤', accent: '#F5B041', tenure: '3年' },
  { id: 'E02', name: '陳宇翔', dept: '後端工程部', initials: '宇翔', accent: '#D92638', tenure: '4年' },
  { id: 'E03', name: '黃筱涵', dept: '品牌行銷部', initials: '筱涵', accent: '#F59E0B', tenure: '2年' },
  { id: 'E04', name: '張家豪', dept: '企業業務部', initials: '家豪', accent: '#E11D48', tenure: '5年' },
  { id: 'E05', name: '許書瑋', dept: '前端研發部', initials: '書瑋', accent: '#F5B041', tenure: '1年' },
  { id: 'E06', name: '蔡宜庭', dept: '人資營運部', initials: '宜庭', accent: '#FB923C', tenure: '3年' },
  { id: 'E07', name: '吳冠廷', dept: '數據科學部', initials: '冠廷', accent: '#D92638', tenure: '4年' },
  { id: 'E08', name: '鄭雅雯', dept: '財務會計部', initials: '雅雯', accent: '#FBBF24', tenure: '6年' },
  { id: 'E09', name: '王柏翰', dept: '資安維運部', initials: '柏翰', accent: '#EF4444', tenure: '2年' },
  { id: 'E10', name: '李佩珊', dept: '客戶成功部', initials: '佩珊', accent: '#F5B041', tenure: '3年' },
  { id: 'E11', name: '劉俊宏', dept: '雲端架構部', initials: '俊宏', accent: '#E11D48', tenure: '5年' },
  { id: 'E12', name: '楊佳穎', dept: '視覺設計部', initials: '佳穎', accent: '#F59E0B', tenure: '2年' },
  { id: 'E13', name: '周建宏', dept: '專案管理部', initials: '建宏', accent: '#D92638', tenure: '4年' },
  { id: 'E14', name: '謝欣怡', dept: '公關活動部', initials: '欣怡', accent: '#FBBF24', tenure: '1年' },
  { id: 'E15', name: '郭承翰', dept: '行動開發部', initials: '承翰', accent: '#FB923C', tenure: '3年' },
  { id: 'E16', name: '洪詩涵', dept: '法務稽核部', initials: '詩涵', accent: '#F5B041', tenure: '5年' },
  { id: 'E17', name: '蘇明哲', dept: '策略發展部', initials: '明哲', accent: '#D92638', tenure: '6年' },
  { id: 'E18', name: '賴郁婷', dept: '行銷企劃部', initials: '郁婷', accent: '#F59E0B', tenure: '2年' },
];

export const MERIT_DANMAKU = [
  '功德 +1',
  '年終加倍',
  '準時下班',
  '加薪 20%',
  '抽中頭獎',
  'Bug 全退散',
  '案子一次過',
];
