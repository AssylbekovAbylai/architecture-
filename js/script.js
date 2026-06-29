// ==========================================
// 1. БАЗЫ ДАННЫХ И СТРУКТУРНЫЕ ДАННЫЕ ЦОР
// ==========================================

const curriculumData = [
    { id: 1, title: "Основы архитектурного проектирования. Понятие о композиции.", type: "Входной контроль", hours: "2 / 2" },
    { id: 2, title: "Архитектурная графика и условные обозначения.", type: "Проверка чертежей", hours: "2 / 4" },
    { id: 3, title: "Объемно-планировочные решения гражданских зданий.", type: "Защита схем", hours: "4 / 4" },
    { id: 4, title: "Конструктивные элементы зданий: фундаменты, стены, перекрытия.", type: "Тестирование", hours: "4 / 6" },
    { id: 5, title: "Генеральный план и благоустройство территорий.", type: "Эскизный проект", hours: "2 / 4" },
    { id: 6, title: "Архитектурные чертежи: правила выполнения планов и разрезов.", type: "Нормоконтроль", hours: "2 / 6" },
    { id: 7, title: "Введение в BIM-технологии. Концепция информационного моделирования.", type: "Проверка модели", hours: "4 / 4" },
    { id: 8, title: "Проектирование общественных зданий. Функциональное зонирование.", type: "Курсовой аудит", hours: "4 / 8" },
    { id: 9, title: "Проектирование жилых зданий малой и средней этажности.", type: "Защита макета", hours: "6 / 8" },
    { id: 10, title: "Организация работы над выпускным дипломным проектом.", type: "Предзащита", hours: "2 / 10" },
    { id: 11, title: "Архитектурная физика: инсоляция и климатология.", type: "Расчетный графический контроль", hours: "2 / 2" },
    { id: 12, title: "Реконструкция и модернизация исторической застройки.", type: "Реферат", hours: "4 / 2" },
    { id: 13, title: "Композиционный анализ и фасадные решения.", type: "Презентация", hours: "2 / 4" },
    { id: 14, title: "Инженерные системы в архитектурном проектировании.", type: "Коллоквиум", hours: "2 / 2" },
    { id: 15, title: "Архитектурная визуализация и постобработка рендеров.", type: "Итоговый просмотр", hours: "2 / 6" }
];

// Массив из 15 полноценных уроков
const lessonsData = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    title: `Урок ${i + 1}: ${curriculumData[i].title}`,
    aim: `Сформировать у студентов фундаментальные представления и практические навыки по теме: "${curriculumData[i].title}", используя актуальные нормативные требования и современные программные комплексы.`,
    theory: `<h5>1. Теоретическое введение</h5><p>В рамках изучения данной темы рассматриваются ключевые аспекты проектирования. Важно помнить, что любые объемно-планировочные решения обязаны строго сопоставляться с физико-механическими параметрами конструктивных элементов и требованиями строительной климатологии.</p>
             <h5>2. Практические особенности и нормативная база</h5><p>При выполнении графической части проекта чертежи марки АР (Архитектурные решения) должны соответствовать стандартам СПДС и ЕСКД. В современных проектных институтах разработка ведется в координации со смежными специалистами через единое BIM-пространство.</p>
             <h5>3. Интеграция программного обеспечения</h5><p>Сквозное моделирование элемента (например, стены или витража) в Autodesk Revit или ArchiCAD позволяет автоматически генерировать спецификации заполнения проемов, ведомости отделки помещений, а также точные разрезы и фасады без геометрических коллизий.</p>`,
    conclusion: `Успешное освоение материала позволяет студенту переходить к комплексному выполнению практических и графических задач, закладывая прочный базис для дипломного проектирования.`
}));

