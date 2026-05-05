/* ============================================
   ACS - ARMORY COMMAND SYSTEM
   Shared JavaScript - Navigation & Interactivity
   ============================================ */

// ---- Navigation Map ----
const ACS_NAV = {
    'DASHBOARD': 'acs_dashboard.html',
    'INVENTORY': 'weapon_inventory.html',
    'AMMUNITION': 'amunition_management.html',
    'ISSUE / ASSIGN': 'issue.html',
    'RETURNS': 'returns.html',
    'ALERTS': 'alert.html',
    'AUDIT LOGS': 'audit.html',
    'REPORTS': 'reports.html',
    'USER MANAGEMENT': 'user_management.html',
    'SETTINGS': 'acs_dashboard.html',
    'LOGOUT': 'login.html'
};

// ---- Sidebar items definition ----
const ACS_SIDEBAR_ITEMS = [
    { label: 'DASHBOARD',       icon: 'dashboard',     href: 'acs_dashboard.html' },
    { label: 'INVENTORY',       icon: 'swords',        href: 'weapon_inventory.html' },
    { label: 'AMMUNITION',      icon: 'explosion',     href: 'amunition_management.html' },
    { label: 'ISSUE / ASSIGN',  icon: 'output',        href: 'issue.html' },
    { label: 'RETURNS',         icon: 'input',         href: 'returns.html' },
    { label: 'ALERTS',          icon: 'notifications', href: 'alert.html' },
    { label: 'AUDIT LOGS',      icon: 'assignment',    href: 'audit.html' },
    { label: 'REPORTS',         icon: 'trending_up',   href: 'reports.html' },
    { label: 'USER MANAGEMENT', icon: 'group',         href: 'user_management.html' },
];

// ---- Detect current page ----
function getCurrentPage() {
    const path = window.location.pathname.replace(/\\/g, '/');
    const file = path.split('/').pop() || '';
    return file;
}

// ---- Inject canonical header ----
function renderHeader() {
    const isLogin = getCurrentPage().includes('login');
    if (isLogin) return;
    const header = document.querySelector('header');
    if (!header) return;
    const user = sessionStorage.getItem('acs_user') || 'SGT. SHARMA';
    const initials = user.split(/[\s.]+/).filter(w => w.length > 1).map(w => w[0]).join('').substring(0, 2).toUpperCase() || 'JS';
    header.className = 'fixed top-0 w-full h-[48px] z-50 bg-[#0d1117] border-b border-[#30363d] flex justify-between items-center px-5';
    header.innerHTML = `
        <div class="flex items-center gap-3 cursor-pointer" onclick="window.location.href='acs_dashboard.html'">
            <span class="material-symbols-outlined text-[22px] text-[#aac7ff]" style="font-variation-settings:'FILL' 1;">shield</span>
            <span class="font-['Inter'] font-bold text-[15px] uppercase tracking-[0.12em] text-[#f0f6fc]">ACS</span>
            <span class="hidden sm:inline font-['Inter'] font-medium text-[13px] uppercase tracking-[0.08em] text-[#8b949e]">Armory Command System</span>
        </div>
        <div class="flex items-center gap-5">
            <div class="acs-live-clock text-[10px] font-['JetBrains_Mono'] text-[#8b949e] tracking-wider hidden md:block" data-live-clock></div>
            <div class="relative" id="acs-header-bell">
                <span class="material-symbols-outlined text-[20px] text-[#8b949e] hover:text-[#aac7ff] cursor-pointer transition-colors">notifications</span>
                <span class="absolute -top-1 -right-1 w-[7px] h-[7px] bg-[#F85149] rounded-full border border-[#0d1117]"></span>
            </div>
            <div class="flex items-center gap-2.5 py-1 px-3 bg-[#161b22] border border-[#30363d] cursor-default">
                <div class="w-[26px] h-[26px] rounded-full bg-[#1f6feb] flex items-center justify-center text-[10px] font-bold text-white font-['JetBrains_Mono']">${initials}</div>
                <span class="font-['JetBrains_Mono'] text-[11px] text-[#aac7ff] tracking-wider">${user.toUpperCase()}</span>
            </div>
        </div>
    `;
}

