// script.js - 名侦探柯南网站交互脚本（修复剧场版滚动问题）

// 等待DOM完全加载
document.addEventListener('DOMContentLoaded', function() {
    // 初始化导航
    initNavigation();
    
    // 初始化页面切换
    initPageTransitions();
    
    // 初始化角色卡片交互
    initCharacterCards();
    
    // 初始化统计数据动画
    initStatsCounter();
    
    // 初始化剧场版滑块
    initMovieSlider();
    
    // 初始化返回顶部按钮
    initBackToTop();
    
    // 初始化主题切换
    initThemeToggle();
    
    // 页面加载动画
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
});

// 初始化导航
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    // 导航链接点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // 判断是否为外部页面链接（不以#开头）
            if (!href.startsWith('#')) {
                // 外部页面链接，不阻止默认行为，让浏览器正常跳转
                return; // 直接返回，不执行下面的代码
            }
            
            // 如果是内部锚点链接，阻止默认行为并处理
            e.preventDefault();
            
            // 获取目标页面ID
            const targetId = href.substring(1);
            
            // 切换页面
            switchPage(targetId);
            
            // 更新活动链接
            navLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
            
            // 在移动设备上关闭菜单
            if (window.innerWidth <= 992) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
    
    // 汉堡菜单点击事件
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // 点击logo返回首页
    document.querySelector('.logo').addEventListener('click', function(e) {
        e.preventDefault();
        switchPage('home');
        
        // 更新活动链接
        navLinks.forEach(item => item.classList.remove('active'));
        document.querySelector('a[href="#home"]').classList.add('active');
    });
}

// 切换页面
function switchPage(pageId) {
    const pages = document.querySelectorAll('.page');
    const targetPage = document.getElementById(pageId);
    
    // 隐藏所有页面
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    if (targetPage) {
        targetPage.classList.add('active');
        
        // 添加页面进入动画
        targetPage.style.animation = 'none';
        setTimeout(() => {
            targetPage.style.animation = 'fadeIn 0.5s ease';
        }, 10);
        
        // 滚动到页面顶部
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // 根据页面初始化特定功能
        if (pageId === 'characters') {
            initCharacterCards();
        } else if (pageId === 'movies') {
            // 重新初始化剧场版滑块
            setTimeout(() => {
                initMovieSlider();
            }, 100);
        }
    }
}

// 初始化角色卡片交互
function initCharacterCards() {
    const characterCards = document.querySelectorAll('.character-card');
    const modalOverlay = document.querySelector('.character-modal-overlay');
    const modalClose = document.querySelector('.modal-close');
    const characterDetails = document.querySelectorAll('.character-detail');
    
    // 角色卡片点击事件
    characterCards.forEach(card => {
        card.addEventListener('click', function() {
            const character = this.getAttribute('data-character');
            
            // 显示对应的角色详情
            showCharacterDetail(character);
        });
    });
    
    // 模态框关闭事件
    modalClose.addEventListener('click', function() {
        modalOverlay.classList.remove('active');
    });
    
    // 点击模态框背景关闭
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
    
    // 显示角色详情
    function showCharacterDetail(character) {
        // 隐藏所有角色详情
        characterDetails.forEach(detail => {
            detail.classList.remove('active');
        });
        
        // 显示对应的角色详情
        const detail = document.querySelector(`.character-detail[data-character="${character}"]`);
        if (detail) {
            detail.classList.add('active');
            
            // 显示模态框
            modalOverlay.classList.add('active');
            
            // 添加进入动画
            detail.style.animation = 'none';
            setTimeout(() => {
                detail.style.animation = 'fadeIn 0.5s ease';
            }, 10);
        }
    }
    
    // 页脚角色链接点击事件
    const footerCharacterLinks = document.querySelectorAll('a[data-character]');
    footerCharacterLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const character = this.getAttribute('data-character');
            
            // 切换到角色页面
            switchPage('characters');
            
            // 显示对应的角色详情
            setTimeout(() => {
                showCharacterDetail(character);
            }, 500);
        });
    });
}

// 初始化统计数据动画
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    // 创建Intersection Observer来检测元素是否在视口中
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const target = parseInt(statNumber.getAttribute('data-count'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    statNumber.textContent = Math.floor(current);
                }, 16);
                
                // 停止观察
                observer.unobserve(statNumber);
            }
        });
    }, { threshold: 0.5 });
    
    // 观察所有统计数字
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

