chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'openSidePanel') {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs.length > 0) {
                const activeTab = tabs[0];
                chrome.sidePanel.open({ tabId: activeTab.id, windowId: activeTab.windowId });
            } else {

            }
        });
    }
});