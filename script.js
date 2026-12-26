// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 15, 35, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 15, 35, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        if (!name || !email || !message) {
            showNotification('すべてのフィールドを入力してください。', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('有効なメールアドレスを入力してください。', 'error');
            return;
        }

        const emailMessage = `お問い合わせありがとうございます！

以下のメールアドレスにお問い合わせください：
poyopoyo.gaming.valorant@gmail.com

お名前: ${name}
メールアドレス: ${email}
メッセージ: ${message}

上記の内容をメールに記載して送信してください。`;

        alert(emailMessage);

        showNotification('メールアドレスを表示しました。手動でメールを送信してください。', 'success');

        this.reset();
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');

    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;

    const content = document.createElement('div');
    content.className = 'notification-content';

    const messageElement = document.createElement('span');
    messageElement.className = 'notification-message';
    messageElement.textContent = message;

    const closeButton = document.createElement('button');
    closeButton.className = 'notification-close';
    closeButton.textContent = '×';

    content.append(messageElement, closeButton);
    notification.appendChild(content);

    const colors = {
        success: '#00bcd4',
        error: '#e91e63',
        info: '#9c27b0'
    };

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    closeButton.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    });

    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Animate elements on scroll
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

document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.member-card, .event-card, .stat, .about-text, .about-image'
    );

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');

    if (heroContent && heroVisual) {
        const rate = scrolled * -0.5;
        heroContent.style.transform = `translateY(${rate}px)`;
        heroVisual.style.transform = `translateY(${rate * 0.5}px)`;
    }
});

// Add hover effects to member cards
document.querySelectorAll('.member-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Toggle member description visibility
document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', function() {
        const description = this.parentElement.querySelector('.member-description');

        if (!description) return;

        const isVisible = description.style.display !== 'none';

        if (isVisible) {
            description.style.display = 'none';
            this.textContent = '詳細を見る ▼';
            this.classList.remove('active');
        } else {
            description.style.display = 'block';
            this.textContent = '詳細を隠す ▲';
            this.classList.add('active');
        }
    });
});

// Add click effects to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');

style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

document.head.appendChild(style);

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;

        if (start >= target) {
            element.textContent = target + (
                element.textContent.includes('+') ? '+' : ''
            );
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (
                element.textContent.includes('+') ? '+' : ''
            );
        }
    }, 16);
}

// Animate counters when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');

            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));

                if (number) {
                    animateCounter(stat, number);
                }
            });

            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');

if (statsSection) {
    statsObserver.observe(statsSection);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Easter egg: Konami code
let konamiCode = [];

const konamiSequence = [
    38, 38, 40, 40, 37, 39, 37, 39, 66, 65
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);

    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 2s infinite';

        showNotification(
            '🎮 POYOPOYOゲーミングの秘密の機能が発動！',
            'success'
        );

        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);

        konamiCode = [];
    }
});

// Add rainbow animation CSS
const rainbowStyle = document.createElement('style');

rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;

document.head.appendChild(rainbowStyle);



/* =========================
   MOVIE GALLERY
   MP4とYouTube動画の両方に対応
========================= */

const movies = [
    {
        type: "mp4",
        file: "のどあめ2026クリップまとめ.mp4",
        title: "のどあめ 2026 CLIP",
        description: "2026年のVALORANTクリップまとめ",
        category: "HIGHLIGHTS"
    },
    {
        type: "youtube",
        videoId: "0xujPShQdo4",
        title: "YouTube MOVIE",
        description: "POYOPOYO GAMING YouTube動画",
        category: "YOUTUBE"
    }
];

const movieGrid = document.querySelector("#movie-grid");

if (movieGrid) {
    movies.forEach((movie, index) => {
        const card = document.createElement("article");
        card.className = "movie-card";

        let media;

        if (movie.type === "youtube") {
            media = document.createElement("iframe");

            media.src =
                `https://www.youtube-nocookie.com/embed/${encodeURIComponent(movie.videoId)}`;

            media.title = movie.title;
            media.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
            media.allowFullscreen = true;
            media.referrerPolicy = "strict-origin-when-cross-origin";

        } else {
            media = document.createElement("video");
            media.controls = true;
            media.playsInline = true;
            media.preload = "metadata";

            const source = document.createElement("source");
            source.src = `videos/${movie.file}`;
            source.type = "video/mp4";

            media.appendChild(source);
        }

        if (movie.type === "mp4") {
            media.addEventListener("play", () => {
                movieGrid.querySelectorAll("video").forEach(otherVideo => {
                    if (otherVideo !== media) {
                        otherVideo.pause();
                    }
                });
            });
        }

        const info = document.createElement("div");
        info.className = "movie-info";

        const label = document.createElement("span");
        label.className = "movie-number";
        label.textContent =
            `MOVIE ${String(index + 1).padStart(2, "0")} / ${movie.category}`;

        const title = document.createElement("h3");
        title.textContent = movie.title;

        const description = document.createElement("p");
        description.textContent = movie.description;

        info.append(label, title, description);
        card.append(media, info);
        movieGrid.appendChild(card);
    });
}