// ---- Inject canonical sidebar ----
function renderSidebar() {
    const isLogin = getCurrentPage().includes('login');
    if (isLogin) return;
    const currentFile = getCurrentPage();
    // Find or create the sidebar
    let sidebar = document.querySelector('aside') || document.querySelector('nav.fixed');
    if (!sidebar) return;
    // Replace with a consistent aside element
    const newSidebar = document.createElement('aside');
    newSidebar.className = 'fixed left-0 top-[48px] h-[calc(100vh-48px)] w-[220px] z-40 bg-[#111518] border-r border-[#30363d] flex flex-col pt-5 pb-6';
    // Build nav items
    let navHTML = '';
    ACS_SIDEBAR_ITEMS.forEach(item => {
        const isActive = currentFile === item.href;
        if (isActive) {
            navHTML += `<a class="bg-[#1f6feb] text-white border-l-[3px] border-[#58a6ff] flex items-center gap-3 px-4 py-[9px] font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.08em] font-bold transition-all" href="${item.href}">
                <span class="material-symbols-outlined text-[18px]" style="font-variation-settings:'FILL' 1;">${item.icon}</span>${item.label}</a>`;
        } else {
            navHTML += `<a class="text-[#8b949e] hover:text-white hover:bg-[#1c2128] flex items-center gap-3 px-4 py-[9px] font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.08em] transition-all" href="${item.href}">
                <span class="material-symbols-outlined text-[18px]">${item.icon}</span>${item.label}</a>`;
        }
    });

    newSidebar.innerHTML = `
        <div class="px-5 mb-5">
            <div class="text-[10px] font-['JetBrains_Mono'] uppercase tracking-[0.15em] text-[#8b949e]">System Nav</div>
            <div class="text-[9px] font-['JetBrains_Mono'] text-[#414753] mt-0.5">v2.4.1 · UNCLASSIFIED</div>
        </div>
        <nav class="flex-1 flex flex-col gap-[2px] overflow-y-auto px-1">${navHTML}</nav>
        <div class="mt-auto border-t border-[#30363d]/40 pt-4 px-1 flex flex-col gap-[2px]">
            <a class="text-[#8b949e] hover:text-white hover:bg-[#1c2128] flex items-center gap-3 px-4 py-[9px] font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.08em] transition-all" href="#">
                <span class="material-symbols-outlined text-[18px]">settings</span>SETTINGS</a>
            <a class="text-[#8b949e] hover:text-[#F85149] hover:bg-[#1c2128] flex items-center gap-3 px-4 py-[9px] font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.08em] transition-all" href="login.html" id="acs-logout-link">
                <span class="material-symbols-outlined text-[18px]">logout</span>LOGOUT</a>
        </div>
    `;
    sidebar.replaceWith(newSidebar);
}

// ---- Toast Notification System ----
function initToastContainer() {
    if (!document.getElementById('acs-toast-container')) {
        const c = document.createElement('div');
        c.id = 'acs-toast-container';
        document.body.appendChild(c);
    }
}

function showToast(message, type = 'info', duration = 3500) {
    initToastContainer();
    const container = document.getElementById('acs-toast-container');
    const toast = document.createElement('div');
    toast.className = `acs-toast toast-${type}`;
    const icons = { success: 'check_circle', error: 'error', warning: 'warning', info: 'info' };
    const colors = { success: '#2EA043', error: '#F85149', warning: '#D29922', info: '#aac7ff' };
    toast.innerHTML = `
        <span class="material-symbols-outlined" style="color:${colors[type]};font-size:18px;">${icons[type]}</span>
        <span style="flex:1;">${message}</span>
        <span class="material-symbols-outlined" style="cursor:pointer;font-size:14px;color:#8b949e;" onclick="this.parentElement.classList.add('toast-exit');setTimeout(()=>this.parentElement.remove(),300)">close</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ---- Live Clock ----
function initLiveClock() {
    const clockEls = document.querySelectorAll('.acs-live-clock, [data-live-clock]');
    if (clockEls.length === 0) return;
    function update() {
        const now = new Date();
        const utc = now.toISOString().replace('T', ' ').substring(0, 19) + ' ZULU';
        clockEls.forEach(el => el.textContent = utc);
    }
    update();
    setInterval(update, 1000);
}

// ---- Uptime Counter ----
function initUptimeCounter() {
    const el = document.querySelector('[data-uptime]');
    if (!el) return;
    let seconds = 511929; // starting seed
    function fmt(s) {
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const sec = s % 60;
        return `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    }
    function tick() { el.textContent = fmt(seconds++); }
    tick();
    setInterval(tick, 1000);
}

