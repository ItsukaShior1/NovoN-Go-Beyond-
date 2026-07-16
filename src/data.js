// Image URLs
const img = {
  me: 'https://i.pinimg.com/736x/b4/bc/a1/b4bca17c8008a60d1aa57491f740d955.jpg',
  myBanner: 'https://i.pinimg.com/736x/3d/bb/ee/3dbbee4629fa0d902b849b40266571e2.jpg',
  myPost: 'https://i.pinimg.com/736x/45/2c/fb/452cfb0f762e4508e7a6ceea1be001e6.jpg',
  u1: 'https://i.pinimg.com/736x/8d/d3/89/8dd3891fa9a7ef33a70c2d2da9cdd1b2.jpg',
  u2: 'https://i.pinimg.com/736x/80/67/d2/8067d2e0a964bf180ac9e2279a213ce9.jpg',
  u3: 'https://i.pinimg.com/1200x/60/45/bb/6045bb2c580c17569d220c2534b2732a.jpg',
  u4: 'https://i.pinimg.com/736x/24/a7/ce/24a7ce85437b57707d4ad7522c0b5346.jpg',
  u5: 'https://i.pinimg.com/736x/a0/b2/1a/a0b21ac785c15d4068f83befe3baf874.jpg',
  u6: 'https://i.pinimg.com/736x/04/b0/b7/04b0b76d771d462b0df78f213bf75a00.jpg',
  u7: 'https://i.pinimg.com/736x/94/17/cc/9417cc15645624c42facab3498dafca5.jpg',
  u8: 'https://i.pinimg.com/736x/bb/a3/31/bba33146e3f65c370db1b5e4d51429f2.jpg',
  u9: 'https://i.pinimg.com/1200x/c6/c6/1f/c6c61f89de528d31e198a9744dd1630f.jpg',
  u10: 'https://i.pinimg.com/736x/8d/55/5d/8d555de4de7d70e420f8e2f32abc6b9f.jpg',
  u11: 'https://i.pinimg.com/736x/33/31/08/33310814e14d41669c0ca8ff7cd2f341.jpg',
  u12: 'https://i.pinimg.com/736x/e3/61/7c/e3617cc04f43e7646e70e8f0b277e8f7.jpg',
  // Feed post images
  post1: 'https://i.pinimg.com/1200x/be/59/70/be597026c54c6ed52eb919f56c0f8eac.jpg',
  post2: 'https://i.pinimg.com/736x/30/46/03/304603323b6f338c3c8f06d94be47920.jpg',
  post3: 'https://i.pinimg.com/1200x/6b/69/0b/6b690bf0f3f3ee72181a693f401d1e84.jpg',
  post4: 'https://i.pinimg.com/736x/86/2f/8b/862f8bf34c8cdf9f634583d246d7833e.jpg',
  // Story images
  story1: 'https://i.pinimg.com/736x/0c/b9/f7/0cb9f7c5282038d10e432d4d45e6a2e4.jpg',
  story2: 'https://i.pinimg.com/736x/0c/b9/f7/0cb9f7c5282038d10e432d4d45e6a2e4.jpg',
  story3: 'https://i.pinimg.com/1200x/33/3c/04/333c04bfc4fe97a0a1450d72651109d9.jpg',
  story4: 'https://i.pinimg.com/1200x/21/dd/6c/21dd6c51a0248565833dc29766bccc8c.jpg',
  story5: 'https://i.pinimg.com/originals/80/97/a7/8097a7eff97251f648548d6d0dd668b6.png',
  story6: 'https://i.pinimg.com/originals/80/97/a7/8097a7eff97251f648548d6d0dd668b6.png',
  story7: 'https://tse4.mm.bing.net/th/id/OIP.QsRYm4_vHu2_xcNwZ4bRFAHaFB?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  story8: 'https://www.qantas.com/content/dam/travelinsider/images/explore/asia/indonesia/jakarta/first-timers-guide-jakarta/skye-rooftop-view-jakarta-indonesia.jpg',
};

// Gradient palettes untuk avatar fallback
export const grads = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'];

