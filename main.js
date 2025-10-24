// SwiftLink - One-Click Work.ink Bypass
// Personal use only

(function() {
    'use strict';

    // Prevent multiple instances
    if (window.swiftlinkActive) return;
    window.swiftlinkActive = true;

    // Create UI
    function createUI() {
        // Remove existing UI if present
        const existing = document.getElementById('swiftlink-ui');
        if (existing) existing.remove();

        const ui = document.createElement('div');
        ui.id = 'swiftlink-ui';
        ui.innerHTML = `
            <div class="sl-container">
                <div class="sl-header">
                    <div class="sl-logo">
                        <svg class="sl-logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                        </svg>
                        <span class="sl-title">SWIFTLINK</span>
                    </div>
                    <button class="sl-btn-close" title="Close">×</button>
                </div>
                
                <div class="sl-content">
                    <div class="sl-status">
                        <div class="sl-spinner"></div>
                        <span class="sl-status-text">Analyzing page...</span>
                    </div>

                    <button class="sl-action-btn" id="sl-bypass-btn">
                        <svg class="sl-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                        </svg>
                        <span>Bypass & Continue</span>
                    </button>

                    <div class="sl-progress">
                        <div class="sl-progress-bar" id="sl-progress"></div>
                    </div>
                </div>

                <div class="sl-footer">
                    <span class="sl-version">v1.0</span>
                    <span class="sl-brand">SwiftLink</span>
                </div>
            </div>
        `;

        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            #swiftlink-ui {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 999999;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                animation: slideIn 0.3s ease-out;
            }

            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translate(-50%, -40%);
                }
                to {
                    opacity: 1;
                    transform: translate(-50%, -50%);
                }
            }

            .sl-container {
                width: 400px;
                background: #000000;
                border-radius: 16px;
                box-shadow: 0 20px 60px rgba(255, 255, 255, 0.1);
                overflow: hidden;
                border: 2px solid #ffffff;
            }

            .sl-header {
                background: #ffffff;
                padding: 20px 24px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .sl-logo {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .sl-logo-icon {
                width: 24px;
                height: 24px;
                color: #000000;
            }

            .sl-title {
                color: #000000;
                font-size: 18px;
                font-weight: 900;
                letter-spacing: 1px;
            }

            .sl-btn-close {
                width: 32px;
                height: 32px;
                border-radius: 8px;
                border: 2px solid #000000;
                background: #ffffff;
                color: #000000;
                font-size: 24px;
                cursor: pointer;
                transition: all 0.2s;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
            }

            .sl-btn-close:hover {
                background: #000000;
                color: #ffffff;
                transform: rotate(90deg);
            }

            .sl-content {
                padding: 32px 24px;
            }

            .sl-status {
                display: flex;
                align-items: center;
                gap: 16px;
                padding: 20px;
                background: #ffffff;
                border-radius: 12px;
                margin-bottom: 24px;
                border: 2px solid #000000;
            }

            .sl-spinner {
                width: 20px;
                height: 20px;
                border: 3px solid #e5e5e5;
                border-top: 3px solid #000000;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }

            .sl-spinner.success {
                border: 3px solid #000000;
                border-top: 3px solid #000000;
                animation: none;
                position: relative;
            }

            .sl-spinner.success::after {
                content: "✓";
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                color: #000000;
                font-size: 14px;
                font-weight: bold;
            }

            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }

            .sl-status-text {
                color: #000000;
                font-size: 14px;
                font-weight: 600;
                flex: 1;
            }

            .sl-action-btn {
                width: 100%;
                padding: 18px;
                background: #ffffff;
                border: 3px solid #000000;
                border-radius: 12px;
                color: #000000;
                font-size: 16px;
                font-weight: 900;
                cursor: pointer;
                transition: all 0.3s;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 12px;
                margin-bottom: 20px;
                text-transform: uppercase;
                letter-spacing: 1px;
            }

            .sl-action-btn:hover:not(:disabled) {
                background: #000000;
                color: #ffffff;
                transform: translateY(-2px);
                box-shadow: 0 8px 20px rgba(255, 255, 255, 0.2);
            }

            .sl-action-btn:active:not(:disabled) {
                transform: translateY(0);
            }

            .sl-action-btn:disabled {
                opacity: 0.3;
                cursor: not-allowed;
            }

            .sl-btn-icon {
                width: 20px;
                height: 20px;
            }

            .sl-progress {
                width: 100%;
                height: 8px;
                background: #1a1a1a;
                border-radius: 4px;
                overflow: hidden;
                border: 2px solid #ffffff;
            }

            .sl-progress-bar {
                height: 100%;
                background: #ffffff;
                width: 0%;
                transition: width 0.3s ease;
            }

            .sl-footer {
                padding: 16px 24px;
                background: #ffffff;
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-top: 2px solid #000000;
            }

            .sl-version,
            .sl-brand {
                color: #000000;
                font-size: 12px;
                font-weight: 700;
            }

            @keyframes pulse {
                0%, 100% {
                    transform: scale(1);
                }
                50% {
                    transform: scale(1.05);
                }
            }

            .sl-action-btn.ready {
                animation: pulse 2s infinite;
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(ui);

        // Setup event listeners
        setupEventListeners();
    }

    // Setup event listeners
    function setupEventListeners() {
        const bypassBtn = document.getElementById('sl-bypass-btn');
        const closeBtn = document.querySelector('.sl-btn-close');

        // Bypass button
        bypassBtn.addEventListener('click', () => {
            performBypass();
        });

        // Close button
        closeBtn.addEventListener('click', () => {
            const ui = document.getElementById('swiftlink-ui');
            if (ui) {
                ui.style.animation = 'slideOut 0.3s ease-out';
                setTimeout(() => {
                    ui.remove();
                    window.swiftlinkActive = false;
                }, 300);
            }
        });
    }

    // Update status
    function updateStatus(message, success = false) {
        const statusText = document.querySelector('.sl-status-text');
        const spinner = document.querySelector('.sl-spinner');
        
        if (statusText) statusText.textContent = message;
        if (spinner && success) {
            spinner.classList.add('success');
        }
    }

    // Update progress
    function updateProgress(percent) {
        const progressBar = document.getElementById('sl-progress');
        if (progressBar) {
            progressBar.style.width = percent + '%';
        }
    }

    // Find destination button
    function findDestinationButton() {
        const selectors = [
            'a[href*="get-link"]',
            'a[href*="destination"]',
            'button:contains("Get Link")',
            'a:contains("Get Link")',
            'button:contains("Continue")',
            'a:contains("Continue")',
            '#btn-main',
            '.btn-main',
            'a.btn-primary',
            'button.btn-primary'
        ];

        for (const selector of selectors) {
            const element = document.querySelector(selector);
            if (element && element.offsetParent !== null) {
                return element;
            }
        }

        // Check for any visible button/link with relevant text
        const allLinks = document.querySelectorAll('a, button');
        for (const link of allLinks) {
            const text = link.textContent.toLowerCase();
            if ((text.includes('get') || text.includes('continue') || text.includes('destination') || text.includes('link')) &&
                link.offsetParent !== null &&
                !text.includes('back')) {
                return link;
            }
        }

        return null;
    }

    // Perform bypass
    function performBypass() {
        const bypassBtn = document.getElementById('sl-bypass-btn');
        bypassBtn.disabled = true;
        
        updateStatus('Bypassing...', false);
        updateProgress(30);
        
        const button = findDestinationButton();
        if (button) {
            try {
                updateProgress(60);
                
                // Try to extract direct link
                const href = button.href || button.getAttribute('data-href') || button.getAttribute('onclick');
                
                if (href && (href.startsWith('http') || href.startsWith('/'))) {
                    updateStatus('Redirecting...', true);
                    updateProgress(90);
                    
                    setTimeout(() => {
                        updateProgress(100);
                        window.location.href = href;
                    }, 500);
                } else {
                    // Click the button
                    updateProgress(80);
                    button.click();
                    
                    setTimeout(() => {
                        updateStatus('Bypass complete!', true);
                        updateProgress(100);
                        
                        setTimeout(() => {
                            const ui = document.getElementById('swiftlink-ui');
                            if (ui) ui.remove();
                        }, 1500);
                    }, 800);
                }
            } catch (error) {
                updateStatus('Bypass failed!', false);
                updateProgress(0);
                bypassBtn.disabled = false;
            }
        } else {
            updateStatus('Button not found!', false);
            updateProgress(0);
            bypassBtn.disabled = false;
        }
    }

    // Auto-detect and enable button
    function autoDetect() {
        updateProgress(10);
        let attempts = 0;
        const maxAttempts = 20;

        const interval = setInterval(() => {
            attempts++;
            updateProgress(10 + (attempts * 3));

            const button = findDestinationButton();
            const bypassBtn = document.getElementById('sl-bypass-btn');

            if (button) {
                clearInterval(interval);
                updateStatus('Ready to bypass!', true);
                updateProgress(100);
                bypassBtn.disabled = false;
                bypassBtn.classList.add('ready');
                
                // Auto-click after 1 second
                setTimeout(() => {
                    if (window.swiftlinkActive) {
                        performBypass();
                    }
                }, 1000);
            } else if (attempts >= maxAttempts) {
                clearInterval(interval);
                updateStatus('Manual mode - Click to bypass', false);
                updateProgress(0);
                bypassBtn.disabled = false;
            }
        }, 500);
    }

    // Initialize
    function init() {
        createUI();
        updateStatus('Scanning page...', false);
        
        // Start auto-detection after a short delay
        setTimeout(() => {
            autoDetect();
        }, 500);
    }

    // Add slide out animation
    const slideOutStyle = document.createElement('style');
    slideOutStyle.textContent = `
        @keyframes slideOut {
            from {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
            to {
                opacity: 0;
                transform: translate(-50%, -60%);
            }
        }
    `;
    document.head.appendChild(slideOutStyle);

    // Wait for page to load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