// ---- Wire up sidebar navigation ----
function wireNavigation() {
    // Sidebar links
    document.querySelectorAll('nav a, aside a, aside nav a').forEach(link => {
        const label = link.textContent.trim().toUpperCase().replace(/\s+/g, ' ');
        Object.keys(ACS_NAV).forEach(key => {
            if (label.includes(key) && label.length < key.length + 30) {
                // Always set the correct href (overrides any href="#")
                link.setAttribute('href', ACS_NAV[key]);
                if (!link.dataset.navWired) {
                    link.dataset.navWired = 'true';
                    link.addEventListener('click', function(e) {
                        if (key === 'LOGOUT') {
                            e.preventDefault();
                            showConfirmModal('CONFIRM LOGOUT', 'Are you sure you want to terminate your session? All unsaved operations will be lost.', () => {
                                sessionStorage.setItem('acs_logout', 'true');
                                window.location.href = 'login.html';
                            });
                        }
                    });
                }
            }
        });
    });
    // Top nav logo click -> dashboard
    document.querySelectorAll('header span, header div').forEach(el => {
        if (el.textContent.includes('ACS ARMORY COMMAND SYSTEM') && el.closest('a') === null) {
            el.style.cursor = 'pointer';
            el.addEventListener('click', () => { window.location.href = 'acs_dashboard.html'; });
        }
    });
}

// ---- Notification Dropdown ----
function initNotifications() {
    const wrapper = document.getElementById('acs-header-bell');
    if (!wrapper) return;
    wrapper.style.cursor = 'pointer';
    wrapper.style.position = 'relative';

    const alerts = [
        { type: 'critical', icon: 'report', title: 'OVERDUE RETURN', desc: 'M4A1 #SN-2847 — CPL. VERMA — 3 days overdue', time: '14 min ago' },
        { type: 'warning', icon: 'warning', title: 'LOW AMMO: 5.56mm NATO', desc: 'Stock below minimum threshold (120 rds)', time: '1 hr ago' },
        { type: 'info', icon: 'info', title: 'DAILY REPORT READY', desc: 'Automated inventory reconciliation complete', time: '3 hrs ago' },
        { type: 'safe', icon: 'check_circle', title: 'WEAPON RETURNED', desc: 'M249 SAW #SN-0041 returned by LT. JACKSON', time: '4 hrs ago' }
    ];
    const colors = { critical: '#F85149', warning: '#D29922', info: '#aac7ff', safe: '#2EA043' };

    let dropdown = null;
    wrapper.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dropdown) { dropdown.remove(); dropdown = null; return; }
        dropdown = document.createElement('div');
        dropdown.className = 'acs-notif-dropdown';
        dropdown.innerHTML = `
            <div style="padding:12px 16px;border-bottom:1px solid #30363d;display:flex;justify-content:space-between;align-items:center;">
                <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#f0f6fc;text-transform:uppercase;letter-spacing:0.08em;">Notifications</span>
                <span style="background:#F85149;color:white;font-size:9px;font-weight:700;padding:2px 6px;font-family:'JetBrains Mono',monospace;">${alerts.length} NEW</span>
            </div>
            ${alerts.map(a => `
                <div style="padding:12px 16px;border-bottom:1px solid #30363d20;display:flex;gap:10px;cursor:pointer;transition:background 0.15s;" onmouseover="this.style.background='#1c2128'" onmouseout="this.style.background='transparent'">
                    <span class="material-symbols-outlined" style="color:${colors[a.type]};font-size:16px;margin-top:2px;">${a.icon}</span>
                    <div style="flex:1;">
                        <div style="font-size:12px;font-weight:600;color:#f0f6fc;">${a.title}</div>
                        <div style="font-size:11px;color:#8b949e;margin-top:2px;font-family:'JetBrains Mono',monospace;">${a.desc}</div>
                    </div>
                    <span style="font-size:9px;color:#8b949e;font-family:'JetBrains Mono',monospace;white-space:nowrap;">${a.time}</span>
                </div>
            `).join('')}
            <div style="padding:10px;text-align:center;">
                <a href="alert.html" style="font-size:10px;color:#aac7ff;font-family:'JetBrains Mono',monospace;text-transform:uppercase;letter-spacing:0.1em;text-decoration:none;">VIEW ALL ALERTS →</a>
            </div>
        `;
        wrapper.appendChild(dropdown);
    });
    document.addEventListener('click', () => { if (dropdown) { dropdown.remove(); dropdown = null; } });
}

