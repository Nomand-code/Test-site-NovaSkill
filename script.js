document.addEventListener('DOMContentLoaded', () => {

    /* --- Данные по периодам (Блок 2) --- */
    const periodData = {
        june: {
            contacts: 92,
            hotLeads: 9,
            conversion: "9.8%",
            ratio: "1 к 10.2 в среднем",
            trendText: "↑ стабильный базовый поток",
            barWidth: "52%"
        },
        july: {
            contacts: 127,
            hotLeads: 14,
            conversion: "11.0%",
            ratio: "1 к 9.1 в среднем",
            trendText: "↑ рост конверсии в сезон",
            barWidth: "72%"
        },
        august: {
            contacts: 176,
            hotLeads: 18,
            conversion: "10.2%",
            ratio: "1 к 9.8 в среднем",
            trendText: "↑ пиковые показатели Q3",
            barWidth: "100%"
        }
    };

    const periodBtns = document.querySelectorAll('.period-btn');
    const kpiContacts = document.getElementById('kpiContacts');
    const kpiHotLeads = document.getElementById('kpiHotLeads');
    const kpiConversion = document.getElementById('kpiConversion');
    const kpiConversionRatio = document.getElementById('kpiConversionRatio');
    const kpiContactsTrend = document.getElementById('kpiContactsTrend');
    const chartGroups = document.querySelectorAll('.chart-bar-group');

    periodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const period = btn.getAttribute('data-period');
            
            // Активные классы кнопок
            periodBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Обновление данных
            const data = periodData[period];
            if (data) {
                kpiContacts.textContent = data.contacts;
                kpiHotLeads.textContent = data.hotLeads;
                kpiConversion.textContent = data.conversion;
                kpiConversionRatio.textContent = data.ratio;
                kpiContactsTrend.textContent = data.trendText;
            }

            // Обновление графика
            chartGroups.forEach(group => {
                if (group.getAttribute('data-target') === period) {
                    group.classList.add('active-bar');
                } else {
                    group.classList.remove('active-bar');
                }
            });
        });
    });


    /* --- Данные по воронке (Блок 4) --- */
    const funnelData = {
        warm: [
            { label: "Входящие тёплые контакты", count: 100, pct: "100%" },
            { label: "Начали диалог с менеджером", count: 64, pct: "64%" },
            { label: "Оформили заказ / внесли предоплату", count: 18, pct: "18%" },
            { label: "Полностью оплатили за 14 дней", count: 7, pct: "7%" }
        ],
        hot: [
            { label: "Горячие заявки (быстрый отклик)", count: 100, pct: "100%" },
            { label: "Начали диалог с менеджером", count: 82, pct: "82%" },
            { label: "Оформили заказ / внесли предоплату", count: 61, pct: "61%" },
            { label: "Полностью оплатили за 14 дней", count: 43, pct: "43%" }
        ]
    };

    const funnelSwitcher = document.getElementById('funnelSwitcher');
    const funnelBtns = funnelSwitcher.querySelectorAll('.funnel-btn');
    const funnelContainer = document.getElementById('funnelContainer');

    function renderFunnel(type) {
        const steps = funnelData[type];
        funnelContainer.innerHTML = '';
        
        steps.forEach((step, index) => {
            const stepEl = document.createElement('div');
            stepEl.className = 'funnel-step';
            
            // Расчёт ширины фона полосы воронки
            const bgWidth = step.pct;
            
            stepEl.innerHTML = `
                <div class="funnel-step-bg" style="width: ${bgWidth};"></div>
                <div class="funnel-label">${index + 1}. ${step.label}</div>
                <div class="funnel-numbers">
                    <span class="funnel-count">${step.count} чел.</span>
                    <span class="funnel-pct">${step.pct}</span>
                </div>
            `;
            funnelContainer.appendChild(stepEl);
        });
    }

    funnelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            funnelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const type = btn.getAttribute('data-funnel');
            renderFunnel(type);
        });
    });

    // Первичный рендер воронки
    renderFunnel('warm');


    /* --- Симулятор смены / Калькулятор штата (Блок 5) --- */
    const managerSlider = document.getElementById('managerSlider');
    const sliderValueNum = document.getElementById('sliderValueNum');
    const simLoadVal = document.getElementById('simLoadVal');
    const simCoverageVal = document.getElementById('simCoverageVal');
    const simStatusBadge = document.getElementById('simStatusBadge');
    const simStatusText = document.getElementById('simStatusText');

    const totalWorkHours = 48; // Требуемые полезные часы в день

    function updateSimulator(val) {
        const managers = parseInt(val);
        sliderValueNum.textContent = managers;

        // 1) Полезная нагрузка на 1 менеджера в день = 48 / managers
        const loadPerManager = (totalWorkHours / managers).toFixed(2);
        simLoadVal.textContent = `${loadPerManager} ч / день`;

        // 2) Покрытие потребности
        const coverage = Math.round((managers / 7) * 100);

        simCoverageVal.textContent = `${coverage}%`;

        // 3) Статус и цвет
        // < 7: Дефицит (красный)
        // 7 - 8: Баланс (зеленый)
        // >= 9: Резерв (синий)
        let statusDotClass = 'green';
        let statusText = 'Баланс (норма ~6–7 ч/смену, штат справляется)';

        if (managers < 7) {
            statusDotClass = 'red';
            statusText = 'Дефицит (перегруз > 7 ч/смену, рост времени ответа)';
        } else if (managers >= 9) {
            statusDotClass = 'blue';
            statusText = 'Резерв (запас прочности под вечерние пики и отпуска)';
        }

        simStatusBadge.innerHTML = `
            <span class="status-dot ${statusDotClass}"></span>
            <span id="simStatusText">${statusText}</span>
        `;
    }

    managerSlider.addEventListener('input', (e) => {
        updateSimulator(e.target.value);
    });

    // Инициализация симулятора
    updateSimulator(managerSlider.value);


    /* --- Управление модальным окном --- */
    const recommendationModal = document.getElementById('recommendationModal');
    const openModalBtnTop = document.getElementById('openModalBtnTop');
    const openModalBtnHero = document.getElementById('openModalBtnHero');
    const openModalBtnFooter = document.getElementById('openModalBtnFooter');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const closeModalBtnFooterInner = document.getElementById('closeModalBtnFooterInner');

    function openModal() {
        recommendationModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        recommendationModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    [openModalBtnTop, openModalBtnHero, openModalBtnFooter].forEach(btn => {
        if (btn) btn.addEventListener('click', openModal);
    });

    [closeModalBtn, closeModalBtnFooterInner].forEach(btn => {
        if (btn) btn.addEventListener('click', closeModal);
    });

    recommendationModal.addEventListener('click', (e) => {
        if (e.target === recommendationModal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && recommendationModal.classList.contains('active')) {
            closeModal();
        }
    });

});
