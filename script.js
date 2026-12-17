    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            display: ['"Anton"', '"Oswald"', 'sans-serif'],
            condensed: ['"Oswald"', 'sans-serif'],
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
          },
          colors: {
            brand: {
              black: '#0D0D0D',
              card: '#161616',
              cardHover: '#1F1F1F',
              light: '#F8F8F8',
              orange: '#FF6B00',
              red: '#E52E12',
              gold: '#FFB800'
            }
          },
          animation: {
            'marquee': 'marquee 28s linear infinite',
            'marquee-fast': 'marquee 18s linear infinite',
            'pulse-ring': 'pulseRing 2s cubic-bezier(0.24, 0, 0.38, 1) infinite',
            'float': 'float 4s ease-in-out infinite',
          },
          keyframes: {
            marquee: {
              '0%': { transform: 'translateX(0%)' },
              '100%': { transform: 'translateX(-50%)' },
            },
            pulseRing: {
              '0%': { transform: 'scale(0.8)', opacity: '0.85' },
              '70%': { transform: 'scale(2.1)', opacity: '0' },
              '100%': { transform: 'scale(2.1)', opacity: '0' },
            },
            float: {
              '0%, 100%': { transform: 'translateY(0px)' },
              '50%': { transform: 'translateY(-8px)' },
            }
          }
        }
      }
    }

    // -----------------------------------------------------------------------
    // 1. COMPLETE AUTHENTIC MENU DATA (From @yours_momos Instagram)
    // -----------------------------------------------------------------------
    const MENU_ITEMS = [
      // STEAM MOMOS
      {
        id: 'plain-steam',
        name: 'Plain Chicken Steam Momos',
        category: 'Steam Momos',
        tag: 'CLASSIC',
        bestseller: false,
        desc: 'Soft hand-folded dumplings filled with juicy seasoned minced chicken & herbs.',
        img: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: '6 pcs', price: 350 },
          { label: '12 pcs', price: 650 }
        ]
      },
      {
        id: 'red-chilli-steam',
        name: 'Red Chilli Steam Momos',
        category: 'Steam Momos',
        tag: 'SPICY 🌶️',
        bestseller: true,
        desc: 'Infused with fiery red chili flakes & served with our signature smoky red chutney.',
        img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: '6 pcs', price: 350 },
          { label: '12 pcs', price: 650 }
        ]
      },
      {
        id: 'green-chilli-steam',
        name: 'Green Chilli Steam Momos',
        category: 'Steam Momos',
        tag: 'ZESTY',
        bestseller: false,
        desc: 'Fresh green chili & coriander chicken filling with tangy mint-chili dip.',
        img: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: '6 pcs', price: 350 },
          { label: '12 pcs', price: 650 }
        ]
      },
      {
        id: 'cheese-steam',
        name: 'Chicken Cheese Steam Momos',
        category: 'Steam Momos',
        tag: 'TOP SELLER',
        bestseller: true,
        desc: 'Melted mozzarella & cheddar oozing inside tender steamed chicken momos.',
        img: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: '6 pcs', price: 400 },
          { label: '12 pcs', price: 750 }
        ]
      },
      {
        id: 'bbq-steam',
        name: 'BBQ Chicken Steam Momos',
        category: 'Steam Momos',
        tag: 'SMOKY',
        bestseller: false,
        desc: 'Char-grilled smoky BBQ chicken filling glazed with tangy barbecue drizzle.',
        img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: '6 pcs', price: 400 },
          { label: '12 pcs', price: 750 }
        ]
      },
      {
        id: 'dynamite-steam',
        name: 'Dynamite Chicken Steam Momos',
        category: 'Steam Momos',
        tag: 'MUST TRY',
        bestseller: true,
        desc: 'Steamed chicken momos drenched in creamy, spicy house-made Dynamite sauce.',
        img: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: '6 pcs', price: 450 },
          { label: '12 pcs', price: 850 }
        ]
      },
      {
        id: 'alfredo-steam',
        name: 'Alfredo Chicken Steam Momos',
        category: 'Steam Momos',
        tag: 'CREAMY',
        bestseller: false,
        desc: 'Velvety garlic-parmesan Alfredo cream sauce poured over hot steamed momos.',
        img: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: '6 pcs', price: 450 },
          { label: '12 pcs', price: 850 }
        ]
      },

      // FRIED MOMOS
      {
        id: 'kurkure-fried',
        name: 'Kurkure Crunchy Fried Momos',
        category: 'Fried Momos',
        tag: 'ULTRA CRISP',
        bestseller: true,
        desc: 'Golden crispy crumb-coated fried momos with an explosive crunch in every bite.',
        img: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: '6 pcs', price: 450 },
          { label: '12 pcs', price: 850 }
        ]
      },
      {
        id: 'dynamite-fried',
        name: 'Dynamite Fried Momos',
        category: 'Fried Momos',
        tag: 'FAN FAVORITE',
        bestseller: true,
        desc: 'Crispy fried chicken momos tossed in fiery creamy Dynamite glaze & sesame.',
        img: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: '6 pcs', price: 480 },
          { label: '12 pcs', price: 890 }
        ]
      },

      // PASTA
      {
        id: 'alfredo-pasta',
        name: 'Chicken Alfredo Creamy Pasta',
        category: 'Pasta',
        tag: 'BEST SELLER',
        bestseller: true,
        desc: 'Penne tossed in rich parmesan white cream sauce, grilled chicken chunks & herbs.',
        img: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: 'Full Bowl', price: 550 }
        ]
      },
      {
        id: 'periperi-pasta',
        name: 'Spicy Peri-Peri & Cheese Pasta',
        category: 'Pasta',
        tag: 'SPICY',
        bestseller: false,
        desc: 'Fiery peri-peri cream fusion pasta loaded with melted cheese & tender chicken.',
        img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: 'Full Bowl', price: 580 }
        ]
      },

      // FRIES
      {
        id: 'masala-fries',
        name: 'Crispy Masala Fries',
        category: 'Fries',
        tag: 'CRISPY',
        bestseller: false,
        desc: 'Golden skin-on French fries dusted with chatpata Lahore street-style masala.',
        img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: 'Regular', price: 250 },
          { label: 'Large', price: 380 }
        ]
      },

      // LOADED FRIES
      {
        id: 'chicken-loaded-fries',
        name: 'Signature Chicken Loaded Fries',
        category: 'Loaded Fries',
        tag: 'LOADED 🧀',
        bestseller: true,
        desc: 'Crispy fries smothered in liquid cheddar, smoky chicken chunks, garlic mayo & herbs.',
        img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: 'Regular', price: 450 },
          { label: 'Large', price: 650 }
        ]
      },
      {
        id: 'dynamite-loaded-fries',
        name: 'Dynamite Jalapeño Loaded Fries',
        category: 'Loaded Fries',
        tag: 'SPICY CHEESE',
        bestseller: false,
        desc: 'Topped with spicy Dynamite sauce, jalapeños, crispy chicken bites & melted cheese.',
        img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=700&q=85',
        variants: [
          { label: 'Regular', price: 490 },
          { label: 'Large', price: 690 }
        ]
      }
    ];

    // -----------------------------------------------------------------------
    // 2. HERO CAROUSEL SLIDES (5 Signature Categories)
    // -----------------------------------------------------------------------
    const HERO_SLIDES = [
      {
        num: '01 / 05',
        titleMain: 'STEAM',
        titleOutline: 'MOMOS',
        watermark: 'STEAM MOMOS',
        category: 'Steam Momos',
        itemId: 'cheese-steam',
        subtitle: 'Delicate hand-folded chicken dumplings steamed fresh — Plain, Red Chilli, Green Chilli, Cheese, BBQ, Dynamite & Alfredo.',
        priceText: '6 pcs Rs. 350  |  12 pcs Rs. 650',
        img: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=900&q=85',
        callouts: ['Hand-Folded Daily', '100% Juicy Chicken Filling', 'Signature Dynamite & Chili Dip']
      },
      {
        num: '02 / 05',
        titleMain: 'FRIED KURKURE',
        titleOutline: 'MOMOS',
        watermark: 'KURKURE MOMOS',
        category: 'Fried Momos',
        itemId: 'kurkure-fried',
        subtitle: 'Extra-crunchy golden crumb crust on the outside, piping hot juicy chicken on the inside.',
        priceText: '6 pcs Rs. 450  |  12 pcs Rs. 850',
        img: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=900&q=85',
        callouts: ['Ultra-Crispy Crumb Coat', 'Fried Golden to Order', '6 pcs Rs. 450 | 12 pcs Rs. 850']
      },
      {
        num: '03 / 05',
        titleMain: 'CHICKEN ALFREDO',
        titleOutline: 'PASTA',
        watermark: 'ALFREDO PASTA',
        category: 'Pasta',
        itemId: 'alfredo-pasta',
        subtitle: 'Rich, velvety parmesan garlic cream sauce tossed with tender grilled chicken & penne.',
        priceText: 'Full Bowl Rs. 550  |  Combo Rs. 929',
        img: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=900&q=85',
        callouts: ['Rich Parmesan Cream', 'Char-Grilled Chicken', 'Pairs with Creamy Feast Platter']
      },
      {
        num: '04 / 05',
        titleMain: 'CLASSIC & MASALA',
        titleOutline: 'FRIES',
        watermark: 'MASALA FRIES',
        category: 'Fries',
        itemId: 'masala-fries',
        subtitle: 'Thick-cut crispy golden fries seasoned with our signature chatpata Lahore spice blend.',
        priceText: 'Regular Rs. 250  |  Large Rs. 380',
        img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=900&q=85',
        callouts: ['Double-Fried Crunch', 'House Masala Seasoning', 'Regular Rs. 250 | Large Rs. 380']
      },
      {
        num: '05 / 05',
        titleMain: 'LOADED CHEESE',
        titleOutline: 'FRIES',
        watermark: 'LOADED FRIES',
        category: 'Loaded Fries',
        itemId: 'chicken-loaded-fries',
        subtitle: 'Mountains of crispy fries drenched in melted cheddar, juicy chicken chunks, jalapeños & dynamite sauce.',
        priceText: 'Regular Rs. 450  |  Large Rs. 650',
        img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=900&q=85',
        callouts: ['Warm Cheddar Cheese Sauce', 'Loaded Chicken Topping', 'Jalapeño & Dynamite Drizzle']
      }
    ];

    // -----------------------------------------------------------------------
    // 3. ACCORDION CATEGORIES DATA (Section 5: Protees Vertical Numbered Tabs)
    // -----------------------------------------------------------------------
    const ACCORDION_CATEGORIES = [
      {
        num: '01',
        name: 'Steam Momos',
        tag: '7 FLAVOURS',
        priceFrom: 'From Rs. 350',
        desc: 'Plain, Red Chilli, Green Chilli, Chicken Cheese, BBQ, Dynamite & Alfredo Steam Momos.',
        img: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=700&q=85'
      },
      {
        num: '02',
        name: 'Fried Momos',
        tag: 'CRUNCHY',
        priceFrom: 'From Rs. 450',
        desc: 'Golden Kurkure Crunchy Fried Momos & Fiery Dynamite Fried Momos.',
        img: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=700&q=85'
      },
      {
        num: '03',
        name: 'Pasta',
        tag: 'CREAMY',
        priceFrom: 'From Rs. 550',
        desc: 'Chicken Alfredo Creamy Pasta & Spicy Peri-Peri Cheese Pasta.',
        img: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=700&q=85'
      },
      {
        num: '04',
        name: 'Fries',
        tag: 'CRISPY',
        priceFrom: 'From Rs. 250',
        desc: 'Hot & Crispy Lahore Masala Fries in Regular & Large portions.',
        img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=700&q=85'
      },
      {
        num: '05',
        name: 'Loaded Fries',
        tag: 'CHEESY',
        priceFrom: 'From Rs. 450',
        desc: 'Signature Chicken Loaded Fries & Dynamite Jalapeño Loaded Fries.',
        img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=700&q=85'
      }
    ];

    // -----------------------------------------------------------------------
    // 4. APPLICATION STATE
    // -----------------------------------------------------------------------
    let currentHeroIdx = 0;
    let activeAccordionIdx = 0;
    let activeMenuTab = 'BEST SELLERS';
    let selectedVariants = {}; // { itemId: variantIndex }
    let cart = []; // [{ key, name, variant, price, qty, img }]
    let orderMode = 'Delivery';
    let builderQuantities = {}; // { itemId: qty }
    let placedOrders = {
      'YM-1042': {
        id: 'YM-1042',
        status: 'OUT FOR DELIVERY',
        desc: 'Rider has picked up your hot momos from Firdous Market, Block J Gulberg III. Estimated arrival: 12 mins.'
      }
    };

    // Initialize default variant indices
    MENU_ITEMS.forEach(item => {
      selectedVariants[item.id] = 0;
    });

    // -----------------------------------------------------------------------
    // 5. HERO CAROUSEL LOGIC
    // -----------------------------------------------------------------------
    function renderHeroSlide() {
      const slide = HERO_SLIDES[currentHeroIdx];
      document.getElementById('heroSlideCounter').textContent = slide.num;
      document.getElementById('heroWatermark').innerHTML = `<span class="font-display text-[19vw] leading-none uppercase tracking-tighter text-outline-white whitespace-nowrap">${slide.watermark}</span>`;
      document.getElementById('heroSlideTitle').innerHTML = `${slide.titleMain} <span style="-webkit-text-stroke: 1.5px #FFFFFF; color: transparent;">${slide.titleOutline}</span>`;
      document.getElementById('heroSlideSubtitle').textContent = slide.subtitle;
      document.getElementById('heroPriceBadge').innerHTML = slide.priceText;
      
      const imgEl = document.getElementById('heroDishImg');
      imgEl.src = slide.img;

      document.getElementById('callout1Text').textContent = slide.callouts[0];
      document.getElementById('callout2Text').textContent = slide.callouts[1];
      document.getElementById('callout3Text').textContent = slide.callouts[2];
      document.getElementById('mCallout1').textContent = '✓ ' + slide.callouts[0];
      document.getElementById('mCallout2').textContent = '✓ ' + slide.callouts[1];

      // Render progress bars
      const dotsContainer = document.getElementById('heroDots');
      dotsContainer.innerHTML = HERO_SLIDES.map((_, idx) => `
        <button onclick="goToHeroSlide(${idx})" aria-label="Slide ${idx + 1}" class="h-1.5 rounded-full transition-all duration-300 ${idx === currentHeroIdx ? 'w-10 bg-brand-orange' : 'w-4 bg-white/25 hover:bg-white/50'}"></button>
      `).join('');
    }

    function nextHeroSlide() {
      currentHeroIdx = (currentHeroIdx + 1) % HERO_SLIDES.length;
      renderHeroSlide();
    }

    function prevHeroSlide() {
      currentHeroIdx = (currentHeroIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
      renderHeroSlide();
    }

    function goToHeroSlide(idx) {
      currentHeroIdx = idx;
      renderHeroSlide();
    }

    function quickAddHeroItem() {
      const slide = HERO_SLIDES[currentHeroIdx];
      addItemToCart(slide.itemId, 0);
    }

    function jumpToHeroCategory() {
      const slide = HERO_SLIDES[currentHeroIdx];
      jumpToMenuCategory(slide.category);
    }

    // -----------------------------------------------------------------------
    // 6. INTERACTIVE ACCORDION COLLECTION SHOWCASE (Section 5)
    // -----------------------------------------------------------------------
    function renderAccordion() {
      const container = document.getElementById('accordionContainer');
      container.innerHTML = ACCORDION_CATEGORIES.map((cat, idx) => {
        const isActive = idx === activeAccordionIdx;
        if (isActive) {
          return `
            <div onclick="setActiveAccordion(${idx})" class="accordion-panel flex-[4] rounded-3xl bg-[#0D0D0D] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 cursor-pointer shadow-xl border border-black/15 relative overflow-hidden">
              <div class="flex flex-col justify-between h-full z-10 w-full sm:w-1/2">
                <div class="flex items-center justify-between">
                  <span class="font-display text-3xl text-brand-orange">${cat.num}</span>
                  <span class="px-2.5 py-1 rounded bg-brand-orange text-white text-[10px] font-extrabold tracking-widest uppercase">${cat.tag}</span>
                </div>
                <div class="my-4">
                  <h3 class="font-display text-4xl sm:text-5xl uppercase leading-none tracking-tight">${cat.name}</h3>
                  <p class="text-xs sm:text-sm text-neutral-300 mt-2.5 leading-relaxed">${cat.desc}</p>
                  <div class="font-display text-2xl text-brand-orange mt-3">${cat.priceFrom}</div>
                </div>
                <div>
                  <button onclick="event.stopPropagation(); jumpToMenuCategory('${cat.name}')" class="inline-flex items-center gap-2 bg-white hover:bg-brand-orange text-black hover:text-white font-condensed font-bold text-xs tracking-widest uppercase px-5 py-2.5 rounded-full transition">
                    <span>VIEW ALL</span>
                    <i class="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </div>
              <div class="w-full sm:w-1/2 h-48 sm:h-full rounded-2xl overflow-hidden border border-white/10">
                <img src="${cat.img}" onerror="this.src='https://placehold.co/500x500/161616/FF6B00?text=${encodeURIComponent(cat.name)}'" alt="${cat.name}" class="w-full h-full object-cover" />
              </div>
            </div>
          `;
        } else {
          return `
            <div onclick="setActiveAccordion(${idx})" class="accordion-panel flex-1 rounded-3xl bg-[#161616] hover:bg-[#222222] text-white p-4 sm:py-6 flex lg:flex-col items-center justify-between cursor-pointer border border-black/10 transition group">
              <span class="font-display text-xl text-neutral-400 group-hover:text-brand-orange transition">${cat.num}</span>
              <span class="lg:vertical-text font-display text-xl sm:text-2xl uppercase tracking-wider text-neutral-300 group-hover:text-white transition whitespace-nowrap">
                ${cat.name}
              </span>
              <span class="w-7 h-7 rounded-full bg-white/5 group-hover:bg-brand-orange flex items-center justify-center text-[10px] transition">
                <i class="fa-solid fa-plus"></i>
              </span>
            </div>
          `;
        }
      }).join('');
    }

    function setActiveAccordion(idx) {
      activeAccordionIdx = idx;
      renderAccordion();
    }

    // -----------------------------------------------------------------------
    // 7. "TRENDING" MENU GRID WITH INTERACTIVE PORTION SELECTOR
    // -----------------------------------------------------------------------
    const MENU_TABS = ['BEST SELLERS', 'ALL', 'Steam Momos', 'Fried Momos', 'Pasta', 'Fries', 'Loaded Fries'];

    function renderMenuTabs() {
      const tabsEl = document.getElementById('menuFilterTabs');
      tabsEl.innerHTML = MENU_TABS.map(tab => {
        const active = tab === activeMenuTab;
        return `
          <button onclick="setMenuTab('${tab}')" class="px-4 py-2 rounded-full font-condensed font-bold text-xs tracking-widest uppercase whitespace-nowrap transition ${active ? 'bg-[#0D0D0D] text-white shadow-md' : 'bg-white text-neutral-600 hover:text-black border border-black/10'}">
            ${tab}
          </button>
        `;
      }).join('');
    }

    function setMenuTab(tab) {
      activeMenuTab = tab;
      renderMenuTabs();
      renderMenuGrid();
    }

    function jumpToMenuCategory(category) {
      setMenuTab(category);
      const el = document.getElementById('menu-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    function selectItemVariant(itemId, variantIdx) {
      selectedVariants[itemId] = variantIdx;
      renderMenuGrid();
    }

    function renderMenuGrid() {
      const grid = document.getElementById('menuCardsGrid');
      const filtered = MENU_ITEMS.filter(item => {
        if (activeMenuTab === 'BEST SELLERS') return item.bestseller;
        if (activeMenuTab === 'ALL') return true;
        return item.category === activeMenuTab;
      });

      grid.innerHTML = filtered.map(item => {
        const vIdx = selectedVariants[item.id] || 0;
        const currentVariant = item.variants[vIdx];

        return `
          <div class="group bg-white rounded-3xl border border-black/10 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300">
            <div>
              <!-- Studio Food Image Box -->
              <div class="relative aspect-[4/3] bg-[#141414] overflow-hidden">
                <img src="${item.img}"
                     onerror="this.src='https://placehold.co/600x450/161616/FF6B00?text=${encodeURIComponent(item.name)}'"
                     alt="${item.name}"
                     class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div class="absolute top-3 left-3 flex items-center gap-1.5">
                  <span class="px-2.5 py-1 rounded-full bg-[#0D0D0D]/85 backdrop-blur-md text-white text-[10px] font-extrabold tracking-widest uppercase">
                    ${item.tag}
                  </span>
                </div>
                <div class="absolute bottom-3 left-3">
                  <span class="px-2.5 py-0.5 rounded bg-brand-orange text-white text-[10px] font-extrabold uppercase tracking-wider">
                    ${item.category}
                  </span>
                </div>
              </div>

              <!-- Card Details -->
              <div class="p-5 pb-3">
                <h3 class="font-display text-2xl uppercase tracking-tight leading-tight text-[#0D0D0D] group-hover:text-brand-orange transition">
                  ${item.name}
                </h3>
                <p class="text-xs text-neutral-500 mt-1.5 line-clamp-2 leading-relaxed">
                  ${item.desc}
                </p>

                <!-- Portion Selector Pills (e.g., 6 pcs vs 12 pcs) -->
                <div class="mt-4 flex items-center gap-2">
                  ${item.variants.map((v, idx) => `
                    <button type="button"
                            onclick="selectItemVariant('${item.id}', ${idx})"
                            class="flex-1 py-1.5 px-2.5 rounded-xl text-[11px] font-extrabold uppercase tracking-wider border transition ${idx === vIdx ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]' : 'bg-[#F8F8F8] text-neutral-600 border-black/10 hover:border-black/30'}">
                      ${v.label} • Rs.${v.price}
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Price & Add to Bag CTA -->
            <div class="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
              <div>
                <span class="text-[10px] font-bold text-neutral-400 uppercase block">PRICE</span>
                <span class="font-display text-2xl text-[#0D0D0D]">Rs. ${currentVariant.price}</span>
              </div>
              <button onclick="addItemToCart('${item.id}', ${vIdx})" class="inline-flex items-center gap-2 bg-brand-orange hover:bg-[#0D0D0D] text-white font-condensed font-bold text-xs tracking-widest uppercase px-5 py-3 rounded-full transition shadow-md">
                <i class="fa-solid fa-bag-shopping"></i>
                <span>ADD TO BAG</span>
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    // -----------------------------------------------------------------------
    // 8. CART, 15% DISCOUNT ENGINE & WHATSAPP CHECKOUT
    // -----------------------------------------------------------------------
    function addItemToCart(itemId, variantIdx) {
      const item = MENU_ITEMS.find(i => i.id === itemId);
      if (!item) return;
      const variant = item.variants[variantIdx || 0];
      const key = `${item.id}_${variant.label}`;

      const existing = cart.find(c => c.key === key);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          key,
          name: item.name,
          variant: variant.label,
          price: variant.price,
          qty: 1,
          img: item.img
        });
      }

      updateCartUI();
      showToast(`Added ${item.name} (${variant.label}) to bag!`);
    }

    function addPlatterToCart(title, price, img) {
      const key = `platter_${title.replace(/\s+/g, '_')}`;
      const existing = cart.find(c => c.key === key);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          key,
          name: title,
          variant: 'Combo Platter',
          price,
          qty: 1,
          img
        });
      }
      updateCartUI();
      toggleCartDrawer(true);
      showToast(`${title} added to your bag!`);
    }

    function updateCartQty(key, delta) {
      const idx = cart.findIndex(c => c.key === key);
      if (idx === -1) return;
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
      }
      updateCartUI();
    }

    function setOrderMode(mode) {
      orderMode = mode;
      const delBtn = document.getElementById('modeDeliveryBtn');
      const takBtn = document.getElementById('modeTakeawayBtn');
      const addrInput = document.getElementById('custAddress');

      if (mode === 'Delivery') {
        delBtn.className = 'py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-brand-orange text-white transition';
        takBtn.className = 'py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider text-neutral-400 hover:text-white transition';
        addrInput.placeholder = 'Lahore Delivery Address (Block / Street / Area) *';
      } else {
        takBtn.className = 'py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-brand-orange text-white transition';
        delBtn.className = 'py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider text-neutral-400 hover:text-white transition';
        addrInput.placeholder = 'Pickup Note (Pickup at Firdous Market, Gulberg III)';
      }
      updateCartUI();
    }

    function calculateCartTotals() {
      const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      // 15% OFF automatically applied when food subtotal >= Rs. 1500
      const qualifiesDiscount = subtotal >= 1500;
      const discountAmt = qualifiesDiscount ? Math.round(subtotal * 0.15) : 0;
      const deliveryFee = (subtotal === 0 || orderMode === 'Takeaway') ? 0 : 150;
      const grandTotal = subtotal - discountAmt + deliveryFee;
      return { subtotal, qualifiesDiscount, discountAmt, deliveryFee, grandTotal };
    }

    function updateCartUI() {
      const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById('headerCartCount').textContent = totalItems;

      const { subtotal, qualifiesDiscount, discountAmt, deliveryFee, grandTotal } = calculateCartTotals();

      // Update 15% discount progress bar
      const progressBanner = document.getElementById('discountProgressBanner');
      if (subtotal === 0) {
        progressBanner.innerHTML = `🎁 Add items worth <strong>Rs. 1,500+</strong> to automatically unlock <strong class="text-brand-orange">15% OFF</strong>!`;
      } else if (qualifiesDiscount) {
        progressBanner.innerHTML = `🎉 <strong class="text-emerald-400">15% OFF UNLOCKED!</strong> You saved <strong>Rs. ${discountAmt.toLocaleString()}</strong> on this order.`;
      } else {
        const remaining = 1500 - subtotal;
        progressBanner.innerHTML = `🔥 Add <strong>Rs. ${remaining.toLocaleString()}</strong> more food to unlock <strong class="text-brand-orange">15% OFF</strong>!`;
      }

      // Render Cart Items
      const itemsContainer = document.getElementById('cartItemsContainer');
      if (cart.length === 0) {
        itemsContainer.innerHTML = `
          <div class="h-full flex flex-col items-center justify-center text-center py-12 text-neutral-500">
            <i class="fa-solid fa-bowl-food text-4xl text-neutral-700 mb-3"></i>
            <p class="font-bold text-sm text-neutral-300">Your momo bag is empty!</p>
            <p class="text-xs mt-1 max-w-xs">Add hot steam momos, kurkure momos, Alfredo pasta, or loaded fries to get started.</p>
          </div>
        `;
      } else {
        itemsContainer.innerHTML = cart.map(item => `
          <div class="bg-[#1A1A1A] border border-white/10 rounded-2xl p-3 flex items-center gap-3">
            <img src="${item.img}" onerror="this.src='https://placehold.co/100x100/161616/FF6B00?text=YM'" alt="${item.name}" class="w-14 h-14 rounded-xl object-cover shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="text-xs font-extrabold text-white truncate">${item.name}</div>
              <div class="text-[11px] text-neutral-400">${item.variant} • Rs. ${item.price}</div>
              <div class="text-xs font-bold text-brand-orange mt-0.5">Rs. ${(item.price * item.qty).toLocaleString()}</div>
            </div>
            <div class="flex items-center gap-2 bg-[#0D0D0D] border border-white/10 rounded-full px-2 py-1">
              <button onclick="updateCartQty('${item.key}', -1)" class="w-6 h-6 rounded-full hover:bg-white/10 text-xs font-bold flex items-center justify-center">-</button>
              <span class="text-xs font-extrabold min-w-[14px] text-center">${item.qty}</span>
              <button onclick="updateCartQty('${item.key}', 1)" class="w-6 h-6 rounded-full hover:bg-brand-orange text-xs font-bold flex items-center justify-center">+</button>
            </div>
          </div>
        `).join('');
      }

      // Totals
      document.getElementById('cartSubtotal').textContent = `Rs. ${subtotal.toLocaleString()}`;
      const discRow = document.getElementById('cartDiscountRow');
      if (qualifiesDiscount) {
        discRow.classList.remove('hidden');
        discRow.classList.add('flex');
        document.getElementById('cartDiscountAmt').textContent = `- Rs. ${discountAmt.toLocaleString()}`;
      } else {
        discRow.classList.add('hidden');
        discRow.classList.remove('flex');
      }
      document.getElementById('cartDeliveryFee').textContent = deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`;
      document.getElementById('cartGrandTotal').textContent = `Rs. ${grandTotal.toLocaleString()}`;
    }

    function toggleCartDrawer(open) {
      const overlay = document.getElementById('cartDrawerOverlay');
      const drawer = document.getElementById('cartDrawer');
      if (open) {
        overlay.classList.remove('hidden');
        setTimeout(() => {
          overlay.classList.remove('opacity-0');
          drawer.classList.remove('translate-x-full');
        }, 10);
      } else {
        overlay.classList.add('opacity-0');
        drawer.classList.add('translate-x-full');
        setTimeout(() => overlay.classList.add('hidden'), 300);
      }
    }

    function checkoutViaWhatsApp() {
      if (cart.length === 0) {
        showToast('Please add at least one item to your bag first.', 'error');
        return;
      }
      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      const address = document.getElementById('custAddress').value.trim();

      if (!name || !phone || (orderMode === 'Delivery' && !address)) {
        showToast('Please enter your Name, Phone, and Lahore Address.', 'error');
        return;
      }

      const { subtotal, qualifiesDiscount, discountAmt, deliveryFee, grandTotal } = calculateCartTotals();
      const orderId = 'YM-' + Math.floor(1000 + Math.random() * 9000);

      // Save for live tracker
      placedOrders[orderId] = {
        id: orderId,
        status: 'PREPARING IN KITCHEN',
        desc: `Order for ${name} (${orderMode}) received! Chef is freshly steaming & packing your order at Firdous Market, Gulberg III.`
      };

      const itemLines = cart.map((c, i) => `${i + 1}. ${c.name} (${c.variant}) x${c.qty} = Rs. ${c.price * c.qty}`).join('%0A');
      const msg = `*NEW ORDER — YOURS MOMOS*%0A` +
                  `*Order ID:* ${orderId}%0A` +
                  `*Type:* ${orderMode}%0A` +
                  `*Name:* ${name}%0A` +
                  `*Phone:* ${phone}%0A` +
                  `*Address:* ${orderMode === 'Takeaway' ? 'Takeaway at Firdous Market, Gulberg III' : address}%0A%0A` +
                  `*ITEMS:*%0A${itemLines}%0A%0A` +
                  `Subtotal: Rs. ${subtotal}%0A` +
                  (qualifiesDiscount ? `15% Discount: -Rs. ${discountAmt}%0A` : '') +
                  `Delivery: Rs. ${deliveryFee}%0A` +
                  `*TOTAL PAYABLE: Rs. ${grandTotal}*`;

      window.open(`https://wa.me/923298830406?text=${msg}`, '_blank');
      showToast(`WhatsApp order ${orderId} generated! You can also track it in the footer.`);
    }

    function placeInstantOrder() {
      if (cart.length === 0) {
        showToast('Please add at least one item to your bag first.', 'error');
        return;
      }
      const name = document.getElementById('custName').value.trim() || 'Valued Guest';
      const orderId = 'YM-' + Math.floor(1000 + Math.random() * 9000);
      placedOrders[orderId] = {
        id: orderId,
        status: 'PREPARING IN KITCHEN',
        desc: `Order #${orderId} for ${name} (${orderMode}) is being freshly prepared at Firdous Market, Block J Gulberg III.`
      };

      cart = [];
      updateCartUI();
      toggleCartDrawer(false);
      document.getElementById('trackOrderInput').value = orderId;
      scrollToTracker();
      handleTrackOrder(new Event('submit'));
      showToast(`Order ${orderId} placed! Live tracking updated below.`);
    }

    // -----------------------------------------------------------------------
    // 9. CUSTOM PLATTER BUILDER MODAL ("MAKE YOUR OWN PLATTER — 15% OFF")
    // -----------------------------------------------------------------------
    function openPlatterBuilder() {
      const modal = document.getElementById('platterBuilderModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      renderBuilderItems();
    }

    function closePlatterBuilder() {
      const modal = document.getElementById('platterBuilderModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function renderBuilderItems() {
      const list = document.getElementById('builderItemsList');
      list.innerHTML = MENU_ITEMS.map(item => {
        const baseVar = item.variants[0];
        const qty = builderQuantities[item.id] || 0;
        return `
          <div class="bg-[#1C1C1C] border border-white/10 rounded-2xl p-3.5 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <img src="${item.img}" onerror="this.src='https://placehold.co/100x100/161616/FF6B00?text=YM'" alt="${item.name}" class="w-12 h-12 rounded-xl object-cover shrink-0" />
              <div class="min-w-0">
                <div class="text-xs sm:text-sm font-bold text-white truncate">${item.name}</div>
                <div class="text-[11px] text-neutral-400">${baseVar.label} • <span class="text-brand-orange font-bold">Rs. ${baseVar.price}</span></div>
              </div>
            </div>
            <div class="flex items-center gap-2 bg-[#0D0D0D] border border-white/10 rounded-full px-2.5 py-1">
              <button onclick="changeBuilderQty('${item.id}', -1)" class="w-6 h-6 rounded-full hover:bg-white/10 text-xs font-bold">-</button>
              <span class="text-xs font-extrabold min-w-[16px] text-center">${qty}</span>
              <button onclick="changeBuilderQty('${item.id}', 1)" class="w-6 h-6 rounded-full hover:bg-brand-orange text-xs font-bold">+</button>
            </div>
          </div>
        `;
      }).join('');
      updateBuilderTotals();
    }

    function changeBuilderQty(itemId, delta) {
      builderQuantities[itemId] = Math.max(0, (builderQuantities[itemId] || 0) + delta);
      renderBuilderItems();
    }

    function updateBuilderTotals() {
      let rawTotal = 0;
      MENU_ITEMS.forEach(item => {
        const qty = builderQuantities[item.id] || 0;
        if (qty > 0) rawTotal += item.variants[0].price * qty;
      });

      const statusEl = document.getElementById('builderStatusText');
      const totalEl = document.getElementById('builderTotalDisplay');
      const origEl = document.getElementById('builderOriginalDisplay');

      if (rawTotal >= 1500) {
        const discounted = Math.round(rawTotal * 0.85);
        statusEl.innerHTML = `🎉 <span class="text-emerald-400">15% OFF APPLIED!</span> You unlocked the custom platter deal.`;
        totalEl.textContent = `Rs. ${discounted.toLocaleString()}`;
        origEl.textContent = `Rs. ${rawTotal.toLocaleString()}`;
        origEl.classList.remove('hidden');
      } else {
        const needed = 1500 - rawTotal;
        statusEl.innerHTML = `Add <span class="text-brand-orange">Rs. ${needed.toLocaleString()}</span> more to unlock <span class="text-emerald-400">15% OFF</span>!`;
        totalEl.textContent = `Rs. ${rawTotal.toLocaleString()}`;
        origEl.classList.add('hidden');
      }
    }

    function addCustomPlatterToCart() {
      let addedCount = 0;
      MENU_ITEMS.forEach(item => {
        const qty = builderQuantities[item.id] || 0;
        if (qty > 0) {
          const baseVar = item.variants[0];
          const key = `${item.id}_${baseVar.label}`;
          const existing = cart.find(c => c.key === key);
          if (existing) existing.qty += qty;
          else {
            cart.push({
              key,
              name: item.name,
              variant: baseVar.label,
              price: baseVar.price,
              qty,
              img: item.img
            });
          }
          addedCount += qty;
        }
      });

      if (addedCount === 0) {
        showToast('Select at least 1 item to build your platter!', 'error');
        return;
      }

      builderQuantities = {};
      updateCartUI();
      closePlatterBuilder();
      toggleCartDrawer(true);
      showToast('Custom platter items added to your bag!');
    }

    // -----------------------------------------------------------------------
    // 10. SEARCH & ORDER TRACKER UTILITIES
    // -----------------------------------------------------------------------
    function openSearchModal() {
      const modal = document.getElementById('searchModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.getElementById('quickSearchInput').focus();
      renderSearchResults();
    }

    function closeSearchModal() {
      const modal = document.getElementById('searchModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function renderSearchResults() {
      const q = document.getElementById('quickSearchInput').value.toLowerCase().trim();
      const results = MENU_ITEMS.filter(i => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q));
      const container = document.getElementById('quickSearchResults');

      container.innerHTML = results.map(item => `
        <div class="flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-white/5 transition">
          <div class="flex items-center gap-3 min-w-0">
            <img src="${item.img}" onerror="this.src='https://placehold.co/80x80/161616/FF6B00?text=YM'" alt="${item.name}" class="w-11 h-11 rounded-xl object-cover" />
            <div class="min-w-0">
              <div class="text-xs font-bold text-white truncate">${item.name}</div>
              <div class="text-[11px] text-neutral-400">${item.category} • From Rs. ${item.variants[0].price}</div>
            </div>
          </div>
          <button onclick="addItemToCart('${item.id}', 0); closeSearchModal();" class="shrink-0 px-3.5 py-1.5 rounded-full bg-brand-orange hover:bg-white text-white hover:text-black font-condensed font-bold text-xs uppercase transition">
            + ADD
          </button>
        </div>
      `).join('');
    }

    function scrollToTracker() {
      const el = document.getElementById('order-tracker-box');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => document.getElementById('trackOrderInput').focus(), 400);
      }
    }

    function handleTrackOrder(e) {
      if (e) e.preventDefault();
      const raw = document.getElementById('trackOrderInput').value.trim().toUpperCase();
      const card = document.getElementById('trackResultCard');
      const idEl = document.getElementById('trackResultId');
      const badgeEl = document.getElementById('trackResultBadge');
      const descEl = document.getElementById('trackResultDesc');

      if (!raw) {
        showToast('Enter an Order ID (e.g. YM-1042) to track.', 'error');
        return;
      }

      card.classList.remove('hidden');
      if (placedOrders[raw]) {
        idEl.textContent = `ORDER #${placedOrders[raw].id}`;
        badgeEl.textContent = placedOrders[raw].status;
        descEl.textContent = placedOrders[raw].desc;
      } else {
        idEl.textContent = `ORDER #${raw}`;
        badgeEl.textContent = 'IN KITCHEN';
        descEl.textContent = 'Your order is freshly steaming at Yours Momos, Firdous Market Gulberg III. Need instant help? Call/WhatsApp 0329-8830406.';
      }
    }

    function showToast(message, type = 'success') {
      const container = document.getElementById('toastContainer');
      const toast = document.createElement('div');
      toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border text-xs font-bold text-white transition-all duration-300 ${type === 'error' ? 'bg-brand-red border-white/20' : 'bg-[#161616] border-brand-orange/60'}`;
      toast.innerHTML = `
        <span class="w-6 h-6 rounded-full ${type === 'error' ? 'bg-black/30' : 'bg-brand-orange'} flex items-center justify-center shrink-0">
          <i class="fa-solid ${type === 'error' ? 'fa-exclamation' : 'fa-check'} text-[10px]"></i>
        </span>
        <span class="flex-1">${message}</span>
      `;
      container.appendChild(toast);
      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    // -----------------------------------------------------------------------
    // 11. INITIALIZE ON LOAD
    // -----------------------------------------------------------------------
    window.addEventListener('DOMContentLoaded', () => {
      renderHeroSlide();
      renderAccordion();
      renderMenuTabs();
      renderMenuGrid();
      updateCartUI();
    });
