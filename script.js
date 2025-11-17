// 스무스 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 카드 클릭 이벤트
document.querySelectorAll('.content-card, .list-item, .small-card, .video-card').forEach(card => {
    card.addEventListener('click', function() {
        console.log('콘텐츠 클릭:', this.querySelector('.card-title, .list-title, .small-card-title, .video-title')?.textContent);
        // 실제 구현시 콘텐츠 상세 페이지로 이동
    });
});

// 구독 버튼 클릭
document.querySelectorAll('.btn-subscribe, .btn-primary, .btn-cta').forEach(btn => {
    btn.addEventListener('click', function() {
        alert('구독 페이지로 이동합니다!');
        // 실제 구현시 구독 페이지로 이동
    });
});

// 스크롤시 헤더 그림자 효과
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
    }
    
    lastScroll = currentScroll;
});

// 콘텐츠 로딩 애니메이션
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 애니메이션 대상 요소들
document.querySelectorAll('.content-card, .list-item, .small-card, .video-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
