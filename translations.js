const translations = {
    ar: {
        nav_home: "الصفحة الرئيسية",
        nav_about: "من نحن",
        nav_services: "خدماتنا",
        nav_tips: "نصائح العناية",
        nav_packages: "الحزم",
        nav_facilities: "المرافق",
        nav_products: "المنتجات",
        nav_contact: "تواصل معنا",

        hero_title: "لوفينغ هومز - ملاذ كلبك الآمن",
        hero_subtitle: "نحن نقدم أفضل رعاية وحب لأصدقائك الصغار مع خدمات احترافية ومرافق عالمية.",
        hero_cta: "استكشف خدماتنا",

        about_title: "من نحن",
        about_p1: "نحن فريق شغوف ومتخصص يهتم بعالم الكلاب ورعايتها الشاملة. نؤمن بأن كل كلب يستحق حياة سعيدة ومليئة بالحب، ولذلك نسعى لتوفير مكان موثوق يجمع كل ما يحتاجه محبو الكلاب في مكان واحد، من الرعاية الصحية إلى التدريب والترفيه.",
        about_p2: "نهدف إلى بناء مجتمع متكامل يهتم برفاهية الكلاب ويشجع على التعامل معها بطريقة مسؤولة وإنسانية. نحن نوفر أفضل المرافق العالمية والخبرات الواسعة لضمان راحة أصدقائكم الأوفياء، مع التركيز على الجودة والاحترافية في كل خدمة نقدمها.",

        // Facilities
        facilities_grooming: "صالة للحلاقة ومنتجع",
        facilities_rooms: "غرف مزودة بتدفئة/تبريد تحت الأرضية وتلفزيون",
        facilities_transport: "خدمة التوصيل 'من وإلى المكان'",
        facilities_pastures: "مراعي خارجية آمنة",
        facilities_vet: "خدمات بيطرية متاحة على مدار 24 ساعة",
        facilities_others: "مرافق أخرى:",
        facilities_monitoring: "مراقبة الحيوانات الأليفة",
        facilities_forest: "التمشية في الغابات",
        facilities_grass: "مساحة عشب خاصة",
        facilities_play_barn: "حظيرة لعب داخلية",

        // Packages
        package_premium: "المميزة (Premium)",
        package_premium_desc: "الراحة القصوى والاهتمام الفائق بكل احتياجات كلبك.",
        package_premium_item1: "المشي أربعة مرات/ ممارسة أربعة أنشطة يومياً",
        package_premium_item2: "مساحة عشب خاصة",
        package_premium_item3: "تحديثات/ صور اليومية",
        package_premium_item4: "مكافآت (على النحو المتفق عليه مع صاحب الحيوان الأليف)",

        package_classic: "الكلاسيكية (Classic)",
        package_classic_desc: "خيارنا الأكثر شعبية للرعاية اليومية الممتازة.",
        package_classic_item1: "المشي ثلاثة مرات/ ممارسة ثلاثة أنشطة يومياً",
        package_classic_item2: "حظيرة لعب داخلية",
        package_classic_item3: "منطقة للاسترخاء",
        package_classic_item4: "جلسة حلاقة وتنظيف",

        package_daily: "اليوم (Daily)",
        package_daily_desc: "مثالية لجلسات اللعب والنشاط الصباحي.",
        package_daily_item1: "المشي مرتين يومياً",
        package_daily_item2: "منطقة لعب خارجية",
        package_daily_item3: "مسار الرشاقة",
        package_daily_item4: "حفر حفرة في الرمل",

        package_custom_note: "تتوفر حزم مخصصة للإقامات الطويلة أو للكلاب ذات المتطلبات الإضافية. يجب على العملاء الاتصال بالشركة لترتيب أي حزم مخصصة.",

        services_title: "خدماتنا المتميزة",
        service_hotel: "فندق للكلاب",
        service_hotel_desc: "غرف مريحة مجهزة بأنظمة تحكم في المناخ لضمان راحة كلبك ومراقبته طوال اليوم.",
        service_grooming: "العناية والتجميل",
        service_grooming_desc: "خدمات تنظيف، استحمام، وقص شعر احترافية ليبقى كلبك في أبهى حطة.",
        service_vet: "رعاية بيطرية",
        service_vet_desc: "فريق بيطري متاح لمتابعة الحالة الصحية وتقديم الإسعافات اللازمة.",

        // Products
        product_food: "طعام كلاب جاف",
        product_food_desc: "غني بالبروتينات والفيتامينات الضرورية لنمو صحي وزيادة نشاط كلبك.",
        product_toys: "ألعاب تفاعلية",
        product_toys_desc: "مجموعة من الألعاب التي تساعد على تنمية ذكاء الكلب وتقليل التوتر.",
        product_bed: "سرير مريح",
        product_bed_desc: "سرير طبي مصمم لتوفير أقصى درجات الراحة لمفاصل الكلب أثناء النوم.",
        product_shampoo: "شامبو علاجي",
        product_shampoo_desc: "شامبو بمكونات طبيعية بالكامل للحفاظ على فرو ناعم وبشرة صحية.",
        product_price_suffix: "دينار",
        product_add_to_cart: "أضف للسلة",

        tips_title: "نصائح الخبراء للعناية",
        tip_nutrition: "تغذية متوازنة",
        tip_nutrition_desc: "احرص على تقديم طعام عالي الجودة يناسب عمر وسلالة كلبك.",
        tip_training: "التدريب المستمر",
        tip_training_desc: "الكلاب تتعلم بشكل أفضل بالتعزيز الإيجابي والمكافآت.",

        contact_title: "تواصل معنا",
        contact_name: "الاسم الكامل",
        contact_email: "البريد الإلكتروني",
        contact_phone: "رقم الهاتف",
        contact_phone_placeholder: "05XXXXXXXX",
        contact_message: "رسالتك",
        contact_submit: "إرسال الرسالة",
        contact_success: "تم إرسال رسالتك بنجاح! وسوف نتصل بك قريباً.",
        contact_error_required: "يرجى تعبئة هذا الحقل.",
        contact_error_phone: "رقم الهاتف غير صحيح، يجب أن يتكون من أرقام فقط.",

        footer_rights: "جميع الحقوق محفوظة © 2026 لوفينغ هومز",
        theme_toggle: "تبديل الوضع",
        lang_toggle: "English"
    },
    en: {
        nav_home: "Home",
        nav_about: "About Us",
        nav_services: "Services",
        nav_tips: "Care Tips",
        nav_packages: "Packages",
        nav_facilities: "Facilities",
        nav_products: "Products",
        nav_contact: "Contact",

        hero_title: "Loving Homes - Your Dog's Safe Haven",
        hero_subtitle: "We provide the best care and love for your furry friends with professional services and world-class facilities.",
        hero_cta: "Explore Our Services",

        about_title: "About Us",
        about_p1: "We are a passionate and dedicated team committed to the world of dogs and their comprehensive care. We believe every dog deserves a happy, love-filled life, which is why we strive to provide a trusted hub that gathers everything dog lovers need in one place, from health care to training and entertainment.",
        about_p2: "Our goal is to build an integrated community that cares about dog welfare and encourages responsible and humane handling. We provide world-class facilities and extensive expertise to ensure the comfort of your loyal friends, focusing on quality and professionalism in every service we offer.",

        // Facilities
        facilities_grooming: "Grooming Lounge & Spa",
        facilities_rooms: "Underfloor Heated/Cooled Rooms & TV",
        facilities_transport: "Pick up & Drop off Service",
        facilities_pastures: "Safe Outdoor Pastures",
        facilities_vet: "24/7 Veterinary Services Available",
        facilities_others: "Other Facilities:",
        facilities_monitoring: "Pet Monitoring",
        facilities_forest: "Forest Walks",
        facilities_grass: "Private Grass Area",
        facilities_play_barn: "Indoor Play Barn",

        // Packages
        package_premium: "Premium Package",
        package_premium_desc: "Maximum comfort and superior attention to all your dog's needs.",
        package_premium_item1: "Four walks/Four activity sessions daily",
        package_premium_item2: "Private grass area",
        package_premium_item3: "Daily updates/photos",
        package_premium_item4: "Treats (as agreed with the owner)",

        package_classic: "Classic Package",
        package_classic_desc: "Our most popular choice for excellent daily care.",
        package_classic_item1: "Three walks/Three activity sessions daily",
        package_classic_item2: "Indoor play barn",
        package_classic_item3: "Relaxation area",
        package_classic_item4: "Grooming and cleaning session",

        package_daily: "Daily Session",
        package_daily_desc: "Ideal for play sessions and morning activity.",
        package_daily_item1: "Two walks daily",
        package_daily_item2: "Outdoor play area",
        package_daily_item3: "Agility course",
        package_daily_item4: "Sand digging pit",

        package_custom_note: "Custom packages are available for long stays or dogs with additional requirements. Please contact the company to arrange any custom packages.",

        services_title: "Our Premium Services",
        service_hotel: "Dog Hotel",
        service_hotel_desc: "Comfortable rooms equipped with climate control systems to ensure your dog's comfort and 24/7 monitoring.",
        service_grooming: "Grooming & Spa",
        service_grooming_desc: "Professional cleaning, bathing, and hair trimming services to keep your dog looking their best.",
        service_vet: "Veterinary Care",
        service_vet_desc: "A dedicated veterinary team available to monitor health and provide necessary aid.",

        // Products
        product_food: "Dry Dog Food",
        product_food_desc: "Rich in proteins and vitamins essential for healthy growth and increased activity.",
        product_toys: "Interactive Toys",
        product_toys_desc: "A range of toys that help develop dog intelligence and reduce stress.",
        product_bed: "Comfortable Bed",
        product_bed_desc: "Ortho bed designed to provide maximum comfort for dog joints while sleeping.",
        product_shampoo: "Medicated Shampoo",
        product_shampoo_desc: "Shampoo with all-natural ingredients to maintain a soft coat and healthy skin.",
        product_price_suffix: "JOD",
        product_add_to_cart: "Add to Cart",

        tips_title: "Expert Care Tips",
        tip_nutrition: "Balanced Nutrition",
        tip_nutrition_desc: "Ensure you provide high-quality food that suits your dog's age and breed.",
        tip_training: "Continuous Training",
        tip_training_desc: "Dogs learn best through positive reinforcement and rewards.",

        contact_title: "Contact Us",
        contact_name: "Full Name",
        contact_email: "Email Address",
        contact_phone: "Phone Number",
        contact_phone_placeholder: "05XXXXXXXX",
        contact_message: "Your Message",
        contact_submit: "Send Message",
        contact_success: "Your message has been sent successfully! We will contact you soon.",
        contact_error_required: "Please fill in this field.",
        contact_error_phone: "Invalid phone number, it must contain only digits.",

        footer_rights: "All Rights Reserved © 2026 Loving Homes",
        theme_toggle: "Toggle Theme",
        lang_toggle: "عربي"
    }
};

window.translations = translations;
