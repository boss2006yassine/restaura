const siteData = {
    contact: {
        phone: "05 22 21 76 19",
        phoneFormatted: "+212 5 22 21 76 19",
        glovoUrl: "https://glovoapp.com",
        address: "Casablanca, Maroc",
        hours: "11:00 - 03:00"
    },
    translations: {
        fr: {
            // Navigation
            nav_home: "Accueil",
            nav_menu: "Menu",
            nav_gallery: "Galerie",
            nav_reviews: "Avis",
            nav_contact: "Contact",

            // General
            call_now: "Appeler",
            order_glovo: "Commander",
            popular: "Populaire",
            spicy: "Épicé",
            all_categories: "Tout",
            search_placeholder: "Rechercher un plat...",
            
            // Home
            hero_title: "L'excellence culinaire à Casablanca",
            hero_subtitle: "Découvrez une expérience gastronomique unique au cœur de la ville.",
            hero_cta_menu: "Voir le Menu",

            // Reviews
            reviews_title: "Avis & Notes",
            reviews_subtitle: "Ce que nos clients pensent de nous",
            rating: "3.9",
            reviews_count: "Basé sur 36 avis",

            // Contact
            contact_title: "Contact & Localisation",
            contact_hours: "Ouvert tous les jours jusqu'à 03:00",

            // Footer
            footer_rights: "© 2026 Philadelphia Restaurant. Tous droits réservés."
        },
        ar: {
            // Navigation
            nav_home: "الرئيسية",
            nav_menu: "قائمة الطعام",
            nav_gallery: "المعرض",
            nav_reviews: "التقييمات",
            nav_contact: "اتصل بنا",

            // General
            call_now: "اتصل الآن",
            order_glovo: "اطلب الآن",
            popular: "شائع",
            spicy: "حار",
            all_categories: "الكل",
            search_placeholder: "ابحث عن طبق...",

            // Home
            hero_title: "التميز في الطهي في الدار البيضاء",
            hero_subtitle: "اكتشف تجربة طعام فريدة في قلب المدينة.",
            hero_cta_menu: "عرض القائمة",

            // Reviews
            reviews_title: "التقييمات والملاحظات",
            reviews_subtitle: "ما يعتقده عملاؤنا عنا",
            rating: "3.9",
            reviews_count: "بناءً على 36 تقييمًا",

            // Contact
            contact_title: "الاتصال والموقع",
            contact_hours: "مفتوح يوميًا حتى الساعة 03:00",

            // Footer
            footer_rights: "© 2026 مطعم فيلادلفيا. جميع الحقوق محفوظة."
        }
    },
    menuCategories: [
        { id: "burgers", labelFr: "Burgers", labelAr: "برغر" },
        { id: "tacos", labelFr: "Tacos", labelAr: "تاكو" },
        { id: "pizzas", labelFr: "Pizzas", labelAr: "بيتزا" },
        { id: "drinks", labelFr: "Boissons", labelAr: "مشروبات" }
    ],
    menuItems: [
        {
            id: 1,
            category: "burgers",
            nameFr: "Philadelphia Classic",
            nameAr: "فيلادلفيا كلاسيك",
            descFr: "Boeuf premium, cheddar fondu, sauce maison, salade, tomate.",
            descAr: "لحم بقري فاخر، شيدر ذائب، صلصة منزلية، سلطة، طماطم.",
            price: "55 MAD",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
            badges: ["popular"]
        },
        {
            id: 2,
            category: "burgers",
            nameFr: "Spicy Chicken",
            nameAr: "دجاج حار",
            descFr: "Poulet croustillant épicé, jalapeños, sauce piquante.",
            descAr: "دجاج مقرمش حار، هلابينو، صلصة حارة.",
            price: "45 MAD",
            image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800",
            badges: ["spicy"]
        },
        {
            id: 3,
            category: "tacos",
            nameFr: "Tacos Mixte",
            nameAr: "تاكو ميكس",
            descFr: "Viande hachée, poulet, frites, sauce fromagère.",
            descAr: "لحم مفروم، دجاج، بطاطس مقلية، صلصة جبن.",
            price: "60 MAD",
            image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800",
            badges: ["popular"]
        },
        {
            id: 4,
            category: "pizzas",
            nameFr: "Pizza Margherita",
            nameAr: "بيتزا مارغريتا",
            descFr: "Sauce tomate, mozzarella, basilic frais.",
            descAr: "صلصة طماطم، موزاريلا، ريحان طازج.",
            price: "40 MAD",
            image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800",
            badges: []
        }
    ],
    gallery: [
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
        { id: 1, author: "Amine B.", rating: 5, date: "Il y a 2 jours", textFr: "Excellent rapport qualité/prix. Les burgers sont incroyables !", textAr: "قيمة ممتازة مقابل المال. البرغر لا يصدق!" },
        { id: 2, author: "Sarah M.", rating: 4, date: "Il y a 1 semaine", textFr: "Très bon service, ouvert très tard, parfait pour les fringales nocturnes.", textAr: "خدمة جيدة جدًا، مفتوح لوقت متأخر جدًا، مثالي للرغبة الشديدة في تناول الطعام ليلاً." },
        { id: 3, author: "Youssef K.", rating: 4, date: "Il y a 3 semaines", textFr: "J'ai commandé via Glovo, c'est arrivé chaud. Les tacos sont bien garnis.", textAr: "لقد طلبت عبر Glovo، وصل ساخنًا. التاكو محشو جيدًا." }
    ]
};