// Массив из 15 лабораторных работ
const labsData = Array.from({ length: 15 }, (_, i) => {
    const softArr = ["Autodesk Revit", "AutoCAD", "Graphisoft ArchiCAD", "SketchUp", "Lumion", "Twinmotion"];
    const currentSoft = softArr[i % softArr.length];
    return {
        id: i + 1,
        title: `Лабораторная работа №${i + 1}: Проектирование элементов по теме модуля ${i + 1}`,
        aim: `Освоить инструментарий программного комплекса ${currentSoft} для разработки проектных решений в соответствии с заданием.`,
        equipment: `Персональный компьютер инженерного класса, доступ к локальной сети колледжа.`,
        software: currentSoft,
        data: `Вариант задания соответствует порядковому номеру студента в журнале группы. Модель здания: гражданское, II класс ответственности, класс пожарной опасности С0.`,
        steps: `<ol><li>Запустить среду ${currentSoft} и создать проект на основе корпоративного шаблона.</li><li>Настроить сетку координационных осей и высотные уровни (отметки этажей).</li><li>Построить базовые ограждающие конструкции и настроить их многослойную структуру по теплотехническому расчету.</li><li>Выполнить трассировку внутренних перегородок и разместить оконные и дверные блоки.</li><li>Сгенерировать автоматическую экспликацию помещений.</li></ol>`,
        individual: `Разработать уникальное пространственное или конструктивное решение узла сопряжения элементов согласно выданной карточке-заданию преподавателя Асылбекова А.Р.`,
        questions: `<ol><li>Какие базовые инструменты используются для генерации элементов в ${currentSoft}?</li><li>Каким нормативным требованиям (ГОСТ/СН РК) должен соответствовать полученный чертеж?</li></ol>`,
        criteria: `<strong>«Отлично»</strong> — Работа выполнена в полном объеме, коллизии отсутствуют, оформление строго по СПДС.<br><strong>«Хорошо»</strong> — Модель построена верно, имеются незначительные замечания по графическому оформлению.<br><strong>«Удовлетворительно»</strong> — Задание выполнено с нарушениями регламента оформления чертежей.`
    };
});

const materialsData = [
    { title: "Требования СПДС", desc: "Система проектной документации для строительства. Правила выполнения рабочей документации архитектурных решений.", icon: "fa-file-shield" },
    { title: "Стандарты ЕСКД", desc: "Единая система конструкторской документации. Общие правила графического отображения и шрифтов.", icon: "fa-compass-drafting" },
    { title: "Строительные Нормы РК", desc: "СН РК и СП РК «Проектирование жилых и общественных зданий». Ограничения по площадям, инсоляции и эвакуации.", icon: "fa-building-shield" },
    { title: "Оформление Дипломных проектов", desc: "Методические указания преподавателя Асылбекова А.Р. по компоновке чертежных листов формата А1 и пояснительной записки.", icon: "fa-graduation-cap" }
];

const libraryData = [
    { title: "Архитектурное проектирование гражданских зданий", author: "Токматов Б. А.", type: "Учебник" },
    { title: "BIM-моделирование в Revit: Практическое руководство", author: "Асылбеков А. Р.", type: "Методическое пособие" },
    { title: "Справочник архитектора: Проектирование гражданских объектов", author: "Нойферт Э.", type: "Энциклопедия" },
    { title: "Нормативный базис проектирования в строительстве РК", author: "КазНИИСА", type: "Официальное издание" }
];

