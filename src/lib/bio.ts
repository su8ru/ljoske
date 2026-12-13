export const bio = [
  { text: '東京出身、札幌在住。' },
  { text: 'Web フロントエンド', keepTogether: true },
  { text: 'と' },
  { text: 'ヰ世界情緒がすき。', keepTogether: true },
];

export const description = bio.map(({ text }) => text).join('');
