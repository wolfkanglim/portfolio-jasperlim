/* ============================================================
   SWAP FILE — every piece of swappable content lives here.
   Change images, measurements, credits and contact details below.
   ============================================================ */

/* ------------------------------------------------------------
   YOUR OWN PHOTOS — the easy part
   ------------------------------------------------------------
   1. Copy your photos into the images/ folder.
   2. Rename them exactly as listed below (see images/README.txt).
   3. Refresh the page — that's it. No other code to touch.

   Only edit this list if you want different file names, a different
   extension (.png / .webp), or to go back to the demo photo
   (set a name to '' to use the demo photo instead).
   ------------------------------------------------------------ */
const LOCAL_PHOTOS = {
  hero:     'hero.jpg',
  about:    'about.jpg',
  showreel: 'showreel.jpg',
  work: [
    'work-01.jpg', 'work-02.jpg', 'work-03.jpg',
    'work-04.jpeg', 'work-05.jpg', 'work-06.jpg',
    'work-07.jpg', 'work-08.jpg', 'work-09.jpeg'
  ]
};

const I18N = {
  en: {
    'nav.name': 'JASPER LIM',

    'nav.about': 'About',
    'nav.work': 'Work',
    'nav.performances': 'Performances',
    'nav.clients': 'Clients',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    'nav.book': 'Book Me',

    'hero.eyebrow': 'Fashion · Editorial · Commercial',
    'hero.tagline': 'Editorial storyteller and campaign presence. Represented worldwide, available for select bookings across fashion, beauty and film.',
    'hero.ctaWork': 'View Portfolio',
    'hero.ctaBook': 'Book Me',
    'hero.scroll': 'Scroll to explore',

    'about.eyebrow': '01 / About',
    'about.heading': 'Presence in every frame.',
    'about.cardLabel': 'Based in',
    'about.chipsTitle': 'Specialties',
    'about.download': 'Download Comp Card',
    'about.representation': 'Representation',

    'work.eyebrow': '02 / Portfolio',
    'work.heading': 'Selected work',
    'work.intro': 'A selection of editorial, campaign and runway credits. Tap any image for full project details.',
    'work.all': 'All',
    'work.editorial': 'Editorial',
    'work.fashion': 'Fashion',
    'work.commercial': 'Commercial',
    'work.runway': 'Runway',
    'work.beauty': 'Beauty',

    'performances.eyebrow': '03 / Performances',
    'performances.heading': 'Performances',
    'performances.intro': 'Short-form moments from shoots, runway, and behind the scenes. Upload up to 5 shorts from your computer.',
    'performances.upload': 'Upload Short',
    'performances.edit': 'Edit',
    'performances.delete': 'Delete',
    'performances.save': 'Save',
    'performances.cancel': 'Cancel',
    'performances.title': 'Title',
    'performances.description': 'Description',
    'performances.video': 'Video file',
    'performances.poster': 'Poster image (optional)',
    'performances.addTitle': 'Add a short',
    'performances.editTitle': 'Edit short',
    'performances.empty': 'No shorts yet. Upload your first performance.',
    'performances.confirmDelete': 'Delete this short?',
    'performances.play': 'Play video',
    'performances.keepVideo': 'Leave empty to keep the current video.',
    'performances.selectVideo': 'Please select a video file.',
    'performances.updated': 'Short updated.',
    'performances.uploaded': 'Short uploaded.',
    'performances.saveError': 'Could not save this short.',
    'performances.limitReached': 'You can upload up to 5 shorts only.',

    'clients.eyebrow': 'Selected clients & publications',

    'showreel.eyebrow': '04 / Showreel',
    'showreel.heading': 'In motion',
    'showreel.play': 'Play showreel',

    'testimonials.eyebrow': '05 / Kind words',
    'testimonials.heading': 'Behind the lens',

    'contact.eyebrow': '06 / Contact',
    'contact.heading': "Let's create<br />something iconic.",
    'contact.intro': 'For bookings, campaigns, representation or collaborations — reach out directly. I usually respond within 24 hours.',
    'contact.socialTitle': 'Find me on',
    'contact.formTitle': 'Send an enquiry',
    'contact.formNote': 'For bookings, collaborations or representation.',
    'contact.name': 'Your name',
    'contact.email': 'Email',
    'contact.project': 'Project type',
    'contact.message': 'Message',
    'contact.send': 'Send enquiry',

    'project.editorial': 'Editorial',
    'project.commercial': 'Commercial',
    'project.runway': 'Runway',
    'project.campaign': 'Campaign',
    'project.other': 'Other',

    'float.book': 'Book Me',
    'float.email': 'Email',
    'float.whatsapp': 'WhatsApp',
    'float.kakao': 'KakaoTalk',
    'float.instagram': 'Instagram',
    'float.full': 'All contact options',

    'footer.rights': '© 2026 JASPER LIM. All rights reserved.',
    'footer.back': 'Back to top',

    'lightbox.client': 'Client',
    'lightbox.photographer': 'Photographer',
    'lightbox.year': 'Year',
    'lightbox.close': 'Close',
    'toast.showreel': 'Add your showreel URL in js/data.js to enable playback.',
    'toast.copied': 'Copied to clipboard',
    'toast.copyFail': 'Copy failed — please select the text manually.'
  },

  ko: {
    'nav.name': '임 자스퍼',
    'nav.about': '소개',
    'nav.work': '작업',
    'nav.performances': '퍼포먼스',
    'nav.clients': '클라이언트',
    'nav.testimonials': '추천사',
    'nav.contact': '연락처',
    'nav.book': '섭외 문의',

    'hero.eyebrow': '패션 · 에디토리얼 · 커머셜',
    'hero.tagline': '에디토리얼과 캠페인에서 강한 존재감을 만드는 모델. 패션, 뷰티, 필름 분야의 국내외 섭외를 받고 있습니다.',
    'hero.ctaWork': '포트폴리오 보기',
    'hero.ctaBook': '섭외 문의',
    'hero.scroll': '스크롤하여 둘러보기',

    'about.eyebrow': '01 / 소개',
    'about.heading': '모든 프레임에 남는 존재감.',
    'about.cardLabel': '활동 지역',
    'about.chipsTitle': '전문 분야',
    'about.download': '컴카드 다운로드',
    'about.representation': '소속사',

    'work.eyebrow': '02 / 포트폴리오',
    'work.heading': '주요 작업',
    'work.intro': '에디토리얼, 캠페인, 런웨이 작업 중 일부입니다. 이미지를 눌러 자세한 내용을 확인하세요.',
    'work.all': '전체',
    'work.editorial': '에디토리얼',
    'work.fashion': '패션',
    'work.commercial': '커머셜',
    'work.runway': '런웨이',
    'work.beauty': '뷰티',

    'performances.eyebrow': '03 / 퍼포먼스',
    'performances.heading': '퍼포먼스',
    'performances.intro': '촬영, 런웨이, 비하인드 씬의 숏폼 순간들. 컴퓨터에서 숏 영상을 최대 5개까지 업로드할 수 있습니다.',
    'performances.upload': '숏 업로드',
    'performances.edit': '수정',
    'performances.delete': '삭제',
    'performances.save': '저장',
    'performances.cancel': '취소',
    'performances.title': '제목',
    'performances.description': '설명',
    'performances.video': '영상 파일',
    'performances.poster': '포스터 이미지 (선택)',
    'performances.addTitle': '숏 추가',
    'performances.editTitle': '숏 수정',
    'performances.empty': '아직 숏이 없습니다. 첫 퍼포먼스를 업로드해 보세요.',
    'performances.confirmDelete': '이 숏을 삭제할까요?',
    'performances.play': '영상 재생',
    'performances.keepVideo': '현재 영상을 유지하려면 비워 두세요.',
    'performances.selectVideo': '영상 파일을 선택해 주세요.',
    'performances.updated': '숏이 수정되었습니다.',
    'performances.uploaded': '숏이 업로드되었습니다.',
    'performances.saveError': '숏을 저장할 수 없습니다.',
    'performances.limitReached': '숏 영상은 최대 5개까지만 업로드할 수 있습니다.',

    'clients.eyebrow': '주요 클라이언트 및 매체',

    'showreel.eyebrow': '04 / 쇼릴',
    'showreel.heading': '움직임으로 만나다',
    'showreel.play': '쇼릴 재생',

    'testimonials.eyebrow': '05 / 추천사',
    'testimonials.heading': '렌즈 뒤의 이야기',

    'contact.eyebrow': '06 / 연락처',
    'contact.heading': '함께 만들어요<br />특별한 순간을.',
    'contact.intro': '섭외, 캠페인, 소속 및 협업 문의는 직접 연락 주세요. 보통 24시간 내에 답변드립니다.',
    'contact.socialTitle': '소셜 미디어',
    'contact.formTitle': '문의 보내기',
    'contact.formNote': '섭외, 협업, 소속 관련 문의.',
    'contact.name': '이름',
    'contact.email': '이메일',
    'contact.project': '프로젝트 유형',
    'contact.message': '메시지',
    'contact.send': '문의 보내기',

    'project.editorial': '에디토리얼',
    'project.commercial': '커머셜',
    'project.runway': '런웨이',
    'project.campaign': '캠페인',
    'project.other': '기타',

    'float.book': '섭외 문의',
    'float.email': '이메일',
    'float.whatsapp': '왓츠앱',
    'float.kakao': '카카오톡',
    'float.instagram': '인스타그램',
    'float.full': '전체 연락처',

    'footer.rights': '© 2026 김유나. All rights reserved.',
    'footer.back': '맨 위로',

    'lightbox.client': '클라이언트',
    'lightbox.photographer': '포토그래퍼',
    'lightbox.year': '연도',
    'lightbox.close': '닫기',
    'toast.showreel': 'js/data.js에 쇼릴 URL을 추가하면 재생할 수 있습니다.',
    'toast.copied': '클립보드에 복사되었습니다',
    'toast.copyFail': '복사에 실패했습니다. 텍스트를 직접 선택해 주세요.'
  },

  fr: {
    'nav.name': 'JASPER LIM',

    'nav.about': 'À propos',
    'nav.work': 'Travaux',
    'nav.performances': 'Performances',
    'nav.clients': 'Clients',
    'nav.testimonials': 'Témoignages',
    'nav.contact': 'Contact',
    'nav.book': 'Me réserver',

    'hero.eyebrow': 'Mode · Éditorial · Commercial',
    'hero.tagline': 'Narratrice éditoriale et présence de campagne. Représentée dans le monde entier, disponible pour des réservations sélectionnées dans la mode, la beauté et le cinéma.',
    'hero.ctaWork': 'Voir le portfolio',
    'hero.ctaBook': 'Me réserver',
    'hero.scroll': 'Faites défiler pour explorer',

    'about.eyebrow': '01 / À propos',
    'about.heading': 'Une présence dans chaque image.',
    'about.cardLabel': 'Basée à',
    'about.chipsTitle': 'Spécialités',
    'about.download': 'Télécharger la comp card',
    'about.representation': 'Représentation',

    'work.eyebrow': '02 / Portfolio',
    'work.heading': 'Travaux sélectionnés',
    'work.intro': 'Une sélection de travaux éditoriaux, campagnes et défilés. Touchez une image pour voir les détails du projet.',
    'work.all': 'Tous',
    'work.editorial': 'Éditorial',
    'work.fashion': 'Mode',
    'work.commercial': 'Commercial',
    'work.runway': 'Défilé',
    'work.beauty': 'Beauté',

    'performances.eyebrow': '03 / Performances',
    'performances.heading': 'Performances',
    'performances.intro': 'Moments courts issus de shootings, défilés et coulisses. Téléchargez jusqu’à 5 courts métrages depuis votre ordinateur.',
    'performances.upload': 'Télécharger un short',
    'performances.edit': 'Modifier',
    'performances.delete': 'Supprimer',
    'performances.save': 'Enregistrer',
    'performances.cancel': 'Annuler',
    'performances.title': 'Titre',
    'performances.description': 'Description',
    'performances.video': 'Fichier vidéo',
    'performances.poster': 'Image d’affiche (facultatif)',
    'performances.addTitle': 'Ajouter un short',
    'performances.editTitle': 'Modifier le short',
    'performances.empty': 'Aucun short pour le moment. Téléchargez votre première performance.',
    'performances.confirmDelete': 'Supprimer ce short ?',
    'performances.play': 'Lire la vidéo',
    'performances.keepVideo': 'Laissez vide pour conserver la vidéo actuelle.',
    'performances.selectVideo': 'Veuillez sélectionner un fichier vidéo.',
    'performances.updated': 'Short mis à jour.',
    'performances.uploaded': 'Short téléchargé.',
    'performances.saveError': 'Impossible d’enregistrer ce short.',
    'performances.limitReached': 'Vous pouvez télécharger jusqu’à 5 shorts seulement.',

    'clients.eyebrow': 'Clients et publications sélectionnés',

    'showreel.eyebrow': '04 / Showreel',
    'showreel.heading': 'En mouvement',
    'showreel.play': 'Lire le showreel',

    'testimonials.eyebrow': '05 / Témoignages',
    'testimonials.heading': 'Derrière l’objectif',

    'contact.eyebrow': '06 / Contact',
    'contact.heading': 'Créons ensemble<br />quelque chose d’iconique.',
    'contact.intro': 'Pour les réservations, campagnes, représentations ou collaborations — contactez-moi directement. Je réponds généralement sous 24 heures.',
    'contact.socialTitle': 'Retrouvez-moi sur',
    'contact.formTitle': 'Envoyer une demande',
    'contact.formNote': 'Pour les réservations, collaborations ou représentations.',
    'contact.name': 'Votre nom',
    'contact.email': 'E-mail',
    'contact.project': 'Type de projet',
    'contact.message': 'Message',
    'contact.send': 'Envoyer la demande',

    'project.editorial': 'Éditorial',
    'project.commercial': 'Commercial',
    'project.runway': 'Défilé',
    'project.campaign': 'Campagne',
    'project.other': 'Autre',

    'float.book': 'Me réserver',
    'float.email': 'E-mail',
    'float.whatsapp': 'WhatsApp',
    'float.kakao': 'KakaoTalk',
    'float.instagram': 'Instagram',
    'float.full': 'Toutes les options de contact',

    'footer.rights': '© 2026 JASPER LIM. Tous droits réservés.',
    'footer.back': 'Retour en haut',

    'lightbox.client': 'Client',
    'lightbox.photographer': 'Photographe',
    'lightbox.year': 'Année',
    'lightbox.close': 'Fermer',
    'toast.showreel': 'Ajoutez l’URL de votre showreel dans js/data.js pour activer la lecture.',
    'toast.copied': 'Copié dans le presse-papiers',
    'toast.copyFail': 'Échec de la copie — veuillez sélectionner le texte manuellement.'
  }
};