// Stories: each user has multiple story items
export const initialStories = [
  {
    id: 'st-your',
    user: 'You',
    avatar: img.me,
    items: [],
  },
  {
    id: 'st-aisy',
    user: 'Aisyah',
    avatar: img.u1,
    items: [
      { id: 'ai1', image: img.story3, time: '2h', type: 'image' },
      { id: 'ai2', image: img.story8, time: '2h', type: 'image' },
    ],
    seen: false,
  },
  {
    id: 'st-bima',
    user: 'Bima',
    avatar: img.u2,
    items: [
      { id: 'bi1', image: img.story1, time: '5h', type: 'image' },
      { id: 'bi2', image: img.story4, time: '5h', type: 'image' },
    ],
    seen: false,
  },
  {
    id: 'st-citr',
    user: 'Citra',
    avatar: img.u3,
    items: [
      { id: 'ci1', image: img.story7, time: '8h', type: 'image' },
    ],
    seen: false,
  },
  {
    id: 'st-dima',
    user: 'Dimas',
    avatar: img.u4,
    items: [
      { id: 'di1', image: img.story5, time: '12h', type: 'image' },
      { id: 'di2', image: img.story6, time: '12h', type: 'image' },
    ],
    seen: true,
  },
  {
    id: 'st-erik',
    user: 'Erika',
    avatar: img.u8,
    items: [
      { id: 'ei1', image: img.story2, time: '1d', type: 'image' },
    ],
    seen: false,
  },
  {
    id: 'st-gita',
    user: 'Gita',
    avatar: img.u6,
    items: [
      { id: 'gi1', image: img.story4, time: '1d', type: 'image' },
      { id: 'gi2', image: img.story3, time: '1d', type: 'image' },
    ],
    seen: false,
  },
  {
    id: 'st-adit',
    user: 'Adit',
    avatar: img.u12,
    items: [
      { id: 'ai3', image: img.story8, time: '2d', type: 'image' },
    ],
    seen: false,
  },
  {
    id: 'st-rahm',
    user: 'Rahmat',
    avatar: img.u11,
    items: [
      { id: 'ri1', image: img.story7, time: '3d', type: 'image' },
    ],
    seen: false,
  },
];

// Backwards-compat simple stories list for any legacy refs (not used now)
// Posts
export const initialPosts = [
  {
    id: 'p1',
    user: 'Aisyah Putri',
    handle: '@aisyah.p',
    avatar: img.u1,
    grad: 'g2',
    time: '2h',
    verified: true,
    text: 'Sunset tadi sore di Bali ngajak healing tipis-tipis. Vibes-nya adem banget, cocok buat re-charge energi setelah seminggu penuh kerja. 🌅',
    image: img.post1,
    likes: 1243,
    liked: false,
    comments: 87,
    shares: 24,
    reactionSummary: ['❤️', '😍', '🔥']
  },
  {
    id: 'p2',
    user: 'Bima Pratama',
    handle: '@bima.dev',
    avatar: img.u2,
    grad: 'g3',
    time: '5h',
    verified: false,
    text: 'Finally shipped the new design system! Setelah 3 bulan refactor, hasilnya worth it banget. Belajar banyak soal component architecture dan accessibility.',
    image: img.post2,
    likes: 542,
    liked: true,
    comments: 42,
    shares: 12,
    reactionSummary: ['🚀', '👏', '💯']
  },
  {
    id: 'p3',
    user: 'Citra Lestari',
    handle: '@citra.photo',
    avatar: img.u3,
    grad: 'g4',
    time: '8h',
    verified: true,
    text: 'Street photography session di kota tua. Cahaya pagi + arsitektur vintage = combo terbaik. Ada yang bisa tebak lokasinya? 📸',
    image: img.post3,
    likes: 2891,
    liked: false,
    comments: 156,
    shares: 89,
    reactionSummary: ['😍', '🔥', '❤️']
  },
  {
    id: 'p4',
    user: 'Dimas Ardi',
    handle: '@dimas.notes',
    avatar: img.u4,
    grad: 'g5',
    time: '1d',
    verified: false,
    text: 'Catatan kecil hari ini: "Mulai dari yang kecil, yang penting konsisten." Kadang kita terlalu fokus sama hasil akhir sampai lupa nikmatin prosesnya. ✨',
    image: img.post4,
    likes: 432,
    liked: false,
    comments: 28,
    shares: 6,
    reactionSummary: ['💯', '🙌']
  },
];

// Suggestions
export const suggestions = [
  { id: 'u1', name: 'Erika Sari', handle: '@erika.s', avatar: img.u8, grad: 'g1', mutual: 12 },
  { id: 'u2', name: 'Fajar Nugraha', handle: '@fajar.n', avatar: img.u9, grad: 'g3', mutual: 8 },
  { id: 'u3', name: 'Gita Anindya', handle: '@gita.a', avatar: img.u6, grad: 'g4', mutual: 5 },
  { id: 'u4', name: 'Hadi Wijaya', handle: '@hadi.w', avatar: img.u5, grad: 'g6', mutual: 3 },
  { id: 'u5', name: 'Adit Pekalongan', handle: '@adit.pkl', avatar: img.u12, grad: 'g2', mutual: 4 },
  { id: 'u6', name: 'Rahmat Kopling', handle: '@rahmat.k', avatar: img.u11, grad: 'g4', mutual: 6 },
];

