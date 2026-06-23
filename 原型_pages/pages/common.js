// ===== Public JS: Sidebar Rendering + Utilities =====

// SVG Icon Constants
const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    question: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>',
    support: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
};

// Graduation cap logo SVG (white fill, for use on dark/blue backgrounds)
const GRAD_CAP = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4L2 9.5 12 14l10-4.5L12 4z" fill="white" opacity="0.95"/><path d="M5 11.5v5c0 1.5 3.13 3 7 3s7-1.5 7-3v-5l-7 3.5-7-3.5z" fill="white" opacity="0.7"/><path d="M20 10v7" stroke="white" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/><circle cx="20" cy="17.5" r="1" fill="white" opacity="0.6"/></svg>';

/**
 * Render sidebar
 * @param {string} current - current page identifier
 *   Student: 'index' | 'qa-list' | 'feedback' | 'profile'
 *   Admin: 'admin-index' | 'admin-knowledge' | 'admin-users' | 'admin-review' | 'admin-settings'
 * @param {object} opts - options
 * @param {string} opts.basePath - base path prefix, defaults to '../../'
 */
function renderSidebar(current, opts = {}) {
    const isAdmin = current.startsWith('admin-');
    const prefix = opts.basePath !== undefined ? opts.basePath : '../../';

    const studentNav = [
        { id: 'index', label: '智能问答', icon: ICONS.home, href: 'pages/user/index.html' },
        { id: 'qa-list', label: '热门问答', icon: ICONS.chat, href: 'pages/user/qa-list.html' },
        { id: 'feedback', label: '评价反馈', icon: ICONS.question, href: 'pages/user/feedback.html' },
        { id: 'profile', label: '个人中心', icon: ICONS.user, href: 'pages/user/profile.html' },
    ];

    const adminNav = [
        { id: 'admin-index', label: '数据看板', icon: ICONS.dashboard, href: 'pages/admin/index.html' },
        { id: 'admin-knowledge', label: '知识库管理', icon: ICONS.database, href: 'pages/admin/knowledge.html' },
        { id: 'admin-users', label: '用户管理', icon: ICONS.users, href: 'pages/admin/users.html' },
        { id: 'admin-review', label: '内容审核', icon: ICONS.shield, href: 'pages/admin/review.html' },
        { id: 'admin-settings', label: '系统设置', icon: ICONS.settings, href: 'pages/admin/settings.html' },
    ];

    const nav = isAdmin ? adminNav : studentNav;
    const brandTitle = isAdmin ? '管理后台' : '校务问答机器人';
    const brandSub = isAdmin ? '后台管理' : '智能服务助手';

    let html = `
        <aside class="sidebar ${isAdmin ? 'admin-sidebar' : ''}">
            <div class="sidebar-brand">
                <div class="logo">${isAdmin ? 'M' : GRAD_CAP}</div>
                <div class="brand-text">
                    <h1>${brandTitle}</h1>
                    <p>${brandSub}</p>
                </div>
            </div>
    `;

    if (!isAdmin) {
        html += `
            <button class="new-chat-btn" onclick="window.location.href='${prefix}pages/user/index.html'">
                ${ICONS.plus}
                新建对话
            </button>
        `;
    }

    html += '<ul class="sidebar-nav">';

    if (!isAdmin) {
        html += '<li class="nav-label">导航</li>';
    }

    for (const item of nav) {
        const activeClass = item.id === current ? ' class="active"' : '';
        const href = prefix + item.href;
        html += `
            <li><a href="${href}"${activeClass}>
                ${item.icon}
                ${item.label}
            </a></li>
        `;
    }

    html += '</ul>';

    html += '<div class="sidebar-footer">';
    if (isAdmin) {
        html += `
            <a href="../login.html">
                ${ICONS.back}
                返回前台
            </a>
        `;
    } else {
        html += `
            <a href="#">
                ${ICONS.support}
                客服支持
            </a>
            <a href="../login.html">
                ${ICONS.logout}
                退出登录
            </a>
        `;
    }
    html += '</div></aside>';

    const app = document.querySelector('.app');
    if (app) {
        app.insertAdjacentHTML('afterbegin', html);
    }
}

/**
 * Render topbar
 * @param {string} title - page title
 * @param {object} opts
 * @param {boolean} opts.showStatus - show online status
 * @param {string} opts.rightHtml - custom right-side HTML
 */
function renderTopbar(title, opts = {}) {
    const showStatus = opts.showStatus !== false;
    const rightHtml = opts.rightHtml || `
        <button title="通知">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
        </button>
        <div class="avatar">管</div>
    `;

    const statusHtml = showStatus
        ? '<span class="status-text"><span class="status-dot"></span> 在线</span>'
        : '';

    const html = `
        <header class="topbar">
            <div class="topbar-left">
                <h2>${title}</h2>
                ${statusHtml}
            </div>
            <div class="topbar-right">
                ${rightHtml}
            </div>
        </header>
    `;

    const app = document.querySelector('.app');
    const main = app ? app.querySelector('.main') : document.querySelector('.main');
    if (main) {
        main.insertAdjacentHTML('afterbegin', html);
    }
}

/**
 * Show Toast notification
 */
function showToast(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

/**
 * Initialize scroll-triggered stagger animations
 * Uses IntersectionObserver to add .visible class to .stagger-item elements
 */
function initScrollAnimations() {
    const items = document.querySelectorAll('.stagger-item:not(.visible)');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    items.forEach(el => observer.observe(el));
}
