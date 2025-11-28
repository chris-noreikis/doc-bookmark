chrome.runtime.onInstalled.addListener((details) => {
    console.log('Extension installed:', details.reason);
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log("=============> message: ", message);
    if (message.action === 'ping') {
        sendResponse({ reply: 'pong' });
    }
    return true; // Keep the message channel open for async response
});