// Chat list
export const initialChats = [
  {
    id: 'c1',
    name: 'Aisyah Putri',
    avatar: img.u1,
    grad: 'g2',
    online: true,
    lastMsg: 'Eh kamu udah liat foto barusan?',
    time: '2m',
    unread: 2,
    messages: [
      { id: 'm1', from: 'them', text: 'Halo! Lagi apa?', time: '10:21' },
      { id: 'm2', from: 'me', text: 'Lagi santai, baru selesai meeting 😅', time: '10:23' },
      { id: 'm3', from: 'them', text: 'Capek banget ya hari ini', time: '10:24' },
      { id: 'm4', from: 'me', text: 'Iya, tapi gapapa. Besok udah weekend 😄', time: '10:25' },
      { id: 'm5', from: 'them', text: 'Eh kamu udah liat foto barusan?', time: '10:42' },
    ]
  },
  {
    id: 'c7',
    name: 'Adit Pekalongan',
    avatar: img.u12,
    grad: 'g2',
    online: true,
    lastMsg: 'Sip mantap bro!',
    time: '30m',
    unread: 0,
    messages: [
      { id: 'm1', from: 'me', text: 'Bro jadi nonton bola Sabtu?', time: '19:10' },
      { id: 'm2', from: 'them', text: 'Jadi dong! Aku yang beli tiket ya', time: '19:12' },
      { id: 'm3', from: 'me', text: 'Gas, thanks bro!', time: '19:13' },
      { id: 'm4', from: 'them', text: 'Sip mantap bro!', time: '19:15' },
    ]
  },
  {
    id: 'c8',
    name: 'Rahmat Kopling',
    avatar: img.u11,
    grad: 'g4',
    online: false,
    lastMsg: 'Motor udah ready 🔧',
    time: '5h',
    unread: 1,
    messages: [
      { id: 'm1', from: 'them', text: 'Bro motor lo udah aku servis', time: '14:20' },
      { id: 'm2', from: 'me', text: 'Mau diambil kapan?', time: '14:25' },
      { id: 'm3', from: 'them', text: 'Besok sore bisa?', time: '14:26' },
      { id: 'm4', from: 'them', text: 'Motor udah ready 🔧', time: '14:30' },
    ]
  },
  {
    id: 'c2',
    name: 'Bima Pratama',
    avatar: img.u2,
    grad: 'g3',
    online: true,
    lastMsg: 'Cuss gas sore ini!',
    time: '15m',
    unread: 0,
    messages: [
      { id: 'm1', from: 'me', text: 'Main futsal sore ini?', time: '09:00' },
      { id: 'm2', from: 'them', text: 'Boleh, di mana?', time: '09:05' },
      { id: 'm3', from: 'me', text: 'Lapangan deket kantor ya', time: '09:06' },
      { id: 'm4', from: 'them', text: 'Cuss gas sore ini!', time: '09:08' },
    ]
  },
  {
    id: 'c3',
    name: 'Citra Lestari',
    avatar: img.u3,
    grad: 'g4',
    online: false,
    lastMsg: 'Oke aku tunggu ya 🙏',
    time: '1h',
    unread: 0,
    messages: [
      { id: 'm1', from: 'them', text: 'Mau ke exhibition Sabtu?', time: 'Yesterday' },
      { id: 'm2', from: 'me', text: 'Boleh banget, jam berapa?', time: 'Yesterday' },
      { id: 'm3', from: 'them', text: 'Oke aku tunggu ya 🙏', time: '09:30' },
    ]
  },
  {
    id: 'c4',
    name: 'Dimas Ardi',
    avatar: img.u4,
    grad: 'g5',
    online: true,
    lastMsg: 'Nice, congrats! 🎉',
    time: '3h',
    unread: 1,
    messages: [
      { id: 'm1', from: 'me', text: 'Bro, project aku kelar!', time: '12:15' },
      { id: 'm2', from: 'them', text: 'Nice, congrats! 🎉', time: '12:20' },
    ]
  },
  {
    id: 'c5',
    name: 'Erika Sari',
    avatar: img.u8,
    grad: 'g1',
    online: false,
    lastMsg: 'Sip noted ✨',
    time: '1d',
    unread: 0,
    messages: [
      { id: 'm1', from: 'them', text: 'Mau lunch bareng besok?', time: 'Yesterday' },
      { id: 'm2', from: 'me', text: 'Sip noted ✨', time: 'Yesterday' },
    ]
  },
  {
    id: 'c6',
    name: 'Fajar Nugraha',
    avatar: img.u9,
    grad: 'g3',
    online: false,
    lastMsg: 'Thanks bro!',
    time: '2d',
    unread: 0,
    messages: [
      { id: 'm1', from: 'them', text: 'Thanks bro!', time: '2d ago' },
    ]
  },
];

