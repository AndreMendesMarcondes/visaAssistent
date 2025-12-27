function showTooltip(anchorBtn, parent, text) {
    const existing = document.getElementById('helper-extension-tooltip');
    if (existing) existing.remove();

    const tooltip = document.createElement('div');
    tooltip.id = 'helper-extension-tooltip';
    tooltip.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:start; margin-bottom:8px;">
            <strong style="color:#ffcb05; white-space:nowrap; margin-right:10px;">Assistant Tip</strong>
            <button id="close-tooltip" style="background:none; border:none; color:white; cursor:pointer; font-size:18px; line-height:1; padding:0;">&times;</button>
        </div>
        <p style="margin:0; font-size:13px; line-height:1.4; overflow-wrap:break-word; word-break:break-word;">${text}</p>
    `;

    const btnRect = anchorBtn.getBoundingClientRect();
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    Object.assign(tooltip.style, {
        position: 'absolute',
        backgroundColor: '#002868',
        color: 'white',
        padding: '12px',
        borderRadius: '8px',
        zIndex: '2147483647',
        width: '240px',
        boxShadow: '0px 4px 15px rgba(0,0,0,0.5)',
        border: '1px solid #ffffff',
        pointerEvents: 'auto',
        left: (btnRect.right + scrollLeft + 20) + 'px',
        top: (btnRect.top + scrollTop + (btnRect.height / 2)) + 'px',
        transform: 'translateY(-50%)'
    });

    document.body.appendChild(tooltip);

    document.getElementById('close-tooltip').onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        tooltip.remove();
    };
}

function injectHelpButtons() {
    listaAjudas.forEach(item => {
        let targetElement = document.getElementById(item.id);
        let container = null;

        if (targetElement) {
            if (targetElement.tagName.toLowerCase() === 'input' || targetElement.tagName.toLowerCase() === 'select') {
                container = targetElement.parentElement;
            } else {
                container = targetElement;
            }
        } else {
            container = document.querySelector('.' + item.id);
        }
        
        if (container && !container.querySelector('.extension-help-btn')) {
            container.style.display = 'flex';
            container.style.alignItems = 'center';
            container.style.flexWrap = 'nowrap';

            const btn = document.createElement('button');
            btn.className = 'extension-help-btn';
            btn.innerText = 'A';
            
            Object.assign(btn.style, {
                marginLeft: '10px',
                backgroundColor: '#002868',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                minWidth: '24px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '14px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                flexShrink: '0',
                zIndex: '1'
            });

            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                showTooltip(btn, container, item.texto);
            });

            container.appendChild(btn);
        }
    });
}

if (document.readyState === 'complete') {
    injectHelpButtons();
} else {
    window.addEventListener('load', injectHelpButtons);
}

const observer = new MutationObserver(() => {
    injectHelpButtons();
});

observer.observe(document.body, { childList: true, subtree: true });