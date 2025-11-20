import { Painting, Language } from "./types";

export const UI_LABELS = {
  en: {
    subtitle: "Public Domain Curator",
    about: "About",
    masterpieces: "Masterpieces of History",
    explore: "Explore the world's most famous paintings with AI-powered insights and audio guides.",
    footer: "Images courtesy of Wikimedia Commons (Public Domain).",
    loading: "Consulting the curator...",
    error: "Unable to load analysis. Please try again.",
    audioButton: "Audio Guide",
    generating: "Generating",
    pause: "Pause",
    historicalContext: "Historical Context",
    artisticStyle: "Artistic Style",
    symbolism: "Symbolism & Meaning",
    funFactTitle: "Did you know?",
    medium: "Medium",
    location: "Location",
  },
  ja: {
    subtitle: "パブリックドメイン・キュレーター",
    about: "概要",
    masterpieces: "歴史的名画ギャラリー",
    explore: "AIによる解説と音声ガイドで、世界の名画を深く味わうデジタル美術館体験。",
    footer: "画像提供: ウィキメディア・コモンズ (パブリックドメイン)",
    loading: "学芸員に問い合わせ中...",
    error: "解説を読み込めませんでした。もう一度お試しください。",
    audioButton: "音声ガイド",
    generating: "生成中",
    pause: "一時停止",
    historicalContext: "歴史的背景",
    artisticStyle: "芸術様式・技法",
    symbolism: "象徴・意味",
    funFactTitle: "豆知識",
    medium: "技法",
    location: "所蔵",
  }
};

export const PAINTINGS: Painting[] = [
  {
    id: "starry-night",
    title: { en: "The Starry Night", ja: "星月夜" },
    artist: { en: "Vincent van Gogh", ja: "フィンセント・ファン・ゴッホ" },
    year: "1889",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/2560px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
    thumbnailUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/600px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
    medium: { en: "Oil on canvas", ja: "キャンバスに油彩" },
    location: { en: "Museum of Modern Art, New York", ja: "ニューヨーク近代美術館" }
  },
  {
    id: "mona-lisa",
    title: { en: "Mona Lisa", ja: "モナ・リザ" },
    artist: { en: "Leonardo da Vinci", ja: "レオナルド・ダ・ヴィンチ" },
    year: "1503–1506",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/1616px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg",
    thumbnailUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/600px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg",
    medium: { en: "Oil on poplar panel", ja: "ポプラ板に油彩" },
    location: { en: "Louvre Museum, Paris", ja: "ルーヴル美術館（パリ）" }
  },
  {
    id: "girl-with-pearl-earring",
    title: { en: "Girl with a Pearl Earring", ja: "真珠の耳飾りの少女" },
    artist: { en: "Johannes Vermeer", ja: "ヨハネス・フェルメール" },
    year: "1665",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/1665_Girl_with_a_Pearl_Earring.jpg/1600px-1665_Girl_with_a_Pearl_Earring.jpg",
    thumbnailUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/1665_Girl_with_a_Pearl_Earring.jpg/600px-1665_Girl_with_a_Pearl_Earring.jpg",
    medium: { en: "Oil on canvas", ja: "キャンバスに油彩" },
    location: { en: "Mauritshuis, The Hague", ja: "マウリッツハイス美術館（ハーグ）" }
  },
  {
    id: "wanderer-above-sea-fog",
    title: { en: "Wanderer above the Sea of Fog", ja: "雲上の旅人" },
    artist: { en: "Caspar David Friedrich", ja: "カスパー・ダーヴィト・フリードリヒ" },
    year: "1818",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg",
    thumbnailUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Caspar_David_Friedrich_Wanderer_above_the_Sea_of_Fog.jpg/640px-Caspar_David_Friedrich_Wanderer_above_the_Sea_of_Fog.jpg",
    medium: { en: "Oil on canvas", ja: "キャンバスに油彩" },
    location: { en: "Kunsthalle Hamburg, Hamburg", ja: "ハンブルク美術館" }
  },
  {
    id: "great-wave",
    title: { en: "The Great Wave off Kanagawa", ja: "神奈川沖浪裏" },
    artist: { en: "Hokusai", ja: "葛飾北斎" },
    year: "1831",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Great_Wave_off_Kanagawa2.jpg/2560px-Great_Wave_off_Kanagawa2.jpg",
    thumbnailUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Great_Wave_off_Kanagawa2.jpg/600px-Great_Wave_off_Kanagawa2.jpg",
    medium: { en: "Woodblock print", ja: "木版画" },
    location: { en: "Various", ja: "多数所在" }
  },
  {
    id: "kiss",
    title: { en: "The Kiss", ja: "接吻" },
    artist: { en: "Gustav Klimt", ja: "グスタフ・クリムト" },
    year: "1907–1908",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg/1600px-The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg",
    thumbnailUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg/600px-The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg",
    medium: { en: "Oil and gold leaf on canvas", ja: "キャンバスに油彩、金箔" },
    location: { en: "Österreichische Galerie Belvedere, Vienna", ja: "ベルヴェデーレ宮殿オーストリア絵画館" }
  },
  {
    id: "arnolfini",
    title: { en: "The Arnolfini Portrait", ja: "アルノルフィーニ夫妻像" },
    artist: { en: "Jan van Eyck", ja: "ヤン・ファン・エイク" },
    year: "1434",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Van_Eyck_-_Arnolfini_Portrait.jpg/1497px-Van_Eyck_-_Arnolfini_Portrait.jpg",
    thumbnailUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Van_Eyck_-_Arnolfini_Portrait.jpg/960px-Van_Eyck_-_Arnolfini_Portrait.jpg",
    medium: { en: "Oil on oak panel", ja: "オーク板に油彩" },
    location: { en: "National Gallery, London", ja: "ロンドン・ナショナル・ギャラリー" }
  },
  {
    id: "sunday-afternoon",
    title: { en: "A Sunday Afternoon on the Island of La Grande Jatte", ja: "グランド・ジャット島の日曜日の午後" },
    artist: { en: "Georges Seurat", ja: "ジョルジュ・スーラ" },
    year: "1884–1886",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg/2560px-A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg",
    thumbnailUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg/600px-A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg",
    medium: { en: "Oil on canvas", ja: "キャンバスに油彩" },
    location: { en: "Art Institute of Chicago", ja: "シカゴ美術館" }
  }
];