const DATA = {
  /* ---------- profile ---------- */
  name:    { en: 'JASPER LIM', ko: '임 자스퍼 ', fr: 'JASPER LIM' },
  role:    { en: 'Model · Editorial / Commercial / Runway', ko: '모델 · 에디토리얼 / 커머셜 / 런웨이', fr: 'Mannequin · Éditorial / Commercial / Défilé' },
  bio: {
    en: "I'm Jasper, a Seoul-based fashion model working across editorial, beauty and commercial campaigns. With a background in contemporary dance, I bring movement, quiet confidence and adaptability to every set. Available for bookings in Korea and worldwide.",
    ko: '서울을 기반으로 활동하는 패션 모델 김유나입니다. 에디토리얼, 뷰티, 커머셜 캠페인을 중심으로 작업하며, 현대무용을 전공한 경험을 살려 움직임과 자신감을 프로젝트에 더합니다. 국내외 섭외 가능합니다.',
    fr: "Je suis Jasper, mannequin mode basée à Séoul, travaillant dans l’éditorial, la beauté et les campagnes commerciales. Avec une formation en danse contemporaine, j’apporte du mouvement, une confiance calme et de l’adaptabilité à chaque plateau. Disponible pour des réservations en Corée et dans le monde entier."
  },
  location: { en: 'Seoul · Worldwide', ko: '서울 · 글로벌', fr: 'Séoul · International' },
  agency: 'NOVA Models — talent agency (placeholder)', // SWAP
  compCardUrl: '#', // SWAP: link to your PDF comp card
  showreelUrl: '',  // SWAP: YouTube/Vimeo embed URL, e.g. https://www.youtube.com/embed/xxxx

  /* ---------- images (Unsplash placeholders — SWAP with your own) ---------- */
  images: {
    hero: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=2000&q=85',
    about: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
    showreel: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1800&q=80'
  },

  /* ---------- comp card stats ---------- */
  stats: [
    { label: { en: 'Height', ko: '키', fr: 'Hauteur' },               value: '165' },
    { label: { en: 'Bust', ko: '가슴', fr: 'Poitrine' },                value: '83' },
    { label: { en: 'Waist', ko: '허리', fr: 'Tour de taille' },               value: '60' },
    { label: { en: 'Hips', ko: '엉덩이', fr: 'Hanches' },              value: '88' },
    { label: { en: 'Shoe', ko: '신발', fr: 'Pointure' },                value: '28' },
    { label: { en: 'Hair', ko: '헤어', fr: 'Cheveux' },                value: 'Dark Brown' },
    { label: { en: 'Eyes', ko: '눈동자', fr: 'Yeux' },              value: 'Brown' },
    { label: { en: 'Languages', ko: '언어', fr: 'Langues' },           value: 'EN / KO / FR' }
  ],

  specialties: { en: ['Editorial', 'Fashion', 'Commercial', 'Runway', 'Beauty', 'Print', 'Movies', 'Plays', 'Voice', 'Show Host'], ko: ['에디토리얼', '패션', '커머셜', '런웨이', '뷰티', '화보','영화', '연극', '성우', ], fr: ['Éditorial', 'Mode', 'Commercial', 'Défilé', 'Beauté', 'Presse'] },

  /* ---------- work / portfolio ---------- */
  work: [
    {
      category: 'editorial',
      title: { en: 'Silver Hour', ko: '실버 아워', fr: 'Heure argentée' },
      client: 'VOGUE Korea', photographer: 'Jihoon Lee', year: '2025',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80',
      description: { en: 'A minimalist silver-toned editorial exploring light, shadow and quiet strength.', ko: '빛과 그림자, 잔잔한 힘을 탐구한 미니멀 실버 톤 에디토리얼.', fr: 'Un éditorial minimaliste aux tons argentés explorant la lumière, l’ombre et une force tranquille.' }
    },
    {
      category: 'fashion',
      title: { en: 'Monochrome Study', ko: '모노크롬 스터디', fr: 'Étude monochrome' },
      client: 'ELLE', photographer: 'Mara Voss', year: '2025',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
      description: { en: 'Graphic tailoring and clean lines for a spring fashion story.', ko: '봄 패션 화보를 위한 그래픽한 테일러링과 깔끔한 라인.', fr: 'Une coupe graphique et des lignes épurées pour une histoire mode de printemps.' }
    },
    {
      category: 'commercial',
      title: { en: 'Summer Essence', ko: '서머 에센스', fr: 'Essence d’été' },
      client: 'LUXE Cosmetics', photographer: 'S. Park', year: '2024',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
      description: { en: 'A luminous beauty campaign shot on location in Jeju.', ko: '제주에서 촬영한 빛나는 뷰티 캠페인.', fr: 'Une campagne beauté lumineuse réalisée sur place à Jeju.' }
    },
    {
      category: 'runway',
      title: { en: 'Seoul Fashion Week', ko: '서울패션위크', fr: 'Fashion Week de Séoul' },
      client: 'J. Koo', photographer: 'H. Tanaka', year: '2025',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
      description: { en: 'Opening look for the SS25 collection at Seoul Fashion Week.', ko: '서울패션위크 SS25 컬렉션의 오프닝 룩.', fr: 'Tenue d’ouverture de la collection SS25 à la Fashion Week de Séoul.' }
    },
    {
      category: 'beauty',
      title: { en: 'Glass Skin', ko: '글래스 스킨', fr: 'Peau de verre' },
      client: 'AURA Beauty', photographer: 'N. Kim', year: '2024',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
      description: { en: 'Close-up beauty frames celebrating natural texture and glow.', ko: '자연스러운 피부 결과 광채를 담은 클로즈업 뷰티 프레임.', fr: 'Des gros plans beauté célébrant la texture naturelle et l’éclat de la peau.' }
    },
    {
      category: 'editorial',
      title: { en: 'Nocturne', ko: '녹턴', fr: 'Nocturne' },
      client: 'GQ', photographer: 'R. Ellis', year: '2024',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80',
      description: { en: 'An after-dark editorial with cinematic lighting and bold silhouettes.', ko: '시네마틱 조명과 과감한 실루엣으로 완성한 나이트 에디토리얼.', fr: 'Un éditorial nocturne avec un éclairage cinématographique et des silhouettes audacieuses.' }
    },
    {
      category: 'fashion',
      title: { en: 'Atelier', ko: '아틀리에', fr: 'Atelier' },
      client: 'Maison K', photographer: 'C. Dubois', year: '2023',
      image: 'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=1200&q=80',
      description: { en: 'Backstage and campaign imagery for the Atelier collection.', ko: '아틀리에 컬렉션의 백스테이지 및 캠페인 이미지.', fr: 'Images des coulisses et de campagne pour la collection Atelier.' }
    },
    {
      category: 'commercial',
      title: { en: 'Denim Stories', ko: '데님 스토리즈', fr: 'Histoires de denim' },
      client: 'STUDIO 9', photographer: 'Y. Choi', year: '2023',
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
      description: { en: 'Everyday denim campaign with a relaxed, effortless energy.', ko: '편안하고 자연스러운 에너지를 담은 데일리 데님 캠페인.', fr: 'Une campagne denim du quotidien avec une énergie décontractée et naturelle.' }
    },
    {
      category: 'runway',
      title: { en: 'Paris SS25', ko: '파리 SS25', fr: 'Paris SS25' },
      client: 'AVANT', photographer: 'L. Martin', year: '2025',
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80',
      description: { en: 'Walking the SS25 show as part of the Paris runway season.', ko: '파리 런웨이 시즌 SS25 쇼에 참여했습니다.', fr: 'Défilé lors du show SS25 pendant la saison des défilés de Paris.' }
    }
  ],

  /* ---------- performances / shorts (upload only, max 5) ---------- */
  performances: [
    {
      id: 'perf-1',
      title: { en: 'Reading Book', ko: '책 앍어주기', fr: 'Passage sur le podium' },
      description: { en: 'Talking Book', ko: '전자책 음성.', fr: 'Un instant rapide des coulisses au podium.' },
      video: './videos/performance3.mp4',
      poster: ''
    },
    {
      id: 'perf-2',
      title: { en: 'Editorial Flow', ko: '에디토리얼 플로우', fr: 'Fluidité éditoriale' },
      description: { en: 'Soft movement for an editorial set.', ko: '에디토리얼 세트를 위한 부드러운 무브먼트.', fr: 'Un mouvement doux pour un plateau éditorial.' },
      video: './videos/brandenburgShort.mp4',
    
    },
    {
      id: 'perf-3',
      title: { en: 'Vocal Music work', ko: '보칼 ', fr: 'Gros plan beauté' },
      description: { en: 'Vocal Music', ko: '아트', fr: 'Une capture beauté en lumière naturelle.' },
      video: './videos/performance2.mp4',
      poster: ''
    },
    {
      id: 'perf-4',
      title: { en: 'Voice Work with Music', ko: '음악 속의 목소리', fr: 'Mouvement en studio' },
      description: { en: 'Vpoce Vocal Works Music.', ko: '움악과 함께하는 목소리', fr: 'Des lignes de studio épurées en mouvement.' },
      video: './videos/performance4.mp4',
      poster: ''
    },
    {
      id: 'perf-5',
      title: { en: 'Curtain Call', ko: '연극이 끝나고', fr: 'Lumières de la ville' },
      description: { en: 'Curtain Call Vowl', ko: '커튼 톨', fr: 'Ambiance et attitude dans les rues nocturnes.' },
      video: './videos/performance5.mp4',
      poster: ''
    }
  ],

  /* ---------- clients (placeholders — SWAP with real credits) ---------- */
  clients: ['VOGUE', 'ELLE', 'GQ', 'CHANEL', 'DIOR', 'NIKE', 'PRADA', 'LUXE', 'AURA', 'MAISON K'],

  /* ---------- testimonials (placeholders — SWAP) ---------- */
  testimonials: [
    {
      quote: { en: 'Jasper has that rare ability to fill a frame without ever overpowering it. The crew was completely captivated.', ko: '유나는 프레임을 압도하지 않으면서도 채워 넣는 드문 능력을 가지고 있습니다. 스태프 모두가 매료되었습니다.', fr: 'Jasper a cette rare capacité à remplir un cadre sans jamais le dominer. Toute l’équipe était captivée.' },
      name: 'Jihoon Lee', role: { en: 'Fashion Photographer', ko: '패션 포토그래퍼', fr: 'Photographe de mode' }
    },
    {
      quote: { en: 'Professional, punctual and incredibly versatile. She moved from runway energy to intimate beauty shots in a single day.', ko: '전문적이고 시간을 잘 지키며 매우 다재다능합니다. 런웨이 에너지에서 섬세한 뷰티 컷까지 하루 만에 소화했습니다.', fr: 'Professionnelle, ponctuelle et incroyablement polyvalente. Elle est passée de l’énergie du podium à des prises de beauté intimes en une seule journée.' },
      name: 'Mara Voss', role: { en: 'Creative Director, ELLE', ko: 'ELLE 크리에이티브 디렉터', fr: 'Directrice créative, ELLE' }
    },
    {
      quote: { en: 'A joy to work with and a true professional on set. We would book her again in a heartbeat.', ko: '함께 작업하기 즐거운 진정한 프로페셔널입니다. 다음에도 바로 다시 섭외할 것입니다.', fr: 'Un plaisir de travailler avec elle et une vraie professionnelle sur le plateau. Nous la réserverions à nouveau sans hésiter.' },
      name: 'S. Park', role: { en: 'Campaign Producer', ko: '캠페인 프로듀서', fr: 'Producteur de campagne' }
    }
  ],

  /* ---------- contact (SWAP ALL) ---------- */
  contact: {
    email: 'hello@Jasperkim.com',
    phone: '+82 10 1234 5678',
    emailHref: 'mailto:hello@Jasperkim.com',
    phoneHref: 'tel:+821012345678'
  },

  socials: [
    { key: 'whatsapp',  label: 'WhatsApp',  icon: 'ph-whatsapp-logo', url: 'https://wa.me/821012345678',          copy: '+821012345678' },
    { key: 'kakao',     label: 'KakaoTalk', icon: 'ph-chat-circle-dots', url: 'https://open.kakao.com/o/xxxxx',   copy: '@Jasperkim' },
    { key: 'instagram', label: 'Instagram', icon: 'ph-instagram-logo', url: 'https://instagram.com/Jasperkim',      copy: '@Jasperkim' },
    { key: 'youtube',   label: 'YouTube',   icon: 'ph-youtube-logo',   url: 'https://youtube.com/@Jasperkim',       copy: null },
    { key: 'linkedin',  label: 'LinkedIn',  icon: 'ph-linkedin-logo',  url: 'https://linkedin.com/in/Jasperkim',    copy: null },
    { key: 'facebook',  label: 'Facebook',  icon: 'ph-facebook-logo',  url: 'https://facebook.com/Jasperkim',       copy: null }
  ]
};