// 初始化剧场版滑块 - 修复版
function initMovieSlider() {
    const sliderTrack = document.querySelector('.slider-track');
    const slides = document.querySelectorAll('.movie-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dotsContainer = document.querySelector('.slider-dots');
    const filterOptions = document.querySelectorAll('.filter-option');
    
    let currentSlide = 0;
    let autoSlideInterval;
    
    // 清除之前的点
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
    }
    
    // 创建指示点
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        if (dotsContainer) {
            dotsContainer.appendChild(dot);
        }
    });
    
    const dots = document.querySelectorAll('.dot');
    
    // 显示指定幻灯片
    function goToSlide(index) {
        // 确保索引在有效范围内
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        currentSlide = index;
        updateSlider();
    }
    
    // 更新滑块
    function updateSlider() {
        if (!sliderTrack) return;
        
        // 确保滑块轨道存在
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // 更新活动点
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
        
        // 更新活动幻灯片类
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
    }
    
    // 下一张幻灯片
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // 上一张幻灯片
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // 为按钮添加事件监听器
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    // 筛选选项点击事件
    if (filterOptions) {
        filterOptions.forEach(option => {
            option.addEventListener('click', function() {
                const year = this.getAttribute('data-year');
                
                // 更新活动筛选选项
                filterOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                
                // 筛选电影
                filterMovies(year);
            });
        });
    }
    
    // 筛选电影
    function filterMovies(year) {
        const movieCards = document.querySelectorAll('.movie-card');
        
        movieCards.forEach(card => {
            if (year === 'all') {
                card.style.display = 'block';
            } else {
                const cardYear = card.getAttribute('data-year');
                if (cardYear && cardYear.startsWith(year)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    }
    
    // 开始自动播放
    function startAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
        autoSlideInterval = setInterval(nextSlide, 5000);
    }
    
    // 停止自动播放
    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }
    
    // 鼠标悬停时停止自动播放
    if (sliderTrack) {
        sliderTrack.addEventListener('mouseenter', stopAutoSlide);
        sliderTrack.addEventListener('mouseleave', startAutoSlide);
    }
    
    // 开始自动播放
    startAutoSlide();
    
    // 生成电影网格
    generateMoviesGrid();
    
    // 确保滑块正确初始化
    updateSlider();
}

// 生成电影网格
function generateMoviesGrid() {
    const moviesGrid = document.querySelector('.movies-grid');
    
    if (!moviesGrid) return;
    
    
    
}

// 初始化返回顶部按钮
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    
    if (!backToTopBtn) return;
    
    // 滚动事件监听
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 初始化主题切换
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    
    if (!themeToggle) return;
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        // 更新图标
        const icon = this.querySelector('i');
        if (document.body.classList.contains('dark-theme')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
}

// 初始化页面切换效果
function initPageTransitions() {
    // 为页面切换添加动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .dark-theme {
            --primary-blue: #3B82F6;
            --secondary-blue: #60A5FA;
            --accent-blue: #38BDF8;
            --light-blue: #1E293B;
            --white: #0F172A;
            --off-white: #1E293B;
            --light-gray: #334155;
            --gray: #64748B;
            --dark-gray: #CBD5E1;
        }
        
        .dark-theme .main-nav {
            background-color: #1E293B;
        }
        
        .dark-theme .logo-main {
            color: #E2E8F0;
        }
        
        .dark-theme .nav-link {
            color: #CBD5E1;
        }
        
        .dark-theme .nav-link.active {
            color: #60A5FA;
            background: #334155;
        }
    `;
    document.head.appendChild(style);
}

// 修复滑动问题 - 添加触摸支持
function addTouchSupport() {
    const sliderTrack = document.querySelector('.slider-track');
    if (!sliderTrack) return;
    
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let isDragging = false;
    
    sliderTrack.addEventListener('touchstart', touchStart);
    sliderTrack.addEventListener('touchmove', touchMove);
    sliderTrack.addEventListener('touchend', touchEnd);
    
    sliderTrack.addEventListener('mousedown', mouseDown);
    sliderTrack.addEventListener('mousemove', mouseMove);
    sliderTrack.addEventListener('mouseup', mouseUp);
    sliderTrack.addEventListener('mouseleave', mouseLeave);
    
    function touchStart(event) {
        startX = event.touches[0].clientX;
        isDragging = true;
    }
    
    function touchMove(event) {
        if (!isDragging) return;
        event.preventDefault();
        const currentX = event.touches[0].clientX;
        const diff = currentX - startX;
        currentTranslate = prevTranslate + diff;
        sliderTrack.style.transform = `translateX(${currentTranslate}px)`;
    }
    
    function touchEnd() {
        isDragging = false;
        const movedBy = currentTranslate - prevTranslate;
        
        // 如果滑动距离足够大，切换幻灯片
        if (movedBy < -100) {
            nextSlide();
        } else if (movedBy > 100) {
            prevSlide();
        }
        
        // 重置位置
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        prevTranslate = -currentSlide * sliderTrack.offsetWidth;
        currentTranslate = prevTranslate;
    }
    
    function mouseDown(event) {
        startX = event.clientX;
        isDragging = true;
    }
    
    function mouseMove(event) {
        if (!isDragging) return;
        event.preventDefault();
        const currentX = event.clientX;
        const diff = currentX - startX;
        currentTranslate = prevTranslate + diff;
        sliderTrack.style.transform = `translateX(${currentTranslate}px)`;
    }
    
    function mouseUp() {
        isDragging = false;
        const movedBy = currentTranslate - prevTranslate;
        
        // 如果滑动距离足够大，切换幻灯片
        if (movedBy < -100) {
            nextSlide();
        } else if (movedBy > 100) {
            prevSlide();
        }
        
        // 重置位置
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        prevTranslate = -currentSlide * sliderTrack.offsetWidth;
        currentTranslate = prevTranslate;
    }
    
    function mouseLeave() {
        isDragging = false;
    }
}

// 页面加载完成后添加触摸支持
window.addEventListener('load', function() {
    setTimeout(addTouchSupport, 500);
});

// 重新定义nextSlide和prevSlide函数为全局函数
window.nextSlide = function() {
    const slides = document.querySelectorAll('.movie-slide');
    let currentSlide = parseInt(document.querySelector('.dot.active')?.dataset.index || 0);
    currentSlide = (currentSlide + 1) % slides.length;
    goToSlide(currentSlide);
};

window.prevSlide = function() {
    const slides = document.querySelectorAll('.movie-slide');
    let currentSlide = parseInt(document.querySelector('.dot.active')?.dataset.index || 0);
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(currentSlide);
};

// 重新定义goToSlide为全局函数
window.goToSlide = function(index) {
    const slides = document.querySelectorAll('.movie-slide');
    const dots = document.querySelectorAll('.dot');
    const sliderTrack = document.querySelector('.slider-track');
    
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    
    // 更新活动幻灯片
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    // 更新活动点
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        dot.dataset.index = i;
    });
    
    // 移动滑块
    if (sliderTrack) {
        sliderTrack.style.transform = `translateX(-${index * 100}%)`;
    }
};













// 视频弹窗功能（支持B站嵌入）
// 视频弹窗功能（支持自动转换B站地址）
function initVideoModal() {
    const modal = document.getElementById('video-modal');
    const videoContainer = document.getElementById('video-container');
    const closeBtn = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modal-title');
    const videoInfo = document.getElementById('video-info');
    
    // 剧场版视频数据
    const movieVideos = {
        28: {
            title: "名侦探柯南：独眼的残像",
            year: "2025年",
            number: "第28部",
            rating: "9.2/10",
            description: "安室透深度揭秘，警视厅内部秘密"
        },
        27: {
            title: "名侦探柯南：100万美金的五棱星",
            year: "2024年",
            number: "第27部",
            rating: "9.5/10",
            description: "怪盗基德回归，函馆舞台，服部平次主场"
        },
        26: {
            title: "名侦探柯南：黑铁的鱼影",
            year: "2023年",
            number: "第26部",
            rating: "8.5/10",
            description: "灰原哀成为组织目标，柯哀感情线发展"
        },
        25: {
            title: "名侦探柯南：万圣节的新娘",
            year: "2022年",
            number: "第25部",
            rating: "9.0/10",
            description: "安室透成为焦点，连续爆炸案，万圣节主题"
        },
        24: {
            title: "名侦探柯南：绯色的子弹",
            year: "2021年",
            number: "第24部",
            rating: "8.0/10",
            description: "赤井家族集结，磁悬浮列车，跨国案件"
        },
        23: {
            title: "名侦探柯南：绀青之拳",
            year: "2019年",
            number: "第23部",
            rating: "8.2/10",
            description: "海外舞台新加坡，京极真VS基德，海滨度假地"
        },
        22: {
            title: "名侦探柯南：零的执行人",
            year: "2018年",
            number: "第22部",
            rating: "8.3/10",
            description: "安室透飙车戏，卫星坠落危机，正义的探讨"
        },
        21: {
            title: "名侦探柯南：唐红的恋歌",
            year: "2017年",
            number: "第21部",
            rating: "9.0/10",
            description: "平次和叶感情线，歌牌竞技主题，关西舞台"
        },
        20: {
            title: "名侦探柯南：纯黑的噩梦",
            year: "2016年",
            number: "第20部",
            rating: "8.4/10",
            description: "黑衣组织全员登场，失忆的库拉索，多组织对决"
        },
        19: {
            title: "名侦探柯南：业火的向日葵",
            year: "2015年",
            number: "第19部",
            rating: "7.5/10",
            description: "梵高向日葵主题，基德华丽登场，火灾与爆炸"
        },
        18: {
            title: "名侦探柯南：异次元的狙击手",
            year: "2014年",
            number: "第18部",
            rating: "8.2/10",
            description: "狙击对决，赤井秀一复活，铃木塔舞台"
        },
        17: {
            title: "名侦探柯南：绝海的侦探",
            year: "2013年",
            number: "第17部",
            rating: "7.8/10",
            description: "军舰舞台，海上搜索，间谍与情报战"
        },
        16: {
            title: "名侦探柯南：第11个前锋",
            year: "2012年",
            number: "第16部",
            rating: "7.9/10",
            description: "足球主题，球场炸弹威胁，倒计时悬念"
        },
        15: {
            title: "名侦探柯南：沉默的15分钟",
            year: "2011年",
            number: "第15部",
            rating: "8.0/10",
            description: "雪山舞台，滑板动作戏，八年前的真相"
        },
        14: {
            title: "名侦探柯南：天空的遇难船",
            year: "2010年",
            number: "第14部",
            rating: "8.6/10",
            description: "飞行船舞台，细菌恐怖袭击，基德与小兰互动"
        },
        13: {
            title: "名侦探柯南：漆黑的追踪者",
            year: "2009年",
            number: "第13部",
            rating: "8.5/10",
            description: "黑衣组织登场，身份暴露危机，东京塔决战"
        },
        12: {
            title: "名侦探柯南：战栗的乐谱",
            year: "2008年",
            number: "第12部",
            rating: "8.1/10",
            description: "音乐主题，绝对音感破案，音乐厅舞台"
        },
        11: {
            title: "名侦探柯南：绀碧之棺",
            year: "2007年",
            number: "第11部",
            rating: "7.7/10",
            description: "海底探险，海盗宝藏，小兰园子友情"
        },
        10: {
            title: "名侦探柯南：侦探们的镇魂歌",
            year: "2006年",
            number: "第10部",
            rating: "8.7/10",
            description: "三大侦探集结，爆炸手环威胁，12小时倒计时"
        },
        9: {
            title: "名侦探柯南：水平线上的阴谋",
            year: "2005年",
            number: "第9部",
            rating: "8.3/10",
            description: "豪华客轮舞台，毛利小五郎高光，十五年前的真相"
        },
        8: {
            title: "名侦探柯南：银翼的魔术师",
            year: "2004年",
            number: "第8部",
            rating: "8.4/10",
            description: "飞机迫降危机，基德协助柯南，剧场舞台"
        },
        7: {
            title: "名侦探柯南：迷宫的十字路",
            year: "2003年",
            number: "第7部",
            rating: "9.2/10",
            description: "服部平次主场，京都舞台，童年回忆"
        },
        6: {
            title: "名侦探柯南：贝克街的亡灵",
            year: "2002年",
            number: "第6部",
            rating: "9.5/10",
            description: "虚拟现实游戏，19世纪伦敦，人工智能主题"
        },
        5: {
            title: "名侦探柯南：通往天国的倒计时",
            year: "2001年",
            number: "第5部",
            rating: "9.3/10",
            description: "双塔摩天大楼，黑衣组织登场，飞车逃生"
        },
        4: {
            title: "名侦探柯南：瞳孔中的暗杀者",
            year: "2000年",
            number: "第4部",
            rating: "9.1/10",
            description: "新兰感情线，小兰失忆，警察连续被杀"
        },
        3: {
            title: "名侦探柯南：世纪末的魔术师",
            year: "1999年",
            number: "第3部",
            rating: "9.0/10",
            description: "基德首次登场，回忆之卵秘宝，百年家族秘密"
        },
        2: {
            title: "名侦探柯南：第14个目标",
            year: "1998年",
            number: "第2部",
            rating: "8.2/10",
            description: "数字倒序杀人，毛利夫妇往事，水下救援"
        },
        1: {
            title: "名侦探柯南：计时引爆摩天楼",
            year: "1997年",
            number: "第1部",
            rating: "8.5/10",
            description: "连续爆炸案，新兰红色线，摩天楼危机"
        }
    };
    
    // 从HTML卡片中提取视频URL并转换为嵌入链接
    function convertOriginalUrlToEmbed(originalUrl) {
        if (!originalUrl) return null;
        
        console.log('原始URL:', originalUrl);
        
        // 提取BV号
        let bvid = '';
        
        // 匹配BV号
        const bvPattern = /(BV\w+)/i;
        const bvMatch = originalUrl.match(bvPattern);
        
        if (bvMatch) {
            bvid = bvMatch[1];
        } else {
            // 如果没找到BV号，尝试匹配av号
            const avPattern = /av(\d+)/i;
            const avMatch = originalUrl.match(avPattern);
            if (avMatch) {
                bvid = 'av' + avMatch[1];
            }
        }
        
        if (!bvid) {
            console.warn('无法从URL提取视频ID:', originalUrl);
            return null;
        }
        
        console.log('提取的视频ID:', bvid);
        
        // 构建嵌入链接
        let embedUrl = 'https://player.bilibili.com/player.html?';
        
        if (bvid.startsWith('BV')) {
            embedUrl += `bvid=${bvid}`;
        } else if (bvid.startsWith('av')) {
            embedUrl += `aid=${bvid.substring(2)}`; // 去掉'av'前缀
        }
        
        // 添加常用参数
        embedUrl += '&page=1&high_quality=1&danmaku=0&autoplay=1&muted=0&t=0&as_wide=1';
        
        console.log('转换后的嵌入URL:', embedUrl);
        return embedUrl;
    }
    
    // 为所有卡片添加点击事件
    document.querySelectorAll('.movie-card').forEach(card => {
        const playBtn = card.querySelector('.play-btn-card');
        const watchBtn = card.querySelector('.watch-btn-card');
        
        // 播放按钮点击
        if (playBtn) {
            playBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                console.log('播放按钮点击');
                openVideoModal(card);
            });
        }
        
        // 观看按钮点击
        if (watchBtn) {
            watchBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                console.log('观看按钮点击');
                openVideoModal(card);
            });
        }
        
        // 卡片点击（除了按钮区域）
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.play-btn-card') && 
                !e.target.closest('.watch-btn-card')) {
                console.log('卡片点击');
                openVideoModal(card);
            }
        });
    });
    
    // 打开视频弹窗
    function openVideoModal(card) {
        const movieId = card.getAttribute('data-id');
        const originalVideoUrl = card.getAttribute('data-video');
        const movieData = movieVideos[movieId];
        
        console.log('=== 打开视频弹窗 ===');
        console.log('卡片ID:', movieId);
        console.log('原始视频URL:', originalVideoUrl);
        console.log('电影数据:', movieData);
        
        if (!movieData) {
            console.warn('未找到该电影的数据，ID:', movieId);
            alert('未找到该剧场版的信息');
            return;
        }
        
        if (!originalVideoUrl) {
            console.warn('卡片没有data-video属性');
            alert('该剧场版视频暂时不可用');
            return;
        }
        
        // 转换URL
        const embedUrl = convertOriginalUrlToEmbed(originalVideoUrl);
        
        if (!embedUrl) {
            console.error('URL转换失败');
            alert('视频链接格式错误');
            return;
        }
        
      
        
        // 创建视频iframe
        const embedCode = `
            <iframe 
                src="${embedUrl}" 
                scrolling="no" 
                frameborder="no" 
                framespacing="0"
                allowfullscreen="true"
                allow="autoplay; encrypted-media; picture-in-picture"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                class="bilibili-iframe"
                title="${movieData.title} 预告片"
            ></iframe>
        `;
        
        videoContainer.innerHTML = embedCode;
        
        // 显示弹窗
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        console.log('弹窗已显示，嵌入URL:', embedUrl);
    }
    
    // 关闭弹窗
    function closeVideoModal() {
        const iframe = videoContainer.querySelector('iframe');
        if (iframe) {
            iframe.src = '';
        }
        
        modal.classList.remove('active');
        videoContainer.innerHTML = '';
        document.body.style.overflow = 'auto';
        
        console.log('弹窗已关闭');
    }
    
    // 关闭按钮事件
    if (closeBtn) {
        closeBtn.addEventListener('click', closeVideoModal);
    }
    
    // 点击背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeVideoModal();
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeVideoModal();
        }
    });
    
    // 全屏功能
    const fullscreenBtn = document.querySelector('.fullscreen-btn');
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', function() {
            const iframe = videoContainer.querySelector('iframe');
            if (iframe && iframe.requestFullscreen) {
                iframe.requestFullscreen();
            }
        });
    }
    
    // 重新加载功能
    const refreshBtn = document.querySelector('.refresh-btn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            const iframe = videoContainer.querySelector('iframe');
            if (iframe) {
                iframe.src = iframe.src;
            }
        });
    }
    

    

    
    console.log('视频弹窗功能初始化完成');
}





// 音频控制脚本 - 解决第一次点击无反应问题
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('backgroundAudio');
    const miniAudioBtn = document.getElementById('miniAudioBtn');
    const musicIcon = miniAudioBtn.querySelector('.fa-music');
    const loadingSpinner = miniAudioBtn.querySelector('.loading-spinner');
    
    let isPlaying = false;
    let audioInitialized = false;
    let isFirstInteraction = true;
    
    // 1. 初始化音频设置
    audio.volume = 0.5; // 默认音量50%
    audio.muted = true; // 初始静音
    
    // 2. 页面加载时立即静音预加载
    function preloadAudio() {
        console.log('开始预加载音频...');
        
        // 尝试静音播放以激活音频上下文
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // 预加载成功
                console.log('音频预加载成功');
                audio.pause();
                audio.currentTime = 0;
                audio.muted = false;
                audioInitialized = true;
                
                // 移除加载动画
                if (loadingSpinner) {
                    loadingSpinner.style.display = 'none';
                }
                
                // 添加准备就绪样式
                miniAudioBtn.classList.add('audio-ready');
                updateTooltip('准备就绪，点击播放');
                
            }).catch(error => {
                console.log('自动预加载失败，等待用户交互');
                audio.muted = false;
                audioInitialized = false;
                
                // 显示引导提示
                showGuideHint();
            });
        }
    }
    
    // 立即开始预加载
    preloadAudio();
    
    // 3. 按钮点击事件处理
    miniAudioBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('按钮被点击，音频状态:', {
            initialized: audioInitialized,
            playing: isPlaying,
            paused: audio.paused
        });
        
        if (!audioInitialized) {
            // 如果音频还没初始化，尝试初始化
            console.log('尝试初始化音频...');
            
            // 显示加载状态
            if (loadingSpinner) {
                loadingSpinner.style.display = 'block';
            }
            
            // 尝试播放以激活音频
            audio.play().then(() => {
                console.log('音频初始化成功');
                audioInitialized = true;
                audio.pause();
                audio.currentTime = 0;
                
                // 移除加载动画
                if (loadingSpinner) {
                    loadingSpinner.style.display = 'none';
                }
                
                // 添加准备就绪样式
                miniAudioBtn.classList.add('audio-ready');
                
                // 现在播放音频
                playAudio();
                
            }).catch(error => {
                console.error('初始化失败:', error.name, error.message);
                
                if (isFirstInteraction) {
                    // 第一次交互失败，显示提示
                    showFirstClickPrompt();
                    isFirstInteraction = false;
                    audioInitialized = true; // 标记为已交互
                    
                    // 更新UI
                    updateTooltip('请再次点击播放');
                    
                    // 移除加载动画
                    if (loadingSpinner) {
                        loadingSpinner.style.display = 'none';
                    }
                } else {
                    // 第二次点击，应该能播放了
                    playAudio();
                }
            });
            
            return;
        }
        
        // 音频已初始化，正常切换播放状态
        if (!isPlaying) {
            playAudio();
        } else {
            pauseAudio();
        }
    });
    
    // 4. 播放音频函数
    function playAudio() {
        console.log('开始播放音频...');
        
        audio.play().then(() => {
            console.log('音频播放成功');
            isPlaying = true;
            updateButtonState();
            
        }).catch(error => {
            console.error('播放失败:', error);
            
            // 显示错误提示
            showErrorPrompt('播放失败，请刷新页面重试');
        });
    }
    
    // 5. 暂停音频函数
    function pauseAudio() {
        audio.pause();
        isPlaying = false;
        updateButtonState();
    }
    
    // 6. 更新按钮状态
    function updateButtonState() {
        if (isPlaying) {
            // 播放状态
            miniAudioBtn.classList.add('playing');
            musicIcon.className = 'fas fa-pause';
            
            
            // 添加播放动画
            if (loadingSpinner) {
                loadingSpinner.style.display = 'none';
            }
        } else {
            // 暂停状态
            miniAudioBtn.classList.remove('playing');
            musicIcon.className = 'fas fa-music';
            
        }
    }
    
    // 7. 更新提示文字
    function updateTooltip(text) {
        const tooltip = miniAudioBtn.querySelector('.audio-tooltip');
        if (tooltip) {
            tooltip.textContent = text;
            
            // 如果是错误提示，短暂改变颜色
            if (text.includes('失败') || text.includes('请再次点击')) {
                tooltip.style.color = '#ff6b6b';
                setTimeout(() => {
                    tooltip.style.color = '';
                }, 2000);
            }
        }
    }
    
    // 8. 显示第一次点击提示
    function showFirstClickPrompt() {
        const prompt = document.createElement('div');
        prompt.className = 'first-click-prompt';
        prompt.innerHTML = `
            <div class="prompt-content">
                <i class="fas fa-info-circle"></i>
                <p>第一次点击已激活音频权限</p>
                <p class="prompt-sub">请再次点击播放按钮</p>
            </div>
        `;
        
        prompt.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(74, 111, 165, 0.95);
            color: white;
            padding: 15px;
            border-radius: 10px;
            z-index: 2000;
            font-size: 14px;
            max-width: 250px;
            backdrop-filter: blur(10px);
            border: 2px solid rgba(255, 255, 255, 0.3);
            animation: slideInRight 0.5s ease-out;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        `;
        
        const promptContent = prompt.querySelector('.prompt-content');
        promptContent.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            text-align: center;
        `;
        
        prompt.querySelector('.prompt-sub').style.cssText = `
            font-size: 12px;
            opacity: 0.8;
            margin-top: 5px;
        `;
        
        prompt.querySelector('i').style.cssText = `
            font-size: 24px;
            margin-bottom: 5px;
            color: #ffd700;
        `;
        
        document.body.appendChild(prompt);
        
        // 3秒后自动消失
        setTimeout(() => {
            if (document.body.contains(prompt)) {
                prompt.style.animation = 'slideOutRight 0.5s ease-out forwards';
                setTimeout(() => {
                    if (prompt.parentNode) {
                        document.body.removeChild(prompt);
                    }
                }, 500);
            }
        }, 3000);
    }
    
    // 9. 显示引导提示
    function showGuideHint() {
        // 在按钮下方添加引导箭头
        const guide = document.createElement('div');
        guide.className = 'audio-guide-hint';
        guide.innerHTML = '点击这里激活音频';
        
        guide.style.cssText = `
            position: fixed;
            bottom: 90px;
            right: 30px;
            background: linear-gradient(135deg, #ff6b6b, #ee5a52);
            color: white;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 12px;
            z-index: 999;
            animation: bounce 2s infinite;
            box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
        `;
        
        // 添加箭头
        guide.insertAdjacentHTML('afterend', 
            '<div class="guide-arrow" style="position:fixed;bottom:80px;right:50px;width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-top:15px solid #ff6b6b;z-index:998;animation:bounce 2s infinite;"></div>'
        );
        
        document.body.appendChild(guide);
        
        // 用户交互后移除引导
        const removeGuide = () => {
            if (guide.parentNode) {
                document.body.removeChild(guide);
            }
            const arrow = document.querySelector('.guide-arrow');
            if (arrow && arrow.parentNode) {
                document.body.removeChild(arrow);
            }
            
            document.removeEventListener('click', removeGuide);
            document.removeEventListener('touchstart', removeGuide);
        };
        
        setTimeout(removeGuide, 5000);
        document.addEventListener('click', removeGuide);
        document.addEventListener('touchstart', removeGuide);
    }
    
    // 10. 显示错误提示
    function showErrorPrompt(message) {
        const error = document.createElement('div');
        error.className = 'audio-error-prompt';
        error.innerHTML = `
            <div class="error-content">
                <i class="fas fa-exclamation-triangle"></i>
                <p>${message}</p>
            </div>
        `;
        
        error.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 20px;
            border-radius: 10px;
            z-index: 2000;
            text-align: center;
            min-width: 250px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 107, 107, 0.5);
            animation: fadeIn 0.3s ease-out;
        `;
        
        document.body.appendChild(error);
        
        // 3秒后自动消失
        setTimeout(() => {
            if (error.parentNode) {
                error.style.animation = 'fadeOut 0.3s ease-out forwards';
                setTimeout(() => {
                    if (error.parentNode) {
                        document.body.removeChild(error);
                    }
                }, 300);
            }
        }, 3000);
    }
    
    // 11. 添加必要的CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(50px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(50px);
            }
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
        
        /* 音频准备就绪的指示 */
        .mini-audio-btn.audio-ready {
            border-color: #4CAF50 !important;
            box-shadow: 0 0 20px rgba(76, 175, 80, 0.4) !important;
        }
        
        .mini-audio-btn.audio-ready::after {
            content: '✓';
            position: absolute;
            top: -5px;
            right: -5px;
            width: 18px;
            height: 18px;
            background: #4CAF50;
            color: white;
            border-radius: 50%;
            font-size: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            border: 2px solid white;
        }
        
        /* 加载动画 */
        .loading-spinner {
            display: none;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 30px;
            height: 30px;
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-top-color: white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        /* 确保按钮层级最高 */
        .mini-audio-btn {
            z-index: 10000 !important;
        }
    `;
    document.head.appendChild(style);
    
    // 12. 音频事件监听
    audio.addEventListener('ended', function() {
        console.log('音频播放结束');
        isPlaying = false;
        updateButtonState();
    });
    
    audio.addEventListener('canplay', function() {
        console.log('音频可以播放了');
        audioInitialized = true;
        miniAudioBtn.classList.add('audio-ready');
        
        if (loadingSpinner) {
            loadingSpinner.style.display = 'none';
        }
    });
    
    audio.addEventListener('error', function(e) {
        console.error('音频错误:', audio.error);
        showErrorPrompt('音频加载失败，请检查网络或文件路径');
    });
    
    // 13. 页面可见性变化处理
    document.addEventListener('visibilitychange', function() {
        if (document.hidden && isPlaying) {
            // 页面切换到后台时暂停音频
            audio.pause();
            // 注意：这里不更新isPlaying状态，这样用户返回时可以继续播放
        } else if (!document.hidden && isPlaying && audio.paused) {
            // 页面返回前台时恢复播放
            audio.play().catch(e => console.log('恢复播放失败:', e));
        }
    });
    
    // 14. 键盘快捷键支持
    document.addEventListener('keydown', function(e) {
        // 空格键控制播放/暂停（排除输入框）
        if (e.code === 'Space' && !e.target.matches('input, textarea, [contenteditable]')) {
            e.preventDefault();
            miniAudioBtn.click();
        }
    });
    
    // 15. 初始化完成
    console.log('音频播放器初始化完成');
});









// 初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVideoModal);
} else {
    initVideoModal();
}

// 初始化
document.addEventListener('DOMContentLoaded', initVideoModal);