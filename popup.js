// popup.js
const toggleBtn = document.getElementById('toggleBtn');
const statusDot = document.getElementById('statusDot');

// Load the current state from storage (default to true)
chrome.storage.local.get(['prunerEnabled'], (result) => {
    let isEnabled = result.prunerEnabled !== false; 
    updateUI(isEnabled);

    // Listen for clicks
    toggleBtn.addEventListener('click', () => {
        isEnabled = !isEnabled;
        
        // Save the new state
        chrome.storage.local.set({ prunerEnabled: isEnabled });
        updateUI(isEnabled);

        // Send a message to the active tab
        chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
            if (tabs[0] && (tabs[0].url.includes("chatgpt.com") || tabs[0].url.includes("gemini.google.com"))) {
                // Modern Manifest V3 Promise handling
                chrome.tabs.sendMessage(tabs[0].id, {action: 'toggle', state: isEnabled})
                    .catch((error) => {
                        // This safely swallows the error and logs a friendly warning instead
                        console.warn("GPT Pruner: Refresh the ChatGPT page to connect the extension.");
                    });
            }
        });
    });
});

function updateUI(isEnabled) {
    if (isEnabled) {
        toggleBtn.textContent = "Disable Turbo";
        toggleBtn.classList.remove('off');
        statusDot.classList.remove('off');
    } else {
        toggleBtn.textContent = "Enable Turbo";
        toggleBtn.classList.add('off');
        statusDot.classList.add('off');
    }
}