/* =========================
   NEWS FORM - フロントエンド試作
   現段階では投稿の保存・公開は行いません。
   Supabase接続後に管理者認証とデータ保存を追加します。
========================= */

(() => {
    const adminToggle = document.querySelector('#news-admin-toggle');
    const adminPanel = document.querySelector('#news-admin-panel');
    const newsForm = document.querySelector('#news-post-form');

    const fieldCheckboxes = document.querySelectorAll('[data-news-field]');
    const participantMode = document.querySelector('#news-participant-mode');
    const participantCount = document.querySelector('#news-participant-count');

    const imageInput = document.querySelector('#news-images');
    const imagePreview = document.querySelector('#news-image-preview');

    const discordCopyButton = document.querySelector('#news-discord-copy');

    if (!adminToggle || !adminPanel || !newsForm) return;

    // フォームの開閉
    adminToggle.addEventListener('click', () => {
        const willOpen = adminPanel.hidden;

        adminPanel.hidden = !willOpen;

        adminToggle.setAttribute(
            'aria-expanded',
            String(willOpen)
        );

        adminToggle.innerHTML = willOpen
            ? '<i class="fas fa-xmark"></i> 作成フォームを閉じる'
            : '<i class="fas fa-pen"></i> お知らせを作成';

        if (willOpen) {
            adminPanel.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });

    // 選択した項目だけ入力欄に表示
    function updateOptionalFields() {
        fieldCheckboxes.forEach(checkbox => {
            const fieldName = checkbox.dataset.newsField;

            const field = document.querySelector(
                `[data-news-input="${fieldName}"]`
            );

            if (field) {
                field.hidden = !checkbox.checked;
            }
        });
    }

    fieldCheckboxes.forEach(checkbox => {
        checkbox.addEventListener(
            'change',
            updateOptionalFields
        );
    });

    updateOptionalFields();

    // 募集人数の切り替え
    function updateParticipantCount() {
        if (!participantMode || !participantCount) return;

        const limited = participantMode.value === 'limited';

        participantCount.hidden = !limited;
        participantCount.required = limited;

        if (!limited) {
            participantCount.value = '';
        }
    }

    if (participantMode) {
        participantMode.addEventListener(
            'change',
            updateParticipantCount
        );

        updateParticipantCount();
    }

    // 画像プレビュー
    let previewUrls = [];

    function clearImagePreview() {
        previewUrls.forEach(url => {
            URL.revokeObjectURL(url);
        });

        previewUrls = [];

        if (imagePreview) {
            imagePreview.replaceChildren();
        }
    }

    if (imageInput && imagePreview) {
        imageInput.addEventListener('change', () => {
            clearImagePreview();

            const files = Array.from(imageInput.files || []);

            const allowedTypes = [
                'image/jpeg',
                'image/png',
                'image/webp'
            ];

            const validFiles = files.filter(file => {
                return allowedTypes.includes(file.type);
            });

            if (validFiles.length !== files.length) {
                showNotification(
                    'JPG・PNG・WebP形式の画像を選択してください。',
                    'error'
                );
            }

            validFiles.forEach(file => {
                const url = URL.createObjectURL(file);

                previewUrls.push(url);

                const image = document.createElement('img');

                image.src = url;
                image.alt = `選択画像：${file.name}`;
                image.title = file.name;

                imagePreview.appendChild(image);
            });
        });
    }

    // Discord告知文を生成
    function buildDiscordMessage() {
        const title =
            document.querySelector('#news-title')?.value.trim() || '';

        const date =
            document.querySelector('#news-date')?.value || '';

        const time =
            document.querySelector('#news-time')?.value.trim() || '';

        const body =
            document.querySelector('#news-body')?.value.trim() || '';

        const voteIdentity =
            document.querySelector('#news-vote-identity')?.value || 'anonymous';

        const selectedFields = new Set(
            Array.from(fieldCheckboxes)
                .filter(checkbox => checkbox.checked)
                .map(checkbox => checkbox.dataset.newsField)
        );

        const lines = [
            `【${title || 'お知らせ'}】`
        ];

        if (selectedFields.has('date') && date) {
            const parsedDate = new Date(`${date}T00:00:00`);

            const formattedDate = Number.isNaN(parsedDate.getTime())
                ? date
                : new Intl.DateTimeFormat('ja-JP').format(parsedDate);

            lines.push(`📅 日付：${formattedDate}`);
        }

        if (selectedFields.has('time') && time) {
            lines.push(`🕒 時刻：${time}`);
        }

        if (selectedFields.has('participants')) {
            if (
                participantMode?.value === 'limited' &&
                participantCount?.value
            ) {
                lines.push(
                    `👥 募集人数：${participantCount.value}名`
                );
            } else {
                lines.push('👥 募集人数：制限なし');
            }
        }

        if (selectedFields.has('body') && body) {
            lines.push('', body);
        }

        const selectedImages = Array.from(
            imageInput?.files || []
        );

        if (selectedImages.length > 0) {
            lines.push(
                '',
                `📷 添付画像：${selectedImages.length}枚（投稿時に添付）`
            );
        }

        if (document.querySelector('#news-vote-identity')) {
            lines.push(
                '',
                `投票方式：${voteIdentity === 'named' ? '記名投票' : '匿名投票'}`
            );
        }

        lines.push(
            '',
            '参加・回答をお待ちしています！'
        );

        return lines.join('\n');
    }

    // Discord告知文のコピー
    if (discordCopyButton) {
        discordCopyButton.addEventListener('click', async () => {
            const title =
                document.querySelector('#news-title')?.value.trim();

            if (!title) {
                showNotification(
                    '先にタイトルを入力してください。',
                    'error'
                );

                document.querySelector('#news-title')?.focus();
                return;
            }

            const message = buildDiscordMessage();

            try {
                await navigator.clipboard.writeText(message);

                showNotification(
                    'Discord告知文をコピーしました。',
                    'success'
                );

            } catch (error) {
                const temporaryTextArea =
                    document.createElement('textarea');

                temporaryTextArea.value = message;

                temporaryTextArea.style.position = 'fixed';
                temporaryTextArea.style.opacity = '0';

                document.body.appendChild(temporaryTextArea);

                temporaryTextArea.select();

                const copied = document.execCommand('copy');

                temporaryTextArea.remove();

                showNotification(
                    copied
                        ? 'Discord告知文をコピーしました。'
                        : 'コピーできませんでした。HTTPS環境でお試しください。',
                    copied ? 'success' : 'error'
                );
            }
        });
    }

    // 投稿内容の確認
    newsForm.addEventListener('submit', event => {
        event.preventDefault();

        if (!newsForm.reportValidity()) {
            return;
        }

        if (
            participantMode?.value === 'limited' &&
            (
                !participantCount?.value ||
                Number(participantCount.value) < 1
            )
        ) {
            showNotification(
                '募集人数を1名以上で入力してください。',
                'error'
            );

            participantCount?.focus();
            return;
        }

        const message = buildDiscordMessage();

        alert(
            '入力内容を確認しました。\n\n' +
            message +
            '\n\n※これは試作段階の確認です。まだNEWSへの公開・保存はされていません。'
        );
    });

})();


/* ==========================================
   NEWS投稿機能（ブラウザ内の仮実装）
   ========================================== */

(() => {
    const form = document.querySelector("#news-post-form");
    const newsList = document.querySelector("#news-list");

    if (!form || !newsList) {
        console.warn("NEWS投稿機能：必要なHTML要素が見つかりません。");
        return;
    }

    // NEWS記事のデザイン
    const style = document.createElement("style");
    style.textContent = `
        .news-post-card {
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(233,30,99,0.35);
            border-radius: 14px;
            padding: 22px;
            margin-bottom: 22px;
            text-align: left;
            animation: newsPostAppear .35s ease;
        }

        .news-post-card h3 {
            color: #fff;
            font-size: 1.35rem;
            margin-bottom: 12px;
        }

        .news-post-meta {
            color: #00bcd4;
            font-size: .9rem;
            margin-bottom: 14px;
            line-height: 1.8;
        }

        .news-post-body {
            color: #ddd;
            white-space: pre-wrap;
            line-height: 1.8;
            margin-top: 12px;
        }

        .news-post-images {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 12px;
            margin-top: 18px;
        }

        .news-post-images img {
            width: 100%;
            max-height: 240px;
            object-fit: cover;
            border-radius: 10px;
        }

        @keyframes newsPostAppear {
            from {
                opacity: 0;
                transform: translateY(12px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // 任意項目が選択されているか確認
    function isFieldEnabled(fieldName) {
        const checkbox = form.querySelector(
            `[data-news-field="${fieldName}"]`
        );
        return checkbox ? checkbox.checked : false;
    }

  // 記事を作成
function createNewsPost() {
    const title = document.querySelector("#news-title").value.trim();
    const date = document.querySelector("#news-date").value;
    const time = document.querySelector("#news-time").value;
    const body = document.querySelector("#news-body").value.trim();

    const participantMode =
        document.querySelector("#news-participant-mode").value;

    const participantCount =
        document.querySelector("#news-participant-count").value;

    const imageInput = document.querySelector("#news-images");
    const images = imageInput ? Array.from(imageInput.files) : [];

    if (!title) {
        alert("タイトルを入力してください。");
        return false;
    }

    // 投稿日時を取得
    const createdAt = new Date();

    const formattedCreatedAt = new Intl.DateTimeFormat("ja-JP", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    }).format(createdAt);

    const article = document.createElement("article");
    article.className = "news-post-card";

    // タイトル
    const heading = document.createElement("h3");
    heading.textContent = title;
    article.appendChild(heading);

    // 投稿日時
    const postedAt = document.createElement("p");
    postedAt.className = "news-post-date";
    postedAt.textContent = `投稿日：${formattedCreatedAt}`;
    article.appendChild(postedAt);

    // 日時・参加人数
    const meta = document.createElement("div");
    meta.className = "news-post-meta";

    const metaItems = [];

    if (isFieldEnabled("date") && date) {
        metaItems.push(`開催日：${date}`);
    }

    if (isFieldEnabled("time") && time) {
        metaItems.push(`時間：${time}`);
    }

    if (isFieldEnabled("participants")) {
        if (participantMode === "unlimited") {
            metaItems.push("参加人数：制限なし");
        } else if (participantCount) {
            metaItems.push(`参加人数：${participantCount}人`);
        }
    }

    meta.textContent = metaItems.join("　/ ");

    if (metaItems.length > 0) {
        article.appendChild(meta);
    }

    // 本文
    if (isFieldEnabled("body") && body) {
        const paragraph = document.createElement("p");
        paragraph.className = "news-post-body";
        paragraph.textContent = body;
        article.appendChild(paragraph);
    }

    // 画像
    if (images.length > 0) {
        const imageContainer = document.createElement("div");
        imageContainer.className = "news-post-images";

        images.forEach(file => {
            if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
                return;
            }

            const image = document.createElement("img");
            image.src = URL.createObjectURL(file);
            image.alt = title;

            imageContainer.appendChild(image);
        });

        if (imageContainer.children.length > 0) {
            article.appendChild(imageContainer);
        }
    }

    // 削除ボタン
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "news-delete-button";
    deleteButton.textContent = "投稿を削除";

    deleteButton.addEventListener("click", () => {
        const confirmed = confirm(
            `「${title}」を削除しますか？`
        );

        if (!confirmed) return;

        article.remove();

        // 記事がなくなった場合は空表示に戻す
        if (!newsList.querySelector(".news-post-card")) {
            const emptyState = document.createElement("article");
            emptyState.className = "news-empty-state";

            const icon = document.createElement("i");
            icon.className = "far fa-newspaper";

            const heading = document.createElement("h3");
            heading.textContent = "NEWSはまだありません";

            const paragraph = document.createElement("p");
            paragraph.textContent =
                "チームからのお知らせや募集情報をこちらに掲載します。";

            emptyState.append(icon, heading, paragraph);
            newsList.appendChild(emptyState);
        }
    });

    article.appendChild(deleteButton);

    // NEWS一覧の先頭に追加
    const emptyState = newsList.querySelector(".news-empty-state");

    if (emptyState) {
        emptyState.remove();
    }

    newsList.prepend(article);


    return true;
}

// 投稿処理
form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    const success = createNewsPost();

    if (success) {
        form.reset();

        // 任意項目の表示状態を更新
        form.querySelectorAll("[data-news-field]").forEach(checkbox => {
            checkbox.dispatchEvent(new Event("change"));
        });

        // 募集人数の表示状態を更新
        const mode = document.querySelector("#news-participant-mode");

        if (mode) {
            mode.dispatchEvent(new Event("change"));
        }

        // 画像プレビューを消去
        const preview = document.querySelector("#news-image-preview");

        if (preview) {
            preview.replaceChildren();
        }

        showNotification("お知らせを追加しました。", "success");
    }
});

})();

