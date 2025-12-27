document.getElementById('btnPreencher').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // Envia um comando para o content.js
    chrome.tabs.sendMessage(tab.id, { action: "focar_localizacao" });
});