const videosData = [
    {
        id: 1,
        title: "Основы работы в BIM: Построение координационных осей",
        category: "BIM-моделирование",
        duration: "15:42",
        description: "Пошаговое руководство по созданию разбивочных осей здания, привязке к сетке координат и настройке уровней этажей.",
        // Пример встроенного кода YouTube. Замените код после /embed/ на свой ID видео
        embedCode: `<iframe src="https://www.youtube.com/embed/ZclziNX0IM4?si=oPhhJgBp6s1Vjbr_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: 2,
        title: "Нормативная база строительства в РК (СН РК и СП РК)",
        category: "Лекции",
        duration: "24:10",
        description: "Видеоразбор иерархии строительных норм Республики Казахстан. Как быстро ориентироваться в цифровых базах данных КазНИИСА.",
        embedCode: `<iframe src="https://www.youtube.com/embed/D2ozlG2EIaw?si=WIN8cVG2_2VSmDrP" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
    },
    {
        id: 3,
        title: "Оформление архитектурно-строительного чертежа по СПДС",
        category: "Графика",
        duration: "18:15",
        description: "Разбор типичных ошибок нормоконтроля: правила нанесения размеров, выносок многослойных стен и заполнения штампов спецификаций.",
        embedCode: `<iframe src="https://www.youtube.com/embed/27NBUALu2UQ?si=Ryb9TtWGYmbuIrS4" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
    }
];

const galleryData = [
    { title: "Жилой комплекс «Авангард»", tag: "3D Визуализация", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600" },
    { title: "Многофункциональный центр", tag: "BIM-Модель Revit", url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600" },
    { title: "План типового этажа офиса", tag: "Чертеж АР / Автокад", url: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=600" }
];

const resourcesData = [
    { name: "Autodesk Education", desc: "Студенческие лицензии Revit и AutoCAD.", link: "#" },
    { name: "Graphisoft Community", desc: "Ресурсы, библиотеки и учебные курсы ArchiCAD.", link: "#" },
    { name: "BIMobject", desc: "Бесплатная база качественных BIM-компонентов и семейств.", link: "#" },
    { name: "Строительный портал РК", desc: "Актуальные строительные нормы, СН и СП.", link: "#" }
];

// Генератор пула вопросов для тестов и экзаменов
function generateQuestionPool(count) {
    return Array.from({ length: count }, (_, idx) => ({
        id: idx + 1,
        question: `Тестовый вопрос №${idx + 1} по архитектурному проектированию и BIM-технологиям?`,
        variants: [
            `Правильный эталонный ответ (Вариант А) для вопроса №${idx + 1}`,
            `Альтернативный инженерный ответ (Вариант Б)`,
            `Ошибочное суждение (Вариант В)`,
            `Несоответствующий нормам регламент (Вариант Г)`
        ],
        correct: 0
    }));
}

// ==========================================
// 2. ДВИЖОК ПЕРЕКЛЮЧЕНИЯ СТРАНИЦ И ИНИЦИАЛИЗАЦИИ
// ==========================================

document.addEventListener("DOMContentLoaded", function() {
    AOS.init({ duration: 800, once: true });
    initLocalStorageProgress();
    renderMainDashboardCards();
    renderCurriculumTable();
    renderSidebars();
    renderMaterials();
    renderLibrary();
    renderVideos();
    renderGallery();
    
    // Загрузка дефолтных лекций и лабораторных
    loadLesson(1);
    loadLab(1);
    updateProgressDisplay();

    // Слежение за прокруткой для кнопки "Наверх"
    window.addEventListener("scroll", function() {
        const btn = document.getElementById("btnScrollTop");
        if (window.scrollY > 400) btn.classList.add("visible");
        else btn.classList.remove("visible");
    });
});

function switchPage(pageId) {
    document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active-section"));
    document.querySelectorAll(".navbar-nav .nav-link").forEach(link => link.classList.remove("active"));
    
    const targetSection = document.getElementById(`page-${pageId}`);
    if(targetSection) {
        targetSection.classList.add("active-section");
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Подсветка активной ссылки меню
    const menuLinks = document.querySelectorAll(".navbar-nav .nav-link");
    menuLinks.forEach(link => {
        if(link.getAttribute("onclick") && link.getAttribute("onclick").includes(`'${pageId}'`)) {
            link.classList.add("active");
        }
    });

    if(pageId === 'tests') { startMiniTest(1); }
    if(pageId === 'exam') { prepareExamLayout(); }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// 3. СИСТЕМА УЧЕТА ПРОГРЕССА СТУДЕНТА (LOCALSTORAGE)
// ==========================================

function initLocalStorageProgress() {
    if (!localStorage.getItem("cor_progress_lessons")) {
        localStorage.setItem("cor_progress_lessons", JSON.stringify(new Array(15).fill(false)));
    }
    if (!localStorage.getItem("cor_progress_labs")) {
        localStorage.setItem("cor_progress_labs", JSON.stringify(new Array(15).fill(false)));
    }
}

function toggleLessonComplete(index) {
    let progress = JSON.parse(localStorage.getItem("cor_progress_lessons"));
    progress[index] = !progress[index];
    localStorage.setItem("cor_progress_lessons", JSON.stringify(progress));
    updateProgressDisplay();
    renderSidebars();
}

function toggleLabComplete(index) {
    let progress = JSON.parse(localStorage.getItem("cor_progress_labs"));
    progress[index] = !progress[index];
    localStorage.setItem("cor_progress_labs", JSON.stringify(progress));
    updateProgressDisplay();
    renderSidebars();
}

function updateProgressDisplay() {
    const pLessons = JSON.parse(localStorage.getItem("cor_progress_lessons")) || [];
    const pLabs = JSON.parse(localStorage.getItem("cor_progress_labs")) || [];
    const doneLessons = pLessons.filter(Boolean).length;
    const doneLabs = pLabs.filter(Boolean).length;
    
    const totalItems = 30; // 15 уроков + 15 лаб
    const percent = Math.round(((doneLessons + doneLabs) / totalItems) * 100);
    
    const bar = document.getElementById("courseProgressBar");
    if(bar) bar.style.width = `${percent}%`;
}

// ==========================================
// 4. КОМПОНЕНТЫ РЕНДЕРИНГА ИНТЕРФЕЙСА
// ==========================================

function renderMainDashboardCards() {
    const grid = document.getElementById("mainCardsGrid");
    const modules = [
        { title: "Теоретические Уроки", count: "15 лекций", page: "lessons", icon: "fa-book-open", desc: "Мультимедийные лекционные материалы курса." },
        { title: "Лабораторные работы", count: "15 заданий", page: "labs", icon: "fa-laptop-code", desc: "Практические кейсы в Revit, AutoCAD, ArchiCAD." },
        { title: "Проверка знаний", count: "Мини-тесты", page: "lessons", icon: "fa-list-check", desc: "Экспресс-тестирование после каждой лекции." },
        { title: "Итоговая аттестация", count: "Экзамен", page: "exam", icon: "fa-graduation-cap", desc: "Комплексный экзаменационный тест и сертификат." },
        { title: "Нормативная база", count: "Методички", page: "materials", icon: "fa-file-invoice", desc: "Сборники ГОСТ, СН РК, требования ЕСКД и СПДС." },
        { title: "Цифровая библиотека", count: "Литература", page: "library", icon: "fa-boxes-stacked", desc: "Учебные пособия, каталоги и BIM-руководства." }
    ];

    grid.innerHTML = modules.map((m, idx) => `
        <div class="col-md-4" data-aos="fade-up" data-aos-delay="${idx*50}">
            <div class="glass-panel p-4 d-flex flex-column h-100 cursor-pointer" onclick="switchPage('${m.page}')">
                <div class="d-flex align-items-center justify-content-between mb-3">
                    <div class="p-3 bg-navy-light rounded text-gold"><i class="fa-solid ${m.icon} fs-3"></i></div>
                    <span class="badge bg-secondary text-dark text-uppercase font-monospace fs-7">${m.count}</span>
                </div>
                <h5 class="fw-bold text-navy mb-2">${m.title}</h5>
                <p class="text-muted small flex-grow-1">${m.desc}</p>
                <div class="text-gold fw-semibold mt-2 small">Открыть раздел <i class="fa-solid fa-chevron-right ms-1"></i></div>
            </div>
        </div>
    `).join('');
}

function renderCurriculumTable() {
    const tbody = document.getElementById("curriculumTableBody");
    
    tbody.innerHTML = curriculumData.map(c => {
        // Логика автоматического подбора цвета для каждого типа контроля
        let badgeClass = "bg-light text-dark border"; // По умолчанию
        let iconClass = "fa-clipboard-question";      // Дефолтная иконка
        
        const typeLower = c.type.toLowerCase();
        
        if (typeLower.includes("входной") || typeLower.includes("тестирование")) {
            badgeClass = "bg-navy text-white"; 
            iconClass = "fa-laptop-code";
        } else if (typeLower.includes("чертеж") || typeLower.includes("нормоконтроль")) {
            badgeClass = "bg-gold text-dark fw-semibold"; 
            iconClass = "fa-compass-drafting";
        } else if (typeLower.includes("защита") || typeLower.includes("предзащита")) {
            badgeClass = "bg-danger text-white fw-medium shadow-sm"; 
            iconClass = "fa-shield-halved";
        } else if (typeLower.includes("проект") || typeLower.includes("проверка модели")) {
            badgeClass = "bg-success text-white"; 
            iconClass = "fa-cubes";
        } else if (typeLower.includes("просмотр") || typeLower.includes("презентация")) {
            badgeClass = "bg-info text-dark border-0 text-white"; 
            iconClass = "fa-eye";
        }

        return `
            <tr class="align-middle">
                <td class="font-monospace fw-bold text-gold" style="font-size: 1.1rem; padding-left: 20px;">
                    ${c.id < 10 ? '0' + c.id : c.id}
                </td>
                <td class="fw-semibold text-navy" style="font-size: 0.95rem;">
                    ${c.title}
                </td>
                <td>
                    <!-- Четко видимый структурированный тег контроля с иконкой -->
                    <span class="badge ${badgeClass} px-3 py-2 d-inline-flex align-items-center gap-2 text-uppercase tracking-wider" style="font-size: 0.75rem; border-radius: 6px;">
                        <i class="fa-solid ${iconClass}"></i> ${c.type}
                    </span>
                </td>
                <td class="font-monospace text-end pe-4">
                    <span class="text-navy fw-medium">${c.hours.split('/')[0]}</span> 
                    <span class="text-muted">/</span> 
                    <span class="text-gold fw-bold">${c.hours.split('/')[1]} ч.</span>
                </td>
            </tr>
        `;
    }).join('');
}

function renderSidebars() {
    const pLessons = JSON.parse(localStorage.getItem("cor_progress_lessons")) || [];
    const pLabs = JSON.parse(localStorage.getItem("cor_progress_labs")) || [];

    const lMenu = document.getElementById("lessonsSidebarMenu");
    lMenu.innerHTML = lessonsData.map((l, idx) => `
        <button class="list-group-item list-group-item-action d-flex align-items-center justify-content-between py-3 border-0 border-bottom border-light glass-panel mb-2" onclick="loadLesson(${l.id})">
            <span class="small text-truncate pe-2"><i class="fa-solid fa-folder-open text-muted me-2"></i>${l.title}</span>
            <i class="fa-solid ${pLessons[idx] ? 'fa-circle-check text-success' : 'fa-circle-notch text-muted'}"></i>
        </button>
    `).join('');

    const labMenu = document.getElementById("labsSidebarMenu");
    labMenu.innerHTML = labsData.map((l, idx) => `
        <button class="list-group-item list-group-item-action d-flex align-items-center justify-content-between py-3 border-0 border-bottom border-light glass-panel mb-2" onclick="loadLab(${l.id})">
            <span class="small text-truncate pe-2"><i class="fa-solid fa-desktop text-muted me-2"></i>${l.title}</span>
            <i class="fa-solid ${pLabs[idx] ? 'fa-circle-check text-success' : 'fa-circle-notch text-muted'}"></i>
        </button>
    `).join('');
}

function loadLesson(id) {
    const lesson = lessonsData.find(l => l.id === id);
    const pLessons = JSON.parse(localStorage.getItem("cor_progress_lessons")) || [];
    const isDone = pLessons[id-1];

    const container = document.getElementById("lessonViewerContainer");
    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-start border-bottom border-gold pb-3 mb-4">
            <div>
                <span class="text-gold fw-bold text-uppercase font-monospace tracking-wider small">Электронная лекция</span>
                <h3 class="fw-bold text-navy m-0 mt-1">${lesson.title}</h3>
            </div>
            <button class="btn ${isDone ? 'btn-success' : 'btn-outline-secondary'} btn-sm fw-medium px-3" onclick="toggleLessonComplete(${id-1})">
                <i class="fa-solid fa-check me-1"></i> ${isDone ? 'Изучено' : 'Отметить изученным'}
            </button>
        </div>
        <div class="alert alert-info border-0 shadow-sm mb-4" style="background: rgba(26,54,93,0.05);">
            <h6 class="fw-bold text-navy m-0 mb-1"><i class="fa-solid fa-bullseye me-2 text-gold"></i>Цели учебного модуля:</h6>
            <p class="text-muted small m-0">${lesson.aim}</p>
        </div>
        <div class="lesson-rich-text mb-4 text-muted leading-relaxed">
            ${lesson.theory}
        </div>
        <div class="p-4 bg-light-muted rounded border-start border-gold mb-4">
            <h6 class="fw-bold text-navy mb-2"><i class="fa-solid fa-clipboard-check me-2 text-gold"></i>Резюме и выводы</h6>
            <p class="text-muted small m-0">${lesson.conclusion}</p>
        </div>
        <div class="d-flex justify-content-between mt-5">
            <button class="btn btn-navy border fw-medium px-4" onclick="switchPage('tests')"><i class="fa-solid fa-vial-circle-check me-2"></i>Пройти мини-тест</button>
            ${id < 15 ? `<button class="btn btn-gold fw-bold px-4" onclick="loadLesson(${id+1})">Следующий урок <i class="fa-solid fa-arrow-right ms-1"></i></button>` : ''}
        </div>
    `;
}

function loadLab(id) {
    const lab = labsData.find(l => l.id === id);
    const pLabs = JSON.parse(localStorage.getItem("cor_progress_labs")) || [];
    const isDone = pLabs[id-1];

    const container = document.getElementById("labViewerContainer");
    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-start border-bottom border-gold pb-3 mb-4">
            <div>
                <span class="badge bg-gold text-dark font-monospace text-uppercase mb-1">САПР / BIM Практикум</span>
                <h3 class="fw-bold text-navy m-0">${lab.title}</h3>
            </div>
            <button class="btn ${isDone ? 'btn-success' : 'btn-outline-secondary'} btn-sm fw-medium px-3" onclick="toggleLabComplete(${id-1})">
                <i class="fa-solid fa-check me-1"></i> ${isDone ? 'Выполнена' : 'Пометить выполненной'}
            </button>
        </div>
        
        <div class="row g-3 mb-4">
            <div class="col-sm-6"><div class="p-3 bg-light rounded border-start border-3 border-navy small"><strong>Программный комплекс:</strong> ${lab.software}</div></div>
            <div class="col-sm-6"><div class="p-3 bg-light rounded border-start border-3 border-navy small"><strong>Оборудование:</strong> ${lab.equipment}</div></div>
        </div>

        <h5 class="fw-bold text-navy mb-3">Порядок выполнения работы:</h5>
        <div class="p-3 border rounded mb-4 bg-white text-muted small">${lab.steps}</div>

        <h5 class="fw-bold text-navy mb-3">Исходные параметры и инд. задание:</h5>
        <p class="text-muted small">${lab.data}</p>
        <div class="p-3 bg-warning-light border-start border-gold rounded text-muted small mb-4">${lab.individual}</div>

        <h5 class="fw-bold text-navy mb-3">Контрольные вопросы для защиты:</h5>
        <div class="text-muted small mb-4">${lab.questions}</div>

        <div class="p-3 bg-light rounded border">
            <h6 class="fw-bold text-navy mb-2"><i class="fa-solid fa-chart-simple text-gold me-2"></i>Критерии оценки результатов:</h6>
            <p class="text-muted small m-0">${lab.criteria}</p>
        </div>
    `;
}

function renderMaterials() {
    const container = document.getElementById("materialsGridContainer");
    container.innerHTML = materialsData.map(m => `
        <div class="col-md-6" data-aos="zoom-in">
            <div class="glass-panel p-4 h-100 border-start border-4 border-gold">
                <div class="d-flex align-items-center mb-3">
                    <i class="fa-solid ${m.icon} fs-4 text-gold me-3"></i>
                    <h5 class="fw-bold text-navy m-0">${m.title}</h5>
                </div>
                <p class="text-muted small m-0">${m.desc}</p>
                <hr class="my-3 opacity-10">
                <button class="btn btn-link text-gold p-0 fw-medium small text-decoration-none">Скачать регламент (PDF) <i class="fa-solid fa-download ms-1"></i></button>
            </div>
        </div>
    `).join('');
}

function renderLibrary() {
    const container = document.getElementById("libraryGridContainer");
    container.innerHTML = libraryData.map(b => `
        <div class="col-md-3 col-sm-6">
            <div class="glass-panel p-4 h-100 d-flex flex-column text-center">
                <div class="mb-3 text-navy opacity-50"><i class="fa-solid fa-book-bookmark display-4"></i></div>
                <span class="badge bg-navy text-white mx-auto mb-2 small fw-normal">${b.type}</span>
                <h6 class="fw-bold text-navy mb-2 flex-grow-1" style="font-size:0.95rem;">${b.title}</h6>
                <p class="text-muted small font-italic mb-3">${b.author}</p>
                <button class="btn btn-outline-gold btn-sm w-100 py-2">Читать онлайн</button>
            </div>
        </div>
    `).join('');
}

function renderVideos() {
    const container = document.getElementById("videosGridContainer");
    container.innerHTML = videosData.map(v => `
        <div class="col-md-6">
            <div class="glass-panel p-3 h-100">
                <div class="video-wrapper-responsive mb-3">
                    <iframe src="https://www.youtube.com/embed/${v.id}" title="${v.title}" frameborder="0" allowfullscreen></iframe>
                </div>
                <span class="badge bg-gold text-dark mb-2 font-monospace text-uppercase fs-8">${v.soft}</span>
                <h6 class="fw-bold text-navy m-0">${v.title}</h6>
            </div>
        </div>
    `).join('');
}

function renderGallery() {
    const container = document.getElementById("galleryGridContainer");
    container.innerHTML = galleryData.map(g => `
        <div class="col">
            <div class="gallery-img-card shadow-sm">
                <img src="${g.url}" alt="${g.title}">
                <div class="gallery-card-overlay">
                    <span class="badge bg-gold text-dark mb-1 font-monospace text-uppercase">${g.tag}</span>
                    <h6 class="fw-bold m-0 text-white">${g.title}</h6>
                </div>
            </div>
        </div>
    `).join('');
}

// ==========================================
// 5. ИНТЕРАКТИВНЫЕ МОДУЛИ ТЕСТИРОВАНИЯ И ЭКЗАМЕНА
// ==========================================

let activeQuestions = [];
let currentQuestionIndex = 0;
let studentAnswers = [];
let testMode = 'mini'; // 'mini' или 'exam'
let examTimer = null;
let examTimeLeft = 3600; // 60 минут для итогового экзамена

function startMiniTest(lessonId) {
    testMode = 'mini';
    activeQuestions = generateQuestionPool(10); // Генерация 10 вопросов
    currentQuestionIndex = 0;
    studentAnswers = new Array(activeQuestions.length).fill(null);
    renderTestQuestion();
}

function prepareExamLayout() {
    const container = document.getElementById("examEngineContainer");
    container.innerHTML = `
        <div class="text-center py-4">
            <i class="fa-solid fa-graduation-cap display-3 text-gold mb-3"></i>
            <h3 class="fw-bold text-navy">Итоговый комплексный экзамен</h3>
            <p class="text-muted max-w-600 mx-auto mb-4">Экзамен включает 50 комплексных вопросов по всему курсу «Архитектурное проектирование». На прохождение выделяется ровно 60 минут. Случайная генерация вопросов.</p>
            <div class="alert alert-warning border-0 small max-w-600 mx-auto mb-4">После успешной сдачи (более 70% верных ответов) система сгенерирует именной цифровой сертификат.</div>
            <button class="btn btn-gold btn-lg px-5 fw-bold" onclick="startFinalExam()">Запустить экзамен и таймер</button>
        </div>
    `;
}

function startFinalExam() {
    testMode = 'exam';
    activeQuestions = generateQuestionPool(50); // Генерация 50 вопросов
    currentQuestionIndex = 0;
    studentAnswers = new Array(activeQuestions.length).fill(null);
    examTimeLeft = 3600;
    
    // Сброс и запуск таймера
    if(examTimer) clearInterval(examTimer);
    examTimer = setInterval(() => {
        examTimeLeft--;
        if(examTimeLeft <= 0) {
            clearInterval(examTimer);
            evaluateTestResults();
        } else {
            updateExamTimerDisplay();
        }
    }, 1000);

    renderTestQuestion();
}

function updateExamTimerDisplay() {
    const timerBadge = document.getElementById("examTimerBadge");
    if(timerBadge) {
        const mins = Math.floor(examTimeLeft / 60);
        const secs = examTimeLeft % 60;
        timerBadge.innerText = `Оставшееся время: ${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
}

function renderTestQuestion() {
    const container = testMode === 'mini' ? document.getElementById("miniTestEngineContainer") : document.getElementById("examEngineContainer");
    const q = activeQuestions[currentQuestionIndex];
    
    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
            <div>
                <span class="badge bg-navy text-white text-uppercase tracking-wider font-monospace mb-1">${testMode === 'mini' ? 'Мини-тест модуля' : 'Итоговый контроль'}</span>
                <h4 class="fw-bold text-navy m-0">Вопрос ${currentQuestionIndex + 1} из ${activeQuestions.length}</h4>
            </div>
            ${testMode === 'exam' ? `<span class="badge bg-danger p-2 font-monospace fs-6" id="examTimerBadge">Оставшееся время: 60:00</span>` : ''}
        </div>
        
        <p class="fw-semibold text-navy fs-5 mb-4">${q.question}</p>
        
        <div class="d-flex flex-column gap-2 mb-4">
            ${q.variants.map((v, idx) => `
                <div class="answer-variant-wrapper p-3 px-4 d-flex align-items-center ${studentAnswers[currentQuestionIndex] === idx ? 'selected-answer' : ''}" onclick="selectTestAnswer(${idx})">
                    <span class="font-monospace fw-bold text-gold me-3">${String.fromCharCode(65 + idx)}.</span>
                    <span class="text-muted small">${v}</span>
                </div>
            `).join('')}
        </div>
        
        <div class="d-flex justify-content-between align-items-center mt-5">
            <button class="btn btn-outline-secondary px-4" onclick="navigateQuestion(-1)" ${currentQuestionIndex === 0 ? 'disabled' : ''}>Назад</button>
            ${currentQuestionIndex === activeQuestions.length - 1 
                ? `<button class="btn btn-success px-5 fw-bold" onclick="evaluateTestResults()">Завершить и проверить</button>` 
                : `<button class="btn btn-gold px-4" onclick="navigateQuestion(1)">Вперед</button>`}
        </div>
    `;
    if(testMode === 'exam') updateExamTimerDisplay();
}

function selectTestAnswer(variantIdx) {
    studentAnswers[currentQuestionIndex] = variantIdx;
    renderTestQuestion();
}

function navigateQuestion(direction) {
    currentQuestionIndex += direction;
    renderTestQuestion();
}

function evaluateTestResults() {
    if(testMode === 'exam' && examTimer) clearInterval(examTimer);
    
    let correctCount = 0;
    activeQuestions.forEach((q, idx) => {
        if(studentAnswers[idx] === q.correct) correctCount++;
    });
    
    const percentage = Math.round((correctCount / activeQuestions.length) * 100);
    const container = testMode === 'mini' ? document.getElementById("miniTestEngineContainer") : document.getElementById("examEngineContainer");
    
    let resultHTML = `
        <div class="text-center py-4">
            <i class="fa-solid ${percentage >= 70 ? 'fa-square-check text-success' : 'fa-triangle-exclamation text-warning'} display-3 mb-3"></i>
            <h3 class="fw-bold text-navy">Результаты тестирования</h3>
            <div class="display-4 font-monospace fw-bold my-3 text-gold">${percentage}%</div>
            <p class="text-muted mb-4">Правильных ответов: <strong>${correctCount}</strong> из <strong>${activeQuestions.length}</strong></p>
    `;

    if(percentage >= 70) {
        resultHTML += `<div class="alert alert-success border-0 max-w-600 mx-auto mb-4">Поздравляем! Модуль успешно освоен. Высокий уровень профессиональных компетенций.</div>`;
        if(testMode === 'exam') {
            resultHTML += `
                <div class="p-4 border border-gold bg-white rounded shadow-sm max-w-600 mx-auto mb-4 text-center">
                    <h5 class="fw-bold text-uppercase text-navy font-monospace tracking-widest mb-1">Сертификат компетенций</h5>
                    <small class="text-muted d-block mb-3">Подтвержден ЦОР Асылбекова А.Р.</small>
                    <p class="m-0 text-navy fw-medium fs-5">Студент курса «Архитектурное проектирование»</p>
                    <small class="text-muted">Продемонстрировал отличные знания нормативов СПДС, ГОСТ и BIM-технологий.</small>
                </div>
            `;
        }
    } else {
        resultHTML += `
            <div class="alert alert-danger border-0 max-w-600 mx-auto mb-4">Рекомендуется повторно изучить теоретический материал лекций и проработать графические узлы лабораторных работ.</div>
            <button class="btn btn-navy fw-medium px-4 mb-3" onclick="${testMode === 'mini' ? 'startMiniTest(1)' : 'startFinalExam()'}">Попробовать снова</button>
        `;
    }

    resultHTML += `<br><button class="btn btn-outline-secondary btn-sm px-4" onclick="switchPage('main')">Вернуться на Главную</button></div>`;
    container.innerHTML = resultHTML;
}

// ==========================================
// 6. ПОЛНОТЕКСТОВАЯ ГЛОБАЛЬНАЯ СИСТЕМА ПОИСКА
// ==========================================

function globalSearch() {
    const query = document.getElementById("globalSearchInput").value.toLowerCase();
    if(query.trim() === "") return;
    
    // Перенаправляем на Уроки для отображения результатов фильтрации
    switchPage('lessons');
    
    const matchedLessons = lessonsData.filter(l => l.title.toLowerCase().includes(query) || l.theory.toLowerCase().includes(query));
    const lMenu = document.getElementById("lessonsSidebarMenu");
    
    if(matchedLessons.length === 0) {
        lMenu.innerHTML = `<div class="text-muted p-3 small text-center">Ничего не найдено...</div>`;
    } else {
        lMenu.innerHTML = matchedLessons.map(l => `
            <button class="list-group-item list-group-item-action d-flex align-items-center justify-content-between py-3 border-0 border-bottom border-light glass-panel mb-2" onclick="loadLesson(${l.id})">
                <span class="small text-truncate pe-2 text-gold"><i class="fa-solid fa-magnifying-glass me-2"></i>${l.title}</span>
            </button>
        `).join('');
        loadLesson(matchedLessons[0].id);
    }
}