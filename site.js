/**
 * 公共站点组件：顶部导航 + 页脚
 * 各页面只保留占位元素（#site-nav / #site-footer）并在 #site-nav 后引入本文件。
 * 修改导航链接、页脚、技术白皮书地址时，只需编辑本文件并上传。
 */
(function () {
    'use strict';

    // 当前页面文件名；通过 "/" 或以 "/" 结尾访问时视为 index.html
    var page = location.pathname.split('/').pop() || 'index.html';

    // 技术白皮书（文件名含中文与空格，浏览器请求前需 URL 编码）
    var PAPER_URL = '%E7%A5%9E%E7%BB%8F-%E7%AC%A6%E5%8F%B7%20EDA%20%E8%AE%BE%E8%AE%A1%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F.pptx';
    var PAPER_NAME = '神经-符号 EDA 设计操作系统.pptx';

    var NAV_LINKS = [
        { href: 'index.html', text: '首页' },
        { href: 'pde.html', text: '元模型PDE' },
        { href: 'ai.html', text: '跨层共优化' },
        { href: 'manufacturing.html', text: '3DIC解决方案' },
        { href: 'scenes.html', text: '场景分类' },
        { href: 'features.html', text: '核心特色' },
        { href: 'simulation.html', text: '仿真与模拟' },
        { href: 'products.html', text: '产品矩阵' }
    ];

    function navLink(item) {
        var active = item.href === page ? ' class="active"' : '';
        return '<a href="' + item.href + '" target="_blank" rel="noopener"' + active + '>' + item.text + '</a>';
    }

    function renderNav() {
        var nav = document.getElementById('site-nav');
        if (!nav) return;

        var contactActive = page === 'contact.html' ? ' class="active"' : '';
        nav.innerHTML =
            '<div class="nav-inner">' +
                '<div class="nav-logo">REXYN</div>' +
                '<div class="nav-center">' + NAV_LINKS.map(navLink).join('') + '</div>' +
                '<div class="nav-right">' +
                    '<a href="' + PAPER_URL + '" target="_blank" rel="noopener" download="' + PAPER_NAME + '">技术白皮书</a>' +
                    '<a href="contact.html" target="_blank" rel="noopener"' + contactActive + '>联系顾问</a>' +
                '</div>' +
            '</div>';
    }

    function renderFooter() {
        var footer = document.getElementById('site-footer');
        if (!footer) return;

        footer.innerHTML =
            '<div class="footer-inner">' +
                '<div class="footer-links">' +
                    '<a href="index.html" target="_blank" rel="noopener">Rexyn © 2025</a>' +
                    '<a href="#" target="_blank" rel="noopener">隐私政策</a>' +
                    '<a href="#" target="_blank" rel="noopener">服务条款</a>' +
                    '<a href="contact.html" target="_blank" rel="noopener">联系我们</a>' +
                    '<a href="#" target="_blank" rel="noopener">加入我们</a>' +
                '</div>' +
                '<div class="footer-copy">工业软件严谨承诺 · 元模型PDE原创技术</div>' +
            '</div>';
    }

    renderNav();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderFooter);
    } else {
        renderFooter();
    }
})();