// ---- Confirm Modal ----
function showConfirmModal(title, message, onConfirm) {
    const overlay = document.createElement('div');
    overlay.className = 'acs-modal-overlay';
    overlay.innerHTML = `
        <div class="acs-modal">
            <div style="padding:20px 24px;border-bottom:1px solid #30363d;display:flex;align-items:center;gap:12px;">
                <span class="material-symbols-outlined" style="color:#D29922;font-size:24px;">warning</span>
                <h2 style="font-family:'Inter',sans-serif;font-size:16px;font-weight:700;color:#f0f6fc;text-transform:uppercase;letter-spacing:0.05em;">${title}</h2>
            </div>
            <div style="padding:24px;font-size:13px;color:#c1c6d6;font-family:'Inter',sans-serif;line-height:1.6;">${message}</div>
            <div style="padding:16px 24px;border-top:1px solid #30363d;display:flex;justify-content:flex-end;gap:8px;">
                <button id="acs-modal-cancel" style="padding:8px 20px;background:#262a31;border:1px solid #414753;color:#dfe2eb;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;cursor:pointer;font-family:'JetBrains Mono',monospace;">CANCEL</button>
                <button id="acs-modal-confirm" style="padding:8px 20px;background:#1f6feb;border:none;color:white;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;cursor:pointer;font-family:'JetBrains Mono',monospace;">CONFIRM</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('#acs-modal-cancel').addEventListener('click', () => {
        overlay.classList.add('modal-exit');
        overlay.querySelector('.acs-modal').classList.add('modal-exit');
        setTimeout(() => overlay.remove(), 250);
    });
    overlay.querySelector('#acs-modal-confirm').addEventListener('click', () => {
        overlay.remove();
        if (onConfirm) onConfirm();
    });
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.add('modal-exit');
            setTimeout(() => overlay.remove(), 250);
        }
    });
}

// ---- Success Modal ----
function showSuccessModal(title, details, onDone) {
    const overlay = document.createElement('div');
    overlay.className = 'acs-modal-overlay';
    overlay.innerHTML = `
        <div class="acs-modal" style="text-align:center;padding:40px 32px;">
            <div class="acs-confirm-check" style="margin:0 auto 20px;">
                <span class="material-symbols-outlined" style="color:#2EA043;font-size:36px;font-variation-settings:'FILL' 1;">check_circle</span>
            </div>
            <h2 style="font-size:20px;font-weight:700;color:white;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:8px;">${title}</h2>
            <p style="font-size:12px;color:#8b949e;font-family:'JetBrains Mono',monospace;margin-bottom:24px;">${details}</p>
            <button id="acs-success-ok" style="padding:10px 40px;background:#1f6feb;border:none;color:white;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;cursor:pointer;font-family:'JetBrains Mono',monospace;">OK</button>
        </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('#acs-success-ok').addEventListener('click', () => {
        overlay.remove();
        if (onDone) onDone();
    });
}

