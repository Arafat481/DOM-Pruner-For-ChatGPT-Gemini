// content.js
console.log("🔥 GPT DOM Pruner (V3 - Interactive) loaded.");

const STYLE_ID = 'gpt-pruner-style';

function toggleNativeOptimization(enable) {
    let existingStyle = document.getElementById(STYLE_ID);
    
    if (enable) {
        if (!existingStyle) {
            const style = document.createElement('style');
            style.id = STYLE_ID;
            style.textContent = `
                div[data-message-author-role] {
                    content-visibility: auto;
                    contain-intrinsic-size: auto 100px; 
                }
            `;
            document.head.appendChild(style);
            console.log("✅ Native rendering optimizations ENABLED.");
        }
    } else {
        if (existingStyle) {
            existingStyle.remove();
            console.log("❌ Native rendering optimizations DISABLED.");
        }
    }
}

// 1. Check storage on initial load
chrome.storage.local.get(['prunerEnabled'], (result) => {
    const isEnabled = result.prunerEnabled !== false; 
    toggleNativeOptimization(isEnabled);
});

// 2. Listen for real-time toggles from the popup menu
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'toggle') {
        toggleNativeOptimization(request.state);
        sendResponse({status: "ok"});
    }
});