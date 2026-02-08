/**
 * LJ Exclusive Financial Consulting - Core Logic
 * Lead Architect Version 2.0
 */

// 1. SƏHİFƏ NAVİQASİYASI VƏ MOBİL MENYU
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

function showSection(id) {
    const sections = document.querySelectorAll('.content-view');
    const headerHeight = document.querySelector('.main-nav').offsetHeight; // Header-in ölçüsünü tapır
    
    // 1. Bütün bölmələri gizlət
    sections.forEach(s => s.classList.remove('active'));
    
    // 2. Seçilən bölməni aktiv et
    const targetSection = document.getElementById(id);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // 3. Əgər Hero deyilsə, header hündürlüyü qədər boşluq hesabla və ora get
        if(id !== 'hero') {
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    // Mobil menyunu bağla
    const menu = document.getElementById('mobileMenu');
    if (menu && menu.classList.contains('active')) {
        menu.classList.remove('active');
    }
}

// 2. XİDMƏT DETALLARI MƏLUMAT BAZASI
const serviceData = {
    tax: {
        title: "Vergi Strategiyası",
        desc: "Biznesinizin vergi yükünü qanun çərçivəsində minimuma endiririk. Xidmətə daxildir: Beynəlxalq vergi planlaması, Transfer qiymətqoyma və vergi auditi üzrə tam bələdçilik.",
        img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07"
    },
    audit: {
        title: "Audit & Analitika",
        desc: "Maliyyə hesabatlarınızın dəqiqliyini təmin edirik. Daxili nəzarət sistemlərinin qurulması və risk menecmenti üzrə ixtisaslaşmışıq.",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f"
    },
    legal: {
        title: "Korporativ Hüquq",
        desc: "Biznesin qeydiyyatından tutmuş, ləğvinə qədər bütün mərhələlərdə hüquqi dəstək. Müqavilələrin hazırlanması və məhkəmə təmsilçiliyi.",
        img: "https://images.unsplash.com/photo-1505664194779-8beaceb93744"
    },
    corp: {
        title: "Holdinqlər üçün Həllər",
        desc: "Böyük şirkətlər qrupu üçün konsolidə edilmiş hesabatların hazırlanması və struktur islahatları üzrə strateji məsləhətlər.",
        img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2"
    },
    startup: {
        title: "Startaplar üçün İnkubasiya",
        desc: "Texnopark rezidentliyi, vergi güzəştləri və investisiya cəlbi mərhələsində maliyyə bələdçiliyi.",
        img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd"
    }
};

// 3. MODAL PƏNCƏRƏNİN İDARƏEDİLMƏSİ
function openServiceDetail(key) {
    const item = serviceData[key];
    if (!item) return;

    const modal = document.getElementById('serviceModal');
    const content = document.getElementById('modal-body-content');

    // Mobildə font ölçülərini dinamik idarə etmək üçün 'clamp' istifadə olunub
    content.innerHTML = `
        <div class="row align-items-center g-4">
            <div class="col-lg-5 col-12 text-center">
                <img src="${item.img}?auto=format&fit=crop&w=500" class="img-fluid border-gold shadow-lg" style="max-height: 300px; object-fit: cover; width: 100%;">
            </div>
            <div class="col-lg-7 col-12 ps-lg-4 text-center text-lg-start">
                <h2 style="font-family: 'Cormorant Garamond', serif; font-size: clamp(28px, 5vw, 42px); color: #c5a059;">${item.title}</h2>
                <p style="color: #aaa; line-height: 1.7; margin: 20px 0; font-size: 15px;">${item.desc}</p>
                <button class="btn-gold" onclick="closeServiceDetail(); showSection('contact');">MƏSLƏHƏT AL</button>
            </div>
        </div>
    `;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Modal açılanda səhifə skroll olmasın
}

function closeServiceDetail() {
    document.getElementById('serviceModal').style.display = 'none';
    document.body.style.overflow = 'auto'; // Skrollu bərpa et
}

// 4. FORM VƏ REZERVASİYA
function handleForm() {
    alert("Hörmətli müştəri, sorğunuz VIP statusu ilə qəbul edildi. Tezliklə sizinlə əlaqə saxlanılacaq.");
    document.getElementById('proForm').reset();
}

function openBooking() {
    let phone = prompt("Zəhmət olmasa mobil nömrənizi qeyd edin (Sizə geri zəng ediləcək):");
    if(phone) {
        alert("Təşəkkür edirik! Tezliklə əlaqə saxlayacağıq.");
    }
}

// 5. NAVİQASİYA SKROLL EFFEKTİ
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.main-nav');
    const isMobile = window.innerWidth < 992;

    if (window.scrollY > 50) {
        nav.style.padding = isMobile ? '10px 15px' : '15px 50px';
        nav.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        nav.style.padding = isMobile ? '15px 15px' : '25px 50px';
        nav.style.background = 'rgba(10, 10, 10, 0.85)';
    }
});

// Modal xaricini kliklədikdə bağlamaq
window.onclick = function(event) {
    const modal = document.getElementById('serviceModal');
    if (event.target == modal) {
        closeServiceDetail();
    }
}