// ---- Wire interactive buttons ----
function wireButtons() {
    // All buttons with action text
    document.querySelectorAll('button').forEach(btn => {
        const txt = btn.textContent.trim().toUpperCase();
        if (btn.dataset.wired) return;
        btn.dataset.wired = 'true';

        if (txt.includes('ACKNOWLEDGE')) {
            btn.addEventListener('click', () => showToast('Alert acknowledged and logged.', 'success'));
        } else if (txt.includes('REORDER NOW') || txt.includes('REORDER')) {
            btn.addEventListener('click', () => showToast('Resupply request submitted to Quartermaster General.', 'success'));
        } else if (txt.includes('CONFIRM STOCK UPDATE')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showSuccessModal('STOCK UPDATED', 'Ammunition inventory has been adjusted. Transaction ID: TXN-' + Math.floor(Math.random()*99999), null);
            });
        } else if (txt.includes('CONFIRM ISSUE')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                // Show the hidden overlay if it exists
                const overlay = document.querySelector('.fixed.inset-0.z-\\[100\\]');
                if (overlay) {
                    overlay.classList.remove('hidden');
                    overlay.classList.add('flex');
                } else {
                    showSuccessModal('WEAPON ISSUED', 'Transaction broadcasted to central registry. Issue ID: ISS-' + new Date().toISOString().slice(0,10).replace(/-/g,'') + '-' + Math.floor(Math.random()*9999), null);
                }
            });
        } else if (txt.includes('ISSUE ANOTHER')) {
            btn.addEventListener('click', () => { window.location.reload(); });
        } else if (txt.includes('PRINT RECEIPT') || txt.includes('PRINT')) {
            btn.addEventListener('click', () => showToast('Print job sent to QM-PRINTER-01.', 'info'));
        } else if (txt.includes('EXPORT CSV') || txt.includes('EXPORT DATA')) {
            btn.addEventListener('click', () => showToast('Export initiated. File will download shortly.', 'info'));
        } else if (txt.includes('ADD WEAPON') || txt.includes('NEW BATCH')) {
            btn.addEventListener('click', () => showToast('Feature available in secured terminal only.', 'warning'));
        } else if (txt.includes('ESCALATE')) {
            btn.addEventListener('click', () => showToast('Alert escalated to commanding officer.', 'error'));
        } else if (txt.includes('LOCKDOWN')) {
            btn.addEventListener('click', () => {
                showConfirmModal('INITIATE LOCKDOWN', 'This will seal Sector C and trigger a security audit. Continue?', () => {
                    showToast('SECTOR C LOCKDOWN ACTIVATED.', 'error', 5000);
                });
            });
        } else if (txt.includes('CONTACT OFFICER')) {
            btn.addEventListener('click', () => showToast('Comm link initiated with assigned officer.', 'info'));
        } else if (txt.includes('DOWNLOAD')) {
            btn.addEventListener('click', () => showToast('Report download started.', 'info'));
        } else if (txt.includes('DISMISS')) {
            btn.addEventListener('click', function() {
                const alertRow = this.closest('.flex.items-center') || this.closest('[class*="border-l"]');
                if (alertRow) {
                    alertRow.style.transition = 'opacity 0.3s, transform 0.3s';
                    alertRow.style.opacity = '0';
                    alertRow.style.transform = 'translateX(40px)';
                    setTimeout(() => alertRow.remove(), 300);
                }
                showToast('Alert dismissed.', 'success');
            });
        } else if (txt.includes('SCHEDULE')) {
            btn.addEventListener('click', () => showToast('Maintenance scheduled. Added to service queue.', 'success'));
        } else if (txt.includes('VIEW ALL LOGS')) {
            btn.addEventListener('click', () => { window.location.href = 'audit.html'; });
        } else if (txt.includes('QUICK ISSUE') || btn.title === 'Quick Issue') {
            btn.addEventListener('click', () => { window.location.href = 'issue.html'; });
        } else if (txt.includes('DETAILS')) {
            btn.addEventListener('click', () => showToast('Opening detailed asset view...', 'info'));
        }
    });
}