// Profile photos grid
export const profilePhotos = [
  img.myPost,
  img.post1, img.post2, img.post3, img.post4,
  img.u5, img.u6, img.u7, img.u8,
  img.u10,
];

// My posts on profile page
export const myProfilePosts = [
  {
    id: 'mp1',
    user: 'Kamu',
    handle: '@kamu.nova',
    avatar: img.me,
    grad: 'g5',
    time: '3h',
    verified: false,
    text: 'Finally wrap up the new design system 🎉 Next stop: ship it to production.',
    image: img.myPost,
    likes: 142,
    liked: false,
    comments: 18,
    shares: 4,
    reactionSummary: ['🔥', '👏', '💯']
  },
];

// Friends
export const friends = [
  { id: 'f1', name: 'Aisyah Putri', handle: '@aisyah.p', avatar: img.u1, grad: 'g2', online: true },
  { id: 'f2', name: 'Bima Pratama', handle: '@bima.dev', avatar: img.u2, grad: 'g3', online: true },
  { id: 'f3', name: 'Citra Lestari', handle: '@citra.photo', avatar: img.u3, grad: 'g4', online: false },
  { id: 'f4', name: 'Dimas Ardi', handle: '@dimas.notes', avatar: img.u4, grad: 'g5', online: true },
  { id: 'f5', name: 'Erika Sari', handle: '@erika.s', avatar: img.u8, grad: 'g1', online: false },
  { id: 'f6', name: 'Fajar Nugraha', handle: '@fajar.n', avatar: img.u9, grad: 'g3', online: false },
  { id: 'f7', name: 'Gita Anindya', handle: '@gita.a', avatar: img.u6, grad: 'g4', online: true },
  { id: 'f8', name: 'Hadi Wijaya', handle: '@hadi.w', avatar: img.u5, grad: 'g6', online: false },
  { id: 'f9', name: 'Adit Pekalongan', handle: '@adit.pkl', avatar: img.u12, grad: 'g2', online: true },
  { id: 'f10', name: 'Rahmat Kopling', handle: '@rahmat.k', avatar: img.u11, grad: 'g4', online: false },
];

// Initial helpers
export const currentUser = {
  name: 'Kamu',
  handle: '@kamu.novoN',
  avatar: img.me,
  banner: img.myBanner,
  grad: 'g5',
  bio: 'Designer × Developer · Living one gradient at a time ✨',
  stats: { posts: 142, followers: 2840, following: 318 }
};

// Notifications
export const initialNotifications = [
  { id: 'n1', type: 'like', user: 'Aisyah Putri', avatar: img.u1, target: 'Sunset tadi sore di Bali...', time: '2m', unread: true },
  { id: 'n2', type: 'comment', user: 'Bima Pratama', avatar: img.u2, target: 'Design system baru kamu', text: 'Congrats bro! 🔥', time: '15m', unread: true },
  { id: 'n3', type: 'follow', user: 'Citra Lestari', avatar: img.u3, target: '', time: '1h', unread: true },
  { id: 'n4', type: 'mention', user: 'Dimas Ardi', avatar: img.u4, target: '', text: 'Mentioned you in a comment', time: '3h', unread: false },
  { id: 'n5', type: 'like', user: 'Erika Sari', avatar: img.u8, target: 'photo of yours', time: '5h', unread: false },
  { id: 'n6', type: 'follow', user: 'Fajar Nugraha', avatar: img.u9, target: '', time: '1d', unread: false },
  { id: 'n7', type: 'comment', user: 'Gita Anindya', avatar: img.u6, target: 'street photography', text: 'Lokasinya dimana nih?', time: '2d', unread: false },
  { id: 'n8', type: 'comment', user: 'Adit Pekalongan', avatar: img.u12, target: 'your design post', text: 'Mantap bro! Kapan release?', time: '4h', unread: true },
  { id: 'n9', type: 'follow', user: 'Rahmat Kopling', avatar: img.u11, target: '', time: '6h', unread: false },
];