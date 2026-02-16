import { PrismaClient, UserRole, QuestionType, ProgressStatus, QuestType } from '@prisma/client';
import { encrypt } from '../lib/encryption';
import { hashPassword } from '../lib/password';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Create admin user
    console.log('Creating admin user...');
    const adminEmail = encrypt('admin@codoro.com');
    const adminPassword = await hashPassword('Admin123!');

    const admin = await prisma.user.create({
        data: {
            email: adminEmail,
            passwordHash: adminPassword,
            role: UserRole.ADMIN,
            profile: {
                create: {
                    displayName: 'Admin',
                    language: 'tr',
                },
            },
        },
    });

    // Create test student
    console.log('Creating test student...');
    const studentEmail = encrypt('ogrenci@test.com');
    const studentPassword = await hashPassword('Test1234!');

    const student = await prisma.user.create({
        data: {
            email: studentEmail,
            passwordHash: studentPassword,
            role: UserRole.STUDENT,
            profile: {
                create: {
                    displayName: 'Test Öğrencisi',
                    age: 12,
                    language: 'tr',
                },
            },
        },
    });

    // Create test parent
    console.log('Creating test parent...');
    const parentEmail = encrypt('ebeveyn@test.com');
    const parentPassword = await hashPassword('Test1234!');

    const parent = await prisma.user.create({
        data: {
            email: parentEmail,
            passwordHash: parentPassword,
            role: UserRole.PARENT,
            profile: {
                create: {
                    displayName: 'Test Ebeveyn',
                    language: 'tr',
                },
            },
        },
    });

    // Create programming course in Turkish
    console.log('Creating Turkish programming course...');
    const course = await prisma.course.create({
        data: {
            title: 'Yazılıma Giriş',
            description: 'Yazılım geliştirme dünyasına ilk adımınız',
            language: 'tr',
            isPublished: true,
        },
    });

    // Module 1: Introduction to Programming
    console.log('Creating Module 1: Programlamaya Giriş...');
    const module1 = await prisma.module.create({
        data: {
            courseId: course.id,
            title: 'Programlamaya Giriş',
            description: 'Programlama nedir ve neden öğrenmeliyiz?',
            order: 1,
        },
    });

    // Lesson 1.1: What is Programming?
    const lesson1_1 = await prisma.lesson.create({
        data: {
            moduleId: module1.id,
            title: 'Programlama Nedir?',
            description: 'Programlamanın temel kavramlarını öğren',
            order: 1,
            xpReward: 10,
            requiredScore: 70,
        },
    });

    await prisma.question.createMany({
        data: [
            {
                lessonId: lesson1_1.id,
                type: QuestionType.MCQ,
                content: JSON.stringify({
                    question: 'Programlama nedir?',
                    options: [
                        'Bilgisayara talimatlar vermek',
                        'Oyun oynamak',
                        'İnternet kullanmak',
                        'E-posta göndermek',
                    ],
                }),
                correctAnswer: encrypt('Bilgisayara talimatlar vermek'),
                order: 1,
            },
            {
                lessonId: lesson1_1.id,
                type: QuestionType.TRUE_FALSE,
                content: JSON.stringify({
                    question: 'Programlar sadece bilgisayarlarda çalışır.',
                    statement: 'Yanlış - Programlar telefonlarda, tablette ve diğer cihazlarda da çalışır',
                }),
                correctAnswer: encrypt('false'),
                order: 2,
            },
        ],
    });

    // Lesson 1.2: Variables and Data
    const lesson1_2 = await prisma.lesson.create({
        data: {
            moduleId: module1.id,
            title: 'Değişkenler ve Veri',
            description: 'Değişkenler nasıl kullanılır?',
            order: 2,
            xpReward: 15,
            requiredScore: 70,
        },
    });

    await prisma.question.createMany({
        data: [
            {
                lessonId: lesson1_2.id,
                type: QuestionType.MCQ,
                content: JSON.stringify({
                    question: 'Değişken nedir?',
                    options: [
                        'Veri saklayan bir kutu',
                        'Bir oyun',
                        'Bir renk',
                        'Bir sayı',
                    ],
                }),
                correctAnswer: encrypt('Veri saklayan bir kutu'),
                order: 1,
            },
            {
                lessonId: lesson1_2.id,
                type: QuestionType.MCQ,
                content: JSON.stringify({
                    question: 'Hangi isim geçerli bir değişken ismidir?',
                    options: [
                        'kullaniciAdi',
                        '123abc',
                        'kullanıcı adı',
                        '@kullanici',
                    ],
                }),
                correctAnswer: encrypt('kullaniciAdi'),
                order: 2,
            },
        ],
    });

    // Module 2: Basic Concepts
    console.log('Creating Module 2: Temel Kavramlar...');
    const module2 = await prisma.module.create({
        data: {
            courseId: course.id,
            title: 'Temel Kavramlar',
            description: 'Programlamada sık kullanılan temel kavramlar',
            order: 2,
        },
    });

    // Lesson 2.1: Functions
    const lesson2_1 = await prisma.lesson.create({
        data: {
            moduleId: module2.id,
            title: 'Fonksiyonlar',
            description: 'Fonksiyonlar nasıl yazılır ve kullanılır?',
            order: 1,
            xpReward: 20,
            requiredScore: 70,
        },
    });

    await prisma.question.createMany({
        data: [
            {
                lessonId: lesson2_1.id,
                type: QuestionType.MCQ,
                content: JSON.stringify({
                    question: 'Fonksiyon neden kullanılır?',
                    options: [
                        'Kodu yeniden kullanmak için',
                        'Bilgisayarı kapatmak için',
                        'Dosya silmek için',
                        'Oyun oynamak için',
                    ],
                }),
                correctAnswer: encrypt('Kodu yeniden kullanmak için'),
                order: 1,
            },
            {
                lessonId: lesson2_1.id,
                type: QuestionType.TRUE_FALSE,
                content: JSON.stringify({
                    question: 'Bir fonksiyon birden fazla kez çağrılabilir.',
                    statement: 'Doğru - Fonksiyonlar tekrar kullanım içindir',
                }),
                correctAnswer: encrypt('true'),
                order: 2,
            },
        ],
    });

    // Lesson 2.2: Advanced Concepts (New Question Types Showcase)
    const lesson2_2 = await prisma.lesson.create({
        data: {
            moduleId: module2.id,
            title: 'Yeni Soru Tipleri',
            description: 'Sürükle bırak, boşluk doldurma ve eşleştirme',
            order: 2,
            xpReward: 30,
            requiredScore: 60,
        },
    });

    await prisma.question.createMany({
        data: [
            {
                lessonId: lesson2_2.id,
                type: QuestionType.FILL_IN_THE_BLANK,
                content: JSON.stringify({
                    text: "Değişken tanımlamak için {0} veya {1} anahtar kelimeleri kullanılır.",
                    answers: { "0": "let", "1": "const" }
                }),
                correctAnswer: encrypt(JSON.stringify({ "0": "let", "1": "const" })),
                order: 1,
            },
            {
                lessonId: lesson2_2.id,
                type: QuestionType.DRAG_AND_DROP,
                content: JSON.stringify({
                    question: "Algoritma Adımlarını Sırala (Sabah Rutini)",
                    items: [
                        { id: "item-1", content: "Yataktan kalk" },
                        { id: "item-2", content: "Yüzünü yıka" },
                        { id: "item-3", content: "Kahvaltı yap" }
                    ],
                    slots: ["1. Adım", "2. Adım", "3. Adım"],
                    correctMapping: {
                        "slot-0": "item-1",
                        "slot-1": "item-2",
                        "slot-2": "item-3"
                    }
                }),
                correctAnswer: encrypt(JSON.stringify({
                    "slot-0": "item-1",
                    "slot-1": "item-2",
                    "slot-2": "item-3"
                })),
                order: 2,
            },
            {
                lessonId: lesson2_2.id,
                type: QuestionType.PAIR_MATCHING,
                content: JSON.stringify({
                    question: "Programlama Terimlerini Eşleştir",
                    pairs: [
                        { left: "String", right: "Metin" },
                        { left: "Integer", right: "Tam Sayı" },
                        { left: "Boolean", right: "Doğru/Yanlış" }
                    ]
                }),
                correctAnswer: encrypt("validated-by-logic"), // Logic handles validation dynamically
                order: 3,
            }
        ]
    });

    // Initialize progress for student - unlock first lesson
    console.log('Initializing student progress...');
    await prisma.userProgress.create({
        data: {
            userId: student.id,
            lessonId: lesson1_1.id,
            status: ProgressStatus.UNLOCKED,
        },
    });

    // Create streak for student
    await prisma.streak.create({
        data: {
            userId: student.id,
            currentStreak: 0,
            longestStreak: 0,
        },
    });

    // Create streak for parent
    await prisma.streak.create({
        data: {
            userId: parent.id,
            currentStreak: 0,
            longestStreak: 0,
        },
    });

    // Create Quests
    console.log('Creating quests...');
    await prisma.quest.createMany({
        data: [
            {
                title: 'Günlük Alıştırma',
                description: '3 ders tamamla',
                type: QuestType.LESSON_COMPLETE,
                target: 3,
                reward: 50,
            },
            {
                title: 'Bilgi Güçtür',
                description: '100 XP kazan',
                type: QuestType.XP_EARNED,
                target: 100,
                reward: 40,
            },
            {
                title: 'İstikrarlı Ol',
                description: '3 gün seri yap',
                type: QuestType.STREAK_TARGET,
                target: 3,
                reward: 100,
            },
        ],
    });

    // Create Shop Items
    console.log('Creating shop items...');
    await prisma.shopItem.createMany({
        data: [
            {
                name: 'Streak Freeze',
                description: 'Serini bir gün korur',
                cost: 50,
                type: 'POWERUP',
                imageUrl: '/icons/freeze.png',
            },
            {
                name: 'Mavi Tema',
                description: 'Arayüzünü mavi renklerle kişiselleştir',
                cost: 100,
                type: 'THEME',
                metadata: '{"theme": "blue"}',
            },
            {
                name: 'Kırmızı Tema',
                description: 'Arayüzünü kırmızı renklerle kişiselleştir',
                cost: 100,
                type: 'THEME',
                metadata: '{"theme": "red"}',
            },
            {
                name: 'Süper Avatar',
                description: 'Profilin için havalı bir avatar',
                cost: 200,
                type: 'AVATAR',
                imageUrl: '/avatars/super.png',
            },
        ],
    });

    // Initialize currency for student (give some starting coins)
    console.log('Initializing student currency...');
    await prisma.userCurrency.create({
        data: {
            userId: student.id,
            balance: 100, // Gift 100 coins to start
        },
    });

    // Initialize currency for parent
    await prisma.userCurrency.create({
        data: {
            userId: parent.id,
            balance: 0,
        },
    });

    console.log('✅ Seed completed successfully!');
    console.log('\n📚 Created:');
    console.log(`  - Course: ${course.title}`);
    console.log(`  - Modules: 2`);
    console.log(`  - Lessons: 3`);
    console.log(`  - Questions: 7`);
    console.log('\n👥 Test Accounts:');
    console.log('  Admin:');
    console.log('    Email: admin@codoro.com');
    console.log('    Password: Admin123!');
    console.log('  Student:');
    console.log('    Email: ogrenci@test.com');
    console.log('    Password: Test1234!');
    console.log('  Parent:');
    console.log('    Email: ebeveyn@test.com');
    console.log('    Password: Test1234!');
}

main()
    .catch((e) => {
        console.error('❌ Seed failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