// ---- Search functionality ----
function wireSearch() {
    document.querySelectorAll('input[placeholder*="SEARCH"]').forEach(input => {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const q = input.value.trim();
                if (q) {
                    showToast(`Searching for "${q}"... No backend connected.`, 'info');
                } else {
                    showToast('Enter a search query.', 'warning');
                }
            }
        });
    });
}

// ---- Stat card click handlers on dashboard ----
function wireStatCards() {
    const cards = document.querySelectorAll('[class*="border-t-2"]');
    cards.forEach(card => {
        card.style.cursor = 'pointer';
        card.style.transition = 'transform 0.15s ease, box-shadow 0.15s ease';
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-2px)';
            card.style.boxShadow = '0 8px 24px rgba(0,0,0,0.3)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.boxShadow = '';
        });
        const label = card.textContent.trim();
        card.addEventListener('click', () => {
            if (label.includes('TOTAL WEAPONS') || label.includes('AVAILABLE')) {
                window.location.href = 'weapon_inventory.html';
            } else if (label.includes('WEAPONS ISSUED')) {
                window.location.href = 'issue.html';
            } else if (label.includes('CRITICAL ALERTS')) {
                window.location.href = 'alert.html';
            }
        });
    });
}

// ---- Table row hover + click ----
function wireTableRows() {
    document.querySelectorAll('tbody tr').forEach(row => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;
            const cells = row.querySelectorAll('td');
            if (cells.length > 0) {
                const id = cells[0].textContent.trim();
                showToast(`Asset ${id} selected. Detail view loading...`, 'info');
            }
        });
    });
}

// ---- Filter tabs (alerts page) ----
function wireFilterTabs() {
    const tabs = document.querySelectorAll('button');
    const filterTabs = [];
    tabs.forEach(t => {
        const txt = t.textContent.trim();
        if (txt.match(/^(ALL|OVERDUE|LOW AMMO|SYSTEM)\s*\(\d+\)$/)) {
            filterTabs.push(t);
        }
    });
    if (filterTabs.length === 0) return;
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => {
                t.classList.remove('bg-[#161b22]', 'text-[#aac7ff]', 'border-b-2', 'border-[#aac7ff]');
                t.classList.add('text-[#8b949e]');
            });
            tab.classList.add('bg-[#161b22]', 'text-[#aac7ff]', 'border-b-2', 'border-[#aac7ff]');
            tab.classList.remove('text-[#8b949e]');
            showToast(`Filter applied: ${tab.textContent.trim()}`, 'info');
        });
    });
}

// ---- Password visibility toggle (login) ----
function wirePasswordToggle() {
    const toggle = document.querySelector('button span[data-icon="visibility"]');
    if (!toggle) return;
    const btn = toggle.closest('button');
    const input = document.getElementById('password');
    if (!btn || !input) return;
    btn.addEventListener('click', () => {
        if (input.type === 'password') {
            input.type = 'text';
            toggle.textContent = 'visibility_off';
        } else {
            input.type = 'password';
            toggle.textContent = 'visibility';
        }
    });
}

// ---- Login form handling ----
function wireLoginForm() {
    const form = document.querySelector('form');
    if (!form || !document.getElementById('username')) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value.trim();
        const pass = document.getElementById('password').value.trim();
        if (!user || !pass) {
            showToast('All fields are required.', 'error');
            return;
        }
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
            btn.innerHTML = '<span class="material-symbols-outlined animate-spin text-lg">progress_activity</span> AUTHENTICATING...';
            btn.disabled = true;
        }
        setTimeout(() => {
            sessionStorage.setItem('acs_user', user);
            sessionStorage.setItem('acs_logged_in', 'true');
            window.location.href = 'acs_dashboard.html';
        }, 1500);
    });
}

// ---- Login page session toast ----
function checkLoginStatus() {
    if (window.location.pathname.includes('login')) {
        if (sessionStorage.getItem('acs_logout') === 'true') {
            sessionStorage.removeItem('acs_logout');
            setTimeout(() => showToast('Session terminated. Please re-authenticate.', 'warning'), 500);
        }
    }
}

