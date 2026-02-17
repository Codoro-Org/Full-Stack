// Turkish Localization for Codoro MVP
export const tr = {
    // Authentication
    auth: {
        login: 'Giriş Yap',
        register: 'Kayıt Ol',
        logout: 'Çıkış Yap',
        email: 'E-posta',
        password: 'Şifre',
        displayName: 'İsim',
        age: 'Yaş',
        welcomeBack: 'Tekrar hoş geldin!',
        createAccount: 'Hesap Oluştur',
        alreadyHaveAccount: 'Zaten hesabın var mı?',
        dontHaveAccount: 'Hesabın yok mu?',
        loginError: 'Giriş başarısız. Lütfen bilgilerinizi kontrol edin.',
        registerError: 'Kayıt başarısız. Lütfen tekrar deneyin.',
        selectRole: 'Kim giriş yapıyor?',
        selectRegisterRole: 'Kimin için hesap oluşturuyorsun?',
        forMyself: 'Kendim İçin',
        forChild: 'Çocuğum İçin',
    },

    // Dashboard
    dashboard: {
        welcome: 'Hoş geldin',
        continueLearning: 'Öğrenmeye Devam Et',
        yourProgress: 'İlerlemeniz',
        currentStreak: 'Günlük Seri',
        days: 'gün',
        totalXP: 'Toplam XP',
        level: 'Seviye',
        completedLessons: 'Tamamlanan Dersler',
        lesson: 'ders',
    },

    // Courses
    courses: {
        title: 'Kurslar',
        modules: 'Modüller',
        lessons: 'Dersler',
        locked: 'Kilitli',
        unlocked: 'Açık',
        completed: 'Tamamlandı',
        start: 'Başla',
        continue: 'Devam Et',
        notStarted: 'Başlanmadı',
    },

    // Lessons
    lesson: {
        question: 'Soru',
        of: '/',
        submit: 'Gönder',
        check: 'Kontrol Et',
        start: 'Başla',
        next: 'Sonraki',
        finish: 'Bitir',
        correct: 'Doğru!',
        incorrect: 'Yanlış',
        tryAgain: 'Tekrar Dene',
        goodJob: 'Aferin!',
        wellDone: 'Harika!',
        excellent: 'Mükemmel!',
    },

    // Lesson Completion
    completion: {
        congratulations: 'Tebrikler!',
        lessonCompleted: 'Dersi Tamamladın!',
        score: 'Puan',
        xpEarned: 'Kazanılan XP',
        streakUpdated: 'Serin Güncellendi',
        nextLessonUnlocked: 'Sonraki Ders Açıldı',
        backToCourse: 'Kursa Dön',
        nextLesson: 'Sonraki Ders',
    },

    // Profile
    profile: {
        title: 'Profil',
        stats: 'İstatistikler',
        achievements: 'Başarılar',
        currentStreak: 'Güncel Seri',
        longestStreak: 'En Uzun Seri',
        totalLessons: 'Toplam Dersler',
        edit: 'Düzenle',
    },

    // Parent Dashboard
    parent: {
        title: 'Ebeveyn Kontrol Paneli',
        children: 'Çocuklar',
        linkChild: 'Çocuk Bağla',
        childEmail: 'Çocuk E-postası',
        link: 'Bağla',
        progress: 'İlerleme',
        activity: 'Aktivite',
        noChildren: 'Henüz bağlı çocuk yok',
    },

    // Common
    common: {
        loading: 'Yükleniyor...',
        error: 'Bir hata oluştu',
        retry: 'Tekrar Dene',
        save: 'Kaydet',
        cancel: 'İptal',
        close: 'Kapat',
        back: 'Geri',
        home: 'Ana Sayfa',
    },

    // Gamification
    gamification: {
        xp: 'XP',
        streak: 'Seri',
        level: 'Seviye',
        progress: 'İlerleme',
        keepGoing: 'Devam Et!',
        almostThere: 'Neredeyse tamamladın!',
        unlocked: 'Açıldı!',
    },

    // Shop
    shop: {
        title: 'Dükkan',
        buy: 'Satın Al',
        owned: 'Kullanılıyor',
        insufficientFunds: 'Yetersiz Bakiye',
        balance: 'Bakiyeniz',
        welcome: 'Dükkana Hoş Geldin!',
        description: 'Kazandığın paralarla karakterini özelleştir ve güçlendirmeler al.',
        equip: 'Kuşan',
        equipped: 'Kuşanıldı',
        purchaseSuccess: 'Satın alma başarılı!',
        purchaseError: 'Satın alma başarısız.',
    },

    // Question Types
    questions: {
        multipleChoice: 'Çoktan Seçmeli',
        trueFalse: 'Doğru/Yanlış',
        code: 'Kod',
        true: 'Doğru',
        false: 'Yanlış',
        selectAnswer: 'Bir cevap seç',
    },

    // Leaderboard
    leaderboard: {
        title: 'Liderlik Tablosu',
        rank: 'Sıra',
        user: 'Kullanıcı',
        xp: 'XP',
        weekly: 'Haftalık',
        league: 'Lig',
    },

    // Errors
    errors: {
        network: 'Bağlantı hatası. İnternet bağlantınızı kontrol edin.',
        notFound: 'Sayfa bulunamadı',
        unauthorized: 'Bu sayfayı görüntüleme yetkiniz yok',
        serverError: 'Sunucu hatası. Lütfen daha sonra tekrar deneyin.',
        validation: 'Lütfen tüm alanları doğru doldurun',
    },
};

export type Translations = typeof tr;
