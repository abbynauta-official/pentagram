/**
 * GENERADOR Y EXPORTADOR DE PLANTILLAS DE PARTITURA Y TABLATURA
 * Soporta tamaños Carta (Letter) y Oficio (Legal), exportación a PDF, PNG, JPG e impresión nativa.
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- ESTADO DE LA APLICACIÓN ---
    const state = {
        paperSize: 'carta', // 'carta' (Letter) | 'oficio' (Legal/Folio)
        systemsCount: 3,
        measuresPerSystem: 6,
        showTabLabel: true,
        showMeasureNumbers: true,
        title: '',
        subtitle: 'Título de la Pieza / Compositor'
    };

    // --- ELEMENTOS DEL DOM ---
    const paperSizeSelect = document.getElementById('paperSizeSelect');
    const systemsCountVal = document.getElementById('systemsCountVal');
    const btnDecreaseSystems = document.getElementById('btnDecreaseSystems');
    const btnIncreaseSystems = document.getElementById('btnIncreaseSystems');
    const measuresSelect = document.getElementById('measuresSelect');
    const chkTabLabel = document.getElementById('chkTabLabel');
    const chkMeasureNumbers = document.getElementById('chkMeasureNumbers');
    const inputTitle = document.getElementById('inputTitle');
    const inputSubtitle = document.getElementById('inputSubtitle');
    
    // Elementos de la Hoja
    const musicSheet = document.getElementById('musicSheet');
    const sheetTitle = document.getElementById('sheetTitle');
    const sheetSubtitle = document.getElementById('sheetSubtitle');
    const systemsContainer = document.getElementById('systemsContainer');
    const dimensionTag = document.getElementById('dimensionTag');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    // Botones de descarga
    const btnExportPdf = document.getElementById('btnExportPdf');
    const btnExportPng = document.getElementById('btnExportPng');
    const btnExportJpg = document.getElementById('btnExportJpg');
    const btnPrint = document.getElementById('btnPrint');

    // --- DIMENSIONES SEGÚN TAMAÑO ---
    const paperSpecs = {
        carta: {
            name: 'Carta (Letter)',
            dims: '215.9 × 279.4 mm (8.5 × 11 in)',
            defaultSystems: 3,
            pdfFormat: 'letter',
            pdfWidth: 215.9,
            pdfHeight: 279.4
        },
        oficio: {
            name: 'Oficio (Legal / Folio)',
            dims: '215.9 × 340.0 mm (8.5 × 13.4 in)',
            defaultSystems: 4,
            pdfFormat: [215.9, 340.0],
            pdfWidth: 215.9,
            pdfHeight: 340.0
        }
    };

    // --- RENDERIZADO DE LA HOJA ---
    function renderSheet() {
        // Actualizar atributos de tamaño
        musicSheet.setAttribute('data-size', state.paperSize);
        dimensionTag.textContent = paperSpecs[state.paperSize].dims;

        // Actualizar textos
        sheetTitle.innerText = state.title;
        sheetSubtitle.innerText = state.subtitle || 'Título de la Pieza / Compositor';

        // Sincronizar inputs
        inputTitle.value = state.title;
        inputSubtitle.value = state.subtitle;
        systemsCountVal.textContent = state.systemsCount;
        paperSizeSelect.value = state.paperSize;
        measuresSelect.value = state.measuresPerSystem;
        chkTabLabel.checked = state.showTabLabel;
        chkMeasureNumbers.checked = state.showMeasureNumbers;

        // Limpiar y regenerar sistemas
        systemsContainer.innerHTML = '';

        let currentMeasureNumber = 1;

        for (let i = 0; i < state.systemsCount; i++) {
            const sistemaEl = document.createElement('div');
            sistemaEl.className = 'sistema';

            // 1. Pentagrama
            const pentagramaEl = document.createElement('div');
            pentagramaEl.className = 'pentagrama';

            if (state.showMeasureNumbers) {
                const numCompasEl = document.createElement('div');
                numCompasEl.className = 'numero-compas';
                numCompasEl.textContent = currentMeasureNumber;
                pentagramaEl.appendChild(numCompasEl);
            }

            const compasesPentagrama = document.createElement('div');
            compasesPentagrama.className = 'compases-container lineas-5';
            for (let m = 0; m < state.measuresPerSystem; m++) {
                const compas = document.createElement('div');
                compas.className = 'compas';
                compasesPentagrama.appendChild(compas);
            }
            pentagramaEl.appendChild(compasesPentagrama);
            sistemaEl.appendChild(pentagramaEl);

            // 2. Tablatura
            const tablaturaEl = document.createElement('div');
            tablaturaEl.className = 'tablatura';

            if (state.showTabLabel) {
                const tabLabelEl = document.createElement('div');
                tabLabelEl.className = 'tab-label';
                tabLabelEl.innerHTML = 'T<br>A<br>B';
                tablaturaEl.appendChild(tabLabelEl);
            }

            const compasesTablatura = document.createElement('div');
            compasesTablatura.className = 'compases-container lineas-6';
            for (let m = 0; m < state.measuresPerSystem; m++) {
                const compas = document.createElement('div');
                compas.className = 'compas';
                compasesTablatura.appendChild(compas);
            }
            tablaturaEl.appendChild(compasesTablatura);
            sistemaEl.appendChild(tablaturaEl);

            systemsContainer.appendChild(sistemaEl);

            // Avanzar número de compás para el siguiente sistema
            currentMeasureNumber += parseInt(state.measuresPerSystem, 10);
        }

        // Actualizar regla de CSS @page dinámicamente para impresión nativa
        updatePageStyle(state.paperSize);
    }

    function updatePageStyle(size) {
        let styleTag = document.getElementById('dynamic-page-style');
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.id = 'dynamic-page-style';
            document.head.appendChild(styleTag);
        }
        
        if (size === 'oficio') {
            styleTag.innerHTML = `@page { size: 215.9mm 340mm portrait; margin: 0; }`;
        } else {
            styleTag.innerHTML = `@page { size: letter portrait; margin: 0; }`;
        }
    }

    // --- NOTIFICACIONES TOAST ---
    let toastTimeout;
    function showToast(message, isSuccess = false, duration = 3000) {
        clearTimeout(toastTimeout);
        toastMessage.textContent = message;
        
        const spinner = toast.querySelector('.toast-spinner');
        if (spinner) {
            spinner.style.display = isSuccess ? 'none' : 'block';
        }

        toast.classList.add('show');

        if (duration > 0) {
            toastTimeout = setTimeout(() => {
                toast.classList.remove('show');
            }, duration);
        }
    }

    function hideToast() {
        toast.classList.remove('show');
    }

    // --- EVENT LISTENERS DE CONTROLES ---
    paperSizeSelect.addEventListener('change', (e) => {
        state.paperSize = e.target.value;
        // Ajustar sistemas recomendados al cambiar formato
        state.systemsCount = paperSpecs[state.paperSize].defaultSystems;
        renderSheet();
    });

    btnDecreaseSystems.addEventListener('click', () => {
        if (state.systemsCount > 1) {
            state.systemsCount--;
            renderSheet();
        }
    });

    btnIncreaseSystems.addEventListener('click', () => {
        if (state.systemsCount < 8) {
            state.systemsCount++;
            renderSheet();
        }
    });

    measuresSelect.addEventListener('change', (e) => {
        state.measuresPerSystem = parseInt(e.target.value, 10);
        renderSheet();
    });

    chkTabLabel.addEventListener('change', (e) => {
        state.showTabLabel = e.target.checked;
        renderSheet();
    });

    chkMeasureNumbers.addEventListener('change', (e) => {
        state.showMeasureNumbers = e.target.checked;
        renderSheet();
    });

    // Edición de títulos (Panel lateral)
    inputTitle.addEventListener('input', (e) => {
        state.title = e.target.value;
        sheetTitle.innerText = state.title;
    });

    inputSubtitle.addEventListener('input', (e) => {
        state.subtitle = e.target.value;
        sheetSubtitle.innerText = state.subtitle || 'Título de la Pieza / Compositor';
    });

    // Edición in-place directamente en la hoja
    sheetTitle.addEventListener('input', (e) => {
        state.title = e.target.innerText;
        inputTitle.value = state.title;
    });

    sheetSubtitle.addEventListener('input', (e) => {
        state.subtitle = e.target.innerText;
        inputSubtitle.value = state.subtitle;
    });

    // --- FUNCIONES DE EXPORTACIÓN ---

    // 1. Obtener nombre de archivo limpio
    function getCleanFileName(ext) {
        const base = state.title.trim() 
            ? state.title.trim().replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase() 
            : 'plantilla_partitura_tablatura';
        const size = state.paperSize;
        return `${base}_${size}.${ext}`;
    }

    // 2. Exportar a PDF
    async function exportToPDF() {
        showToast('Generando documento PDF de alta calidad...', false, 0);

        try {
            const spec = paperSpecs[state.paperSize];
            const opt = {
                margin: 0,
                filename: getCleanFileName('pdf'),
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { 
                    scale: 3, 
                    useCORS: true, 
                    logging: false,
                    letterRendering: true,
                    backgroundColor: '#ffffff'
                },
                jsPDF: { 
                    unit: 'mm', 
                    format: spec.pdfFormat, 
                    orientation: 'portrait',
                    compress: true 
                }
            };

            // Asegurar que html2pdf procese el elemento
            await html2pdf().set(opt).from(musicSheet).save();
            showToast('¡PDF descargado con éxito!', true, 3000);
        } catch (err) {
            console.error('Error al generar PDF:', err);
            showToast('Error al exportar PDF. Intenta imprimir como PDF.', true, 4000);
        }
    }

    // 3. Exportar a PNG
    async function exportToPNG() {
        showToast('Generando imagen PNG en alta resolución (300 DPI)...', false, 0);

        try {
            const canvas = await html2canvas(musicSheet, {
                scale: 3,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff'
            });

            const link = document.createElement('a');
            link.download = getCleanFileName('png');
            link.href = canvas.toDataURL('image/png');
            link.click();
            showToast('¡PNG descargado con éxito!', true, 3000);
        } catch (err) {
            console.error('Error al generar PNG:', err);
            showToast('Error al generar la imagen PNG.', true, 4000);
        }
    }

    // 4. Exportar a JPG
    async function exportToJPG() {
        showToast('Generando imagen JPG optimizada...', false, 0);

        try {
            const canvas = await html2canvas(musicSheet, {
                scale: 3,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff'
            });

            const link = document.createElement('a');
            link.download = getCleanFileName('jpg');
            link.href = canvas.toDataURL('image/jpeg', 0.95);
            link.click();
            showToast('¡JPG descargado con éxito!', true, 3000);
        } catch (err) {
            console.error('Error al generar JPG:', err);
            showToast('Error al generar la imagen JPG.', true, 4000);
        }
    }

    // 5. Impresión Nativa del Navegador
    function printSheet() {
        window.print();
    }

    // Asignar eventos a los botones de exportación
    btnExportPdf.addEventListener('click', exportToPDF);
    btnExportPng.addEventListener('click', exportToPNG);
    btnExportJpg.addEventListener('click', exportToJPG);
    btnPrint.addEventListener('click', printSheet);

    // Inicializar la hoja con la configuración por defecto
    renderSheet();
});