// ---- Edit buttons in ammunition table ----
function wireEditButtons() {
    document.querySelectorAll('span').forEach(span => {
        if (span.textContent.trim() === 'edit_square') {
            const btn = span.closest('button');
            if (btn && !btn.dataset.wired) {
                btn.dataset.wired = 'true';
                btn.addEventListener('click', () => {
                    const row = btn.closest('tr');
                    if (row) {
                        const name = row.querySelector('.text-sm.font-semibold')?.textContent || 'Unknown';
                        showToast(`Editing ${name}. Side panel activated.`, 'info');
                    }
                });
            }
        }
    });
}

// ---- More vert buttons in weapon inventory ----
function wireMoreButtons() {
    document.querySelectorAll('button').forEach(btn => {
        if (btn.textContent.trim() === 'more_vert' && !btn.dataset.wired) {
            btn.dataset.wired = 'true';
            btn.style.position = 'relative';
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                document.querySelectorAll('.acs-context-menu').forEach(m => m.remove());
                const menu = document.createElement('div');
                menu.className = 'acs-context-menu';
                menu.style.cssText = 'position:absolute;right:0;top:100%;background:#161b22;border:1px solid #30363d;z-index:100;min-width:160px;box-shadow:0 8px 24px rgba(0,0,0,0.4);';
                const items = [
                    { label: 'VIEW DETAILS', icon: 'visibility', action: () => showToast('Opening asset details...', 'info') },
                    { label: 'ISSUE WEAPON', icon: 'output', action: () => { window.location.href = 'issue.html'; } },
                    { label: 'MAINTENANCE', icon: 'build', action: () => showToast('Maintenance request logged.', 'warning') },
                    { label: 'AUDIT TRAIL', icon: 'assignment', action: () => { window.location.href = 'audit.html'; } }
                ];
                items.forEach(item => {
                    const div = document.createElement('div');
                    div.style.cssText = 'padding:8px 12px;display:flex;align-items:center;gap:8px;cursor:pointer;font-family:"JetBrains Mono",monospace;font-size:10px;color:#c9d1d9;text-transform:uppercase;letter-spacing:0.08em;transition:background 0.15s;';
                    div.innerHTML = `<span class="material-symbols-outlined" style="font-size:14px;color:#8b949e;">${item.icon}</span>${item.label}`;
                    div.addEventListener('mouseenter', () => div.style.background = '#1c2128');
                    div.addEventListener('mouseleave', () => div.style.background = 'transparent');
                    div.addEventListener('click', () => { menu.remove(); item.action(); });
                    menu.appendChild(div);
                });
                btn.parentElement.style.position = 'relative';
                btn.parentElement.appendChild(menu);
                setTimeout(() => document.addEventListener('click', () => menu.remove(), { once: true }), 10);
            });
        }
    });
}

// ---- Initialize everything ----
document.addEventListener('DOMContentLoaded', () => {
    // Inject canonical header & sidebar FIRST for consistency
    renderHeader();
    renderSidebar();

    // Attach logout confirmation to the injected logout link
    const logoutLink = document.getElementById('acs-logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            showConfirmModal('CONFIRM LOGOUT', 'Are you sure you want to terminate your session? All unsaved operations will be lost.', () => {
                sessionStorage.setItem('acs_logout', 'true');
                window.location.href = 'login.html';
            });
        });
    }

    wireButtons();
    wireSearch();
    wireStatCards();
    wireTableRows();
    wireFilterTabs();
    wirePasswordToggle();
    wireLoginForm();
    wireEditButtons();
    wireMoreButtons();
    initNotifications();
    initLiveClock();
    initUptimeCounter();
    checkLoginStatus();

    // Show welcome toast on dashboard
    if (window.location.pathname.includes('dashboard')) {
        const user = sessionStorage.getItem('acs_user') || 'OPERATOR';
        setTimeout(() => showToast(`Welcome back, ${user.toUpperCase()}. System nominal.`, 'success'), 600);
    }
});
