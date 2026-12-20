/* =========================================================================
 * THƯ VIỆN HÌNH MINH HỌA TIẾNG VIỆT (EMOJI + SVG VẼ TAY + KHUÔN MẶT 5 DẤU THANH TR.4)
 * 100% Static, siêu nhẹ, không phụ thuộc ảnh cắt từ PDF
 * ========================================================================= */
const VnArt = (function () {
    // Quy ước màu sắc sư phạm thống nhất theo sách Tập Đánh Vần Tiếng Việt
    const COLORS = {
        onsetEarly: '#E11D48',    // Chặng 1–8: Phụ âm đầu Đỏ hồng
        vowelEarly: '#2563EB',    // Chặng 1–8: Nguyên âm Xanh dương
        onsetRime: '#2563EB',     // Chặng 9–15: Phụ âm đầu Xanh dương
        rimeNucleus: '#DC2626',   // Chặng 9–15: Cốt vần Đỏ nổi bật
        rimeCoda: '#1E293B'       // Chặng 9–15: Âm cuối Đen đậm
    };

    // Nhóm 1: Emoji rõ nét chuẩn hóa cho ~70% từ khóa toàn khóa
    const EMOJI_MAP = {
        cow: '🐄',
        fish: '🐟',
        goat: '🐐',
        chicken: '🐓',
        tiger: '🐯',
        pear: '🍐',
        umbrella: '☂️',
        pumpkin: '🎃',
        car: '🚗',
        boat: '🚤',
        bow: '🎀',
        lion: '🦁',
        shell: '🐚',
        battery: '🔋',
        chocolate: '🍫',
        leaf: '🌿',
        ruler: '📐',
        bucket: '🪣',
        cabinet: '🗄️',
        envelope: '🧧',
        family: '👪',
        baby: '👶',
        eat_baby: '🥣',
        cup: '🥤',
        flower_bud: '🌷',
        flower: '🌸',
        nurse: '👩‍⚕️',
        dog: '🐶',
        cat: '🐱',
        rabbit: '🐇',
        monkey: '🐒',
        gift: '🎁',
        crab: '🦀',
        pineapple: '🍍',
        elephant: '🐘',
        airplane: '✈️',
        apple: '🍎',
        watermelon: '🍉',
        strawberry: '🍓',
        carrot: '🥕',
        frog: '🐸',
        ant: '🐜',
        bell: '🔔',
        mango: '🥭',
        bus: '🚌',
        whale: '🐳',
        turtle: '🐢',
        horse: '🐴',
        bee: '🐝',
        bird: '🐦',
        duck: '🦆',
        sun: '☀️',
        star: '⭐',
        house: '🏠',
        tree: '🌳',
        cake: '🎂',
        book: '📖',
        pencil: '✏️',
        ball: '⚽',
        candy: '🍬',
        rice: '🍚',
        corn: '🌽',
        banana: '🍌',
        orange: '🍊',
        grape: '🍇',
        pig: '🐷',
        mouse: '🐭',
        fox: '🦊',
        bear: '🐻',
        zebra: '🦓',
        giraffe: '🦒',
        owl: '🦉',
        chick: '🐥',
        egg: '🥚',
        nest: '🪺',
        tomato: '🍅',
        coconut: '🥥',
        cucumber: '🥒',
        garlic: '🧄',
        mushroom: '🍄',
        bread: '🥖',
        milk: '🥛',
        tea: '🍵',
        coffee: '☕',
        chair: '🪑',
        key: '🔑',
        clock: '⏰',
        hat: '👒',
        shoe: '👟',
        shirt: '👕',
        glasses: '👓',
        guitar: '🎸',
        drum: '🥁',
        kite: '🪁',
        train: '🚂',
        bike: '🚲',
        ship: '⛵',
        cloud: '☁️',
        rain: '🌧️',
        fire: '🔥',
        moon: '🌙',
        rainbow: '🌈',
        lizard: '🦎',
        cricket: '🦗',
        lake: '🏞️',
        bridge: '🌉',
        // Bổ sung Emoji Phần 2 (tr. 20–30 & Đọc 108–114)
        poodle_dog: '🐩',
        wind: '🌬️',
        elder: '👴',
        dentist: '🦷',
        zoo: '🦁',
        letter: '✉️',
        rocket: '🚀',
        school: '🏫',
        city: '🏙️',
        artist: '🎨',
        beach: '🏖️',
        sleep: '😴',
        violin_artist: '🎻',
        market: '🧺',
        // Bổ sung Emoji Phần 3 (20 Vần mở tr. 33–45 & Truyện tr. 115–123)
        melon: '🍈',
        hen: '🐔',
        bat: '🦇',
        handbag: '👜',
        rice_plant: '🌾',
        buffalo: '🐃',
        tent: '⛺',
        axe: '🪓',
        sheep: '🐑',
        broom: '🧹',
        scissors: '✂️',
        toys: '🎠',
        postbox: '📮',
        dress: '👗',
        peach: '🍑',
        newspaper: '📰',
        pillow: '🛏️',
        pot: '🍲',
        mountain: '⛰️',
        deer: '🦌',
        soldier: '🪖',
        teacher: '👩‍🏫',
        tractor: '🚜',
        running: '🏃',
        hammer: '🔨',
        lock_key: '🔑',
        // Bổ sung Emoji Phần 4 (62 Vần đóng tr. 46–73)
        snake: '🐍',
        candle: '🕯️',
        lipstick: '💄',
        worm: '🪱',
        ice_cream: '🍦',
        lobster: '🦞',
        peanut: '🥜',
        daisy: '🌼',
        parrot: '🦜',
        chili: '🌶️',
        backpack: '🎒',
        sandal: '🩴',
        tire: '🛞',
        lightning: '⚡',
        doll: '🪆',
        books: '📚',
        hospital: '🏥',
        sunrise: '🌅',
        snowflake: '❄️',
        raindrop: '💧',
        spider: '🕷️',
        washing: '🫧',
        // Bổ sung Emoji Phần 5 (56 Vần phức 3–4 chữ tr. 74–99)
        circus: '🎪',
        writing: '✍️',
        faucet: '🚰',
        butterfly: '🦋',
        surfing: '🏄',
        torch: '🔦',
        mosquito: '🦟',
        yarn: '🧶',
        coat: '🧥',
        trophy: '🏆',
        tornado: '🌪️',
        night_city: '🌃',
        volleyball: '🏐',
        curly_hair: '👩‍🦱',
        start_flag: '🏁',
        fall_bump: '💥',
        long_ruler: '📏',
        love_heart: '❤️'
    };

    // Nhóm 2: Thư viện SVG vẽ tay đáng yêu cho các từ khóa đặc trưng Việt Nam
    const CUSTOM_SVGS = {
        // Lá cờ đỏ sao vàng Việt Nam
        flag_vn: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="16" y="10" width="5" height="68" rx="2.5" fill="#92400E"/>
                <circle cx="18.5" cy="10" r="4" fill="#FACC15" stroke="#B45309" stroke-width="1.5"/>
                <path d="M21 15 Q46 11 72 17 L72 52 Q46 47 21 52 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="2" stroke-linejoin="round"/>
                <polygon points="46,21 49.4,30.2 59,30.5 51.3,36.4 54,45.5 46,40 38,45.5 40.7,36.4 33,30.5 42.6,30.2" fill="#FDE047"/>
            </svg>
        `,

        // Hạt đỗ / Quả đỗ xanh (tr. 8)
        pod_bean: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M18 58 C24 26 52 16 74 26 C68 58 42 72 18 58 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
                <path d="M72 26 Q79 20 80 14" stroke="#15803D" stroke-width="3" fill="none" stroke-linecap="round"/>
                <circle cx="34" cy="52" r="8" fill="#BBF7D0" stroke="#16A34A" stroke-width="2"/>
                <circle cx="48" cy="42" r="8.5" fill="#BBF7D0" stroke="#16A34A" stroke-width="2"/>
                <circle cx="61" cy="33" r="7.5" fill="#BBF7D0" stroke="#16A34A" stroke-width="2"/>
            </svg>
        `,

        // Quả đu đủ (tr. 102)
        papaya: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 12 C28 14 20 34 23 55 C26 70 34 78 44 78 C54 78 62 70 65 55 C68 34 60 14 44 12 Z" fill="#FB923C" stroke="#C2410C" stroke-width="2.5"/>
                <ellipse cx="44" cy="49" rx="13" ry="20" fill="#FDE047"/>
                <circle cx="40" cy="42" r="2.6" fill="#334155"/><circle cx="48" cy="42" r="2.6" fill="#334155"/>
                <circle cx="44" cy="49" r="2.6" fill="#334155"/><circle cx="40" cy="56" r="2.6" fill="#334155"/>
                <circle cx="48" cy="56" r="2.6" fill="#334155"/>
                <path d="M44 12 Q47 6 53 8" stroke="#15803D" stroke-width="3" fill="none" stroke-linecap="round"/>
            </svg>
        `,

        // Bò bê (bò mẹ & bê con — tr. 101)
        cow_calf: () => `
            <svg viewBox="0 0 96 84" class="w-full h-full drop-shadow-sm">
                <ellipse cx="48" cy="76" rx="38" ry="5" fill="#86EFAC"/>
                <!-- Bò mẹ bên trái -->
                <rect x="16" y="44" width="36" height="22" rx="9" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
                <ellipse cx="28" cy="52" rx="6" ry="5" fill="#334155"/><ellipse cx="42" cy="58" rx="5" ry="4" fill="#334155"/>
                <rect x="20" y="64" width="5" height="11" rx="2" fill="#475569"/><rect x="43" y="64" width="5" height="11" rx="2" fill="#475569"/>
                <circle cx="17" cy="42" r="11" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
                <ellipse cx="14" cy="47" rx="7" ry="4.5" fill="#FBCFE8" stroke="#F472B6" stroke-width="1.2"/>
                <circle cx="14" cy="39" r="1.8" fill="#1E293B"/><circle cx="21" cy="39" r="1.8" fill="#1E293B"/>
                <path d="M10 32 Q7 25 13 28 M23 32 Q27 25 22 28" stroke="#D97706" stroke-width="2.5" fill="none" stroke-linecap="round"/>
                <!-- Bê con bên phải -->
                <rect x="59" y="54" width="23" height="14" rx="6" fill="#FEF3C7" stroke="#92400E" stroke-width="1.8"/>
                <ellipse cx="70" cy="60" rx="4" ry="3" fill="#B45309"/>
                <rect x="62" y="66" width="3.5" height="9" rx="1.5" fill="#92400E"/><rect x="76" y="66" width="3.5" height="9" rx="1.5" fill="#92400E"/>
                <circle cx="59" cy="52" r="8" fill="#FEF3C7" stroke="#92400E" stroke-width="1.8"/>
                <ellipse cx="57" cy="56" rx="5" ry="3" fill="#FBCFE8"/>
                <circle cx="57" cy="50" r="1.5" fill="#1E293B"/>
            </svg>
        `,

        // Con cò trắng (cổ cò / cò — tr. 6, 101)
        stork: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <line x1="40" y1="54" x2="36" y2="78" stroke="#EA580C" stroke-width="3" stroke-linecap="round"/>
                <line x1="49" y1="54" x2="52" y2="78" stroke="#EA580C" stroke-width="3" stroke-linecap="round"/>
                <ellipse cx="48" cy="47" rx="20" ry="13" fill="#FFFFFF" stroke="#64748B" stroke-width="2.2"/>
                <path d="M32 44 C26 30 34 20 40 20" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
                <path d="M32 44 C26 30 34 20 40 20" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
                <circle cx="38" cy="20" r="8" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
                <polygon points="30,19 14,22 30,24" fill="#F97316" stroke="#C2410C" stroke-width="1.4"/>
                <circle cx="36" cy="18.5" r="1.8" fill="#1E293B"/>
                <path d="M40 44 Q52 40 62 49 Q52 54 40 50 Z" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.5"/>
            </svg>
        `,

        // Bó cỏ xanh buộc dây vàng (tr. 101)
        bundle_grass: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M22 72 Q28 42 18 16 Q32 34 38 72 Z" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
                <path d="M34 74 Q42 36 44 12 Q52 38 52 74 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2"/>
                <path d="M48 72 Q58 38 70 18 Q64 46 62 72 Z" fill="#16A34A" stroke="#166534" stroke-width="2"/>
                <rect x="26" y="47" width="36" height="9" rx="4.5" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
                <path d="M44 56 L38 66 M44 56 L51 66" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
        `,

        // Quả na (tr. 14)
        custard_apple: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 14 L44 24" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
                <ellipse cx="53" cy="18" rx="9" ry="4.5" transform="rotate(-18 53 18)" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/>
                <path d="M44 22 C24 22 16 40 20 58 C24 72 34 78 44 78 C54 78 64 72 68 58 C72 40 64 22 44 22 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.5"/>
                <circle cx="33" cy="38" r="7" fill="#86EFAC" stroke="#16A34A" stroke-width="1.8"/>
                <circle cx="44" cy="36" r="7.5" fill="#86EFAC" stroke="#16A34A" stroke-width="1.8"/>
                <circle cx="55" cy="38" r="7" fill="#86EFAC" stroke="#16A34A" stroke-width="1.8"/>
                <circle cx="30" cy="52" r="7.5" fill="#86EFAC" stroke="#16A34A" stroke-width="1.8"/>
                <circle cx="44" cy="51" r="8" fill="#86EFAC" stroke="#16A34A" stroke-width="1.8"/>
                <circle cx="58" cy="52" r="7.5" fill="#86EFAC" stroke="#16A34A" stroke-width="1.8"/>
                <circle cx="37" cy="65" r="7" fill="#86EFAC" stroke="#16A34A" stroke-width="1.8"/>
                <circle cx="51" cy="65" r="7" fill="#86EFAC" stroke="#16A34A" stroke-width="1.8"/>
            </svg>
        `,

        // Rổ rá đan tre (tr. 15, 106)
        woven_basket: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="44" cy="30" rx="32" ry="12" fill="#FDE68A" stroke="#B45309" stroke-width="2.5"/>
                <path d="M12 30 C14 62 26 74 44 74 C62 74 74 62 76 30 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
                <path d="M16 44 Q44 54 72 44 M20 57 Q44 66 68 57" fill="none" stroke="#92400E" stroke-width="2"/>
                <path d="M28 38 L32 71 M44 41 L44 73 M60 38 L56 71" fill="none" stroke="#92400E" stroke-width="2"/>
                <ellipse cx="44" cy="30" rx="26" ry="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
            </svg>
        `,

        // Quả su su xanh (tr. 16, 106)
        chayote: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 14 C34 14 28 24 25 36 C19 52 24 72 44 76 C64 72 69 52 63 36 C60 24 54 14 44 14 Z" fill="#86EFAC" stroke="#16A34A" stroke-width="2.5"/>
                <path d="M44 16 C40 38 40 58 44 75" fill="none" stroke="#15803D" stroke-width="2" opacity="0.65"/>
                <path d="M35 20 C29 40 30 60 36 73 M53 20 C59 40 58 60 52 73" fill="none" stroke="#15803D" stroke-width="1.6" opacity="0.5"/>
                <path d="M44 14 Q48 7 54 9" stroke="#15803D" stroke-width="3" fill="none" stroke-linecap="round"/>
            </svg>
        `,

        // Củ sả (tr. 106)
        lemongrass: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M24 74 C30 56 42 40 66 16" stroke="#84CC16" stroke-width="9" stroke-linecap="round"/>
                <path d="M32 76 C40 58 52 44 74 24" stroke="#A3E635" stroke-width="8" stroke-linecap="round"/>
                <ellipse cx="26" cy="70" rx="8" ry="12" transform="rotate(34 26 70)" fill="#FEF9C3" stroke="#65A30D" stroke-width="2"/>
                <ellipse cx="35" cy="72" rx="7" ry="11" transform="rotate(34 35 72)" fill="#FEF9C3" stroke="#65A30D" stroke-width="2"/>
            </svg>
        `,

        // Con ve sầu (tr. 18, 107)
        cicada: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="32" cy="52" rx="14" ry="24" transform="rotate(18 32 52)" fill="#E0F2FE" stroke="#0284C7" stroke-width="2" opacity="0.85"/>
                <ellipse cx="56" cy="52" rx="14" ry="24" transform="rotate(-18 56 52)" fill="#E0F2FE" stroke="#0284C7" stroke-width="2" opacity="0.85"/>
                <ellipse cx="44" cy="48" rx="11" ry="22" fill="#854D0E" stroke="#422006" stroke-width="2"/>
                <circle cx="44" cy="24" r="10" fill="#A16207" stroke="#422006" stroke-width="2"/>
                <circle cx="34" cy="22" r="4" fill="#EF4444" stroke="#7F1D1D" stroke-width="1.4"/>
                <circle cx="54" cy="22" r="4" fill="#EF4444" stroke="#7F1D1D" stroke-width="1.4"/>
            </svg>
        `,

        // Con tò vò (tr. 107)
        wasp: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="35" cy="28" rx="14" ry="8" transform="rotate(-24 35 28)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2"/>
                <ellipse cx="52" cy="28" rx="14" ry="8" transform="rotate(24 52 28)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2"/>
                <ellipse cx="56" cy="54" rx="16" ry="10" transform="rotate(14 56 54)" fill="#FACC15" stroke="#713F12" stroke-width="2"/>
                <path d="M48 47 L46 62 M56 46 L54 63 M64 49 L62 62" stroke="#1E293B" stroke-width="3"/>
                <circle cx="32" cy="47" r="9" fill="#F59E0B" stroke="#713F12" stroke-width="2"/>
                <circle cx="29" cy="45" r="2" fill="#1E293B"/>
            </svg>
        `,

        // Kệ gỗ (tr. 104)
        wood_shelf: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="14" y="16" width="6" height="58" rx="2" fill="#92400E"/>
                <rect x="68" y="16" width="6" height="58" rx="2" fill="#92400E"/>
                <rect x="12" y="24" width="64" height="7" rx="2" fill="#D97706" stroke="#78350F" stroke-width="1.6"/>
                <rect x="12" y="46" width="64" height="7" rx="2" fill="#D97706" stroke="#78350F" stroke-width="1.6"/>
                <rect x="12" y="66" width="64" height="7" rx="2" fill="#D97706" stroke="#78350F" stroke-width="1.6"/>
                <rect x="24" y="33" width="9" height="13" rx="1.5" fill="#EF4444"/><rect x="35" y="35" width="8" height="11" rx="1.5" fill="#3B82F6"/>
                <circle cx="56" cy="40" r="6" fill="#34D399"/>
            </svg>
        `,

        // Bể cá (tr. 101)
        fish_tank: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="12" y="22" width="64" height="48" rx="8" fill="#BAE6FD" stroke="#0284C7" stroke-width="3"/>
                <path d="M14 34 Q32 29 48 34 Q64 38 74 33 L74 68 L14 68 Z" fill="#38BDF8" opacity="0.5"/>
                <ellipse cx="42" cy="48" rx="12" ry="7" fill="#FB923C" stroke="#C2410C" stroke-width="1.8"/>
                <polygon points="53,48 63,41 63,55" fill="#F97316"/>
                <circle cx="36" cy="46" r="1.8" fill="#1E293B"/>
                <circle cx="28" cy="40" r="2.5" fill="#FFFFFF" opacity="0.8"/>
                <circle cx="25" cy="33" r="1.8" fill="#FFFFFF" opacity="0.8"/>
            </svg>
        `,

        // Bà bế bé (tr. 101)
        grandma_baby: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <!-- Tóc búi bà -->
                <circle cx="38" cy="18" r="8" fill="#CBD5E1" stroke="#64748B" stroke-width="1.8"/>
                <circle cx="38" cy="33" r="14" fill="#FDE6D2" stroke="#D97706" stroke-width="1.8"/>
                <path d="M24 31 Q38 20 52 31" fill="#E2E8F0"/>
                <circle cx="33" cy="33" r="1.8" fill="#334155"/><circle cx="43" cy="33" r="1.8" fill="#334155"/>
                <path d="M34 39 Q38 43 42 39" fill="none" stroke="#E11D48" stroke-width="2" stroke-linecap="round"/>
                <path d="M22 76 C22 54 54 54 54 76 Z" fill="#F472B6" stroke="#BE185D" stroke-width="2"/>
                <!-- Em bé trong vòng tay -->
                <ellipse cx="55" cy="60" rx="14" ry="10" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.8"/>
                <circle cx="58" cy="51" r="9" fill="#FDE6D2" stroke="#D97706" stroke-width="1.6"/>
                <circle cx="55" cy="50" r="1.4" fill="#334155"/><circle cx="61" cy="50" r="1.4" fill="#334155"/>
                <path d="M56 54 Q58 56.5 60 54" fill="none" stroke="#E11D48" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
        `,

        // Ấm trà (nguyên âm â tr. 3)
        teapot: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M22 44 C12 40 12 30 22 30" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
                <path d="M62 42 Q76 38 74 52 Q72 62 62 56" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
                <ellipse cx="44" cy="52" rx="22" ry="18" fill="#38BDF8" stroke="#0369A1" stroke-width="2.5"/>
                <ellipse cx="44" cy="34" rx="13" ry="5" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
                <circle cx="44" cy="27" r="4" fill="#FACC15" stroke="#B45309" stroke-width="1.5"/>
            </svg>
        `,

        // Viên bi (nguyên âm i tr. 3)
        marble: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <circle cx="44" cy="44" r="28" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
                <path d="M24 38 Q44 24 64 46 Q46 66 24 38 Z" fill="#F472B6" opacity="0.8"/>
                <path d="M30 56 Q48 44 58 28" fill="none" stroke="#FEF08A" stroke-width="4.5" stroke-linecap="round" opacity="0.85"/>
                <ellipse cx="34" cy="31" rx="7" ry="4" transform="rotate(-28 34 31)" fill="#FFFFFF" opacity="0.85"/>
            </svg>
        `,

        // Cái lọ (nguyên âm o tr. 3 / lọ cà)
        vase: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="33" y="16" width="22" height="10" rx="4" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
                <path d="M35 26 C22 36 20 62 30 74 L58 74 C68 62 66 36 53 26 Z" fill="#FDE68A" stroke="#B45309" stroke-width="2.5"/>
                <circle cx="44" cy="52" r="9" fill="#FB7185"/>
                <circle cx="44" cy="52" r="3.5" fill="#FEF08A"/>
            </svg>
        `,

        // Xe bò (tr. 108)
        ox_cart: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="18" y="28" width="44" height="24" rx="4" fill="#D97706" stroke="#78350F" stroke-width="2.5"/>
                <line x1="62" y1="46" x2="82" y2="42" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
                <circle cx="32" cy="56" r="12" fill="#FEF3C7" stroke="#78350F" stroke-width="3.5"/>
                <circle cx="54" cy="56" r="12" fill="#FEF3C7" stroke="#78350F" stroke-width="3.5"/>
                <circle cx="32" cy="56" r="3" fill="#78350F"/><circle cx="54" cy="56" r="3" fill="#78350F"/>
            </svg>
        `,

        // Bát phở bò (Học phần 2 — tr. 27, 112)
        pho_bowl: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M26 22 Q29 15 26 10 M40 20 Q43 13 40 8 M54 22 Q57 15 54 10" fill="none" stroke="#CBD5E1" stroke-width="2.4" stroke-linecap="round"/>
                <path d="M14 42 C14 66 28 74 44 74 C60 74 74 66 74 42 Z" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.8"/>
                <path d="M26 62 Q44 68 62 62" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
                <ellipse cx="44" cy="42" rx="30" ry="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
                <path d="M24 42 Q34 37 44 42 Q54 46 64 41" fill="none" stroke="#FFFFFF" stroke-width="3.5"/>
                <ellipse cx="34" cy="40" rx="6" ry="3.2" fill="#92400E" stroke="#78350F" stroke-width="1"/>
                <ellipse cx="52" cy="42" rx="6" ry="3.2" fill="#92400E" stroke="#78350F" stroke-width="1"/>
                <circle cx="43" cy="39" r="2.6" fill="#22C55E"/><circle cx="30" cy="44" r="2.4" fill="#22C55E"/><circle cx="57" cy="39" r="2.4" fill="#22C55E"/>
                <line x1="50" y1="36" x2="76" y2="16" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
                <line x1="56" y1="38" x2="80" y2="22" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
            </svg>
        `,

        // Củ nghệ vàng (Học phần 2)
        turmeric: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M22 56 C18 44 30 34 44 36 C58 38 70 46 68 58 C66 68 52 70 40 66 C30 64 24 64 22 56 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
                <path d="M40 36 C42 22 54 18 62 24 C66 28 62 38 52 40" fill="#FBBF24" stroke="#B45309" stroke-width="2.2"/>
                <path d="M32 45 Q34 54 32 61 M46 44 Q48 54 46 63 M58 47 Q59 54 57 61" fill="none" stroke="#B45309" stroke-width="1.6" opacity="0.65"/>
            </svg>
        `,

        // Cái loa (Học phần 3)
        speaker: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <polygon points="22,38 58,20 58,64 22,48" fill="#EF4444" stroke="#991B1B" stroke-width="2.5" stroke-linejoin="round"/>
                <rect x="14" y="36" width="10" height="14" rx="3" fill="#475569"/>
                <path d="M26 49 L32 68 L40 66 L35 50 Z" fill="#64748B"/>
                <path d="M65 34 Q72 42 65 50 M71 27 Q81 42 71 57" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
            </svg>
        `,

        // Pa tê (làm quen p tr. 112)
        pate: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="44" cy="54" rx="28" ry="14" fill="#DC2626" stroke="#991B1B" stroke-width="2.5"/>
                <rect x="16" y="36" width="56" height="18" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>
                <ellipse cx="44" cy="36" rx="28" ry="12" fill="#FCA5A5" stroke="#991B1B" stroke-width="2.2"/>
                <ellipse cx="44" cy="36" rx="21" ry="8" fill="#B45309" opacity="0.85"/>
                <text x="44" y="55" text-anchor="middle" fill="#FFF" font-size="11" font-weight="900">PA TÊ</text>
            </svg>
        `,

        // Bé bi (em bé má hồng chơi viên bi — tr. 101)
        baby_bi: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <circle cx="42" cy="36" r="22" fill="#FDE6D2" stroke="#D97706" stroke-width="2.2"/>
                <path d="M36 16 Q42 8 48 16 Q44 19 36 16 Z" fill="#78350F"/>
                <circle cx="34" cy="35" r="2.4" fill="#1E293B"/><circle cx="50" cy="35" r="2.4" fill="#1E293B"/>
                <ellipse cx="29" cy="42" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.75"/>
                <ellipse cx="55" cy="42" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.75"/>
                <path d="M37 44 Q42 49 47 44" fill="none" stroke="#E11D48" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M24 76 C24 58 60 58 60 76 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
                <circle cx="67" cy="64" r="10" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2"/>
                <path d="M62 61 Q67 56 72 64" fill="none" stroke="#FEF08A" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
        `,

        // Cá cờ (chú cá cờ vây dài rực rỡ — tr. 101)
        flag_fish: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <path d="M56 38 L82 20 C79 34 79 44 82 58 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 26 Q46 10 62 28 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.8"/>
                <path d="M34 52 Q48 68 62 50 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.8"/>
                <ellipse cx="40" cy="39" rx="24" ry="15" fill="#FB7185" stroke="#BE123C" stroke-width="2.2"/>
                <path d="M34 26 L34 52 M44 25 L44 53 M53 28 L53 50" stroke="#2563EB" stroke-width="3.5" opacity="0.7"/>
                <circle cx="24" cy="36" r="3" fill="#1E293B"/><circle cx="23" cy="35" r="1" fill="#FFF"/>
                <path d="M18 42 Q22 45 26 42" fill="none" stroke="#881337" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
        `,

        // Áo bà ba (tr. 101)
        baba_shirt: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M26 22 L12 36 L20 45 L28 38 L28 74 L60 74 L60 38 L68 45 L76 36 L62 22 L52 22 Q44 30 36 22 Z" fill="#C084FC" stroke="#7E22CE" stroke-width="2.4" stroke-linejoin="round"/>
                <line x1="44" y1="26" x2="44" y2="74" stroke="#7E22CE" stroke-width="2"/>
                <circle cx="44" cy="36" r="2" fill="#FFF"/><circle cx="44" cy="46" r="2" fill="#FFF"/><circle cx="44" cy="56" r="2" fill="#FFF"/>
                <rect x="31" y="54" width="10" height="11" rx="2.5" fill="#E9D5FF" stroke="#7E22CE" stroke-width="1.5"/>
                <rect x="47" y="54" width="10" height="11" rx="2.5" fill="#E9D5FF" stroke="#7E22CE" stroke-width="1.5"/>
            </svg>
        `,

        // Con bề bề / tôm tít (tr. 101)
        mantis_shrimp: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <path d="M16 48 Q28 28 48 30 Q68 32 76 50 L66 56 Q56 44 44 44 Q30 44 22 54 Z" fill="#FDBA74" stroke="#C2410C" stroke-width="2.2"/>
                <path d="M32 33 L30 45 M42 30 L42 44 M52 31 L54 45 M62 35 L64 49" stroke="#EA580C" stroke-width="2"/>
                <circle cx="23" cy="41" r="2.5" fill="#1E293B"/>
                <path d="M16 42 Q8 32 14 24 M19 44 Q8 46 10 56" fill="none" stroke="#C2410C" stroke-width="2" stroke-linecap="round"/>
                <polygon points="75,49 86,44 83,57" fill="#FB923C" stroke="#C2410C" stroke-width="1.6"/>
            </svg>
        `,

        // Bờ đê xanh (tr. 102)
        river_dike: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="6" y="10" width="80" height="60" rx="12" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                <circle cx="72" cy="22" r="7" fill="#FDE047"/>
                <path d="M6 52 Q36 32 62 46 L86 58 L86 70 L6 70 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2"/>
                <path d="M16 46 Q40 36 58 46 L46 70 L6 70 Z" fill="#FDE68A" stroke="#D97706" stroke-width="1.8"/>
                <path d="M52 54 Q68 50 86 58 L86 70 L46 70 Z" fill="#38BDF8"/>
            </svg>
        `,

        // Đi đò trên sông (tr. 102)
        bamboo_boat: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <path d="M10 58 Q28 52 46 58 Q64 64 82 58 L82 70 L10 70 Z" fill="#38BDF8" opacity="0.7"/>
                <path d="M16 44 Q46 52 76 44 L66 59 Q46 63 26 59 Z" fill="#B45309" stroke="#78350F" stroke-width="2.4"/>
                <path d="M36 45 Q46 28 56 45 Z" fill="#FDE68A" stroke="#92400E" stroke-width="2"/>
                <line x1="28" y1="30" x2="20" y2="62" stroke="#78350F" stroke-width="3.2" stroke-linecap="round"/>
            </svg>
        `,

        // Đi bộ (tr. 102)
        walking_kid: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M14 50 L28 36 L40 44 L44 54 L14 54 Z" fill="#EF4444" stroke="#991B1B" stroke-width="2.2" stroke-linejoin="round"/>
                <rect x="14" y="52" width="31" height="6" rx="3" fill="#FFFFFF" stroke="#991B1B" stroke-width="1.8"/>
                <path d="M44 64 L58 50 L70 58 L74 68 L44 68 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.2" stroke-linejoin="round"/>
                <rect x="44" y="66" width="31" height="6" rx="3" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.8"/>
                <path d="M20 26 Q34 18 48 26" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 5"/>
            </svg>
        `,

        // Ổ gà có trứng (tr. 103)
        hen_nest: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="33" cy="40" rx="10" ry="13" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
                <ellipse cx="55" cy="40" rx="10" ry="13" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
                <ellipse cx="44" cy="43" rx="10" ry="13" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
                <path d="M12 48 C14 70 28 76 44 76 C60 76 74 70 76 48 Q44 58 12 48 Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.5"/>
                <path d="M18 58 Q44 67 70 58 M24 67 Q44 74 64 67" fill="none" stroke="#78350F" stroke-width="2"/>
            </svg>
        `,

        // Gỗ gụ (khúc gỗ nâu bóng — tr. 103)
        old_log: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <path d="M18 28 L66 28 A12 18 0 0 1 66 64 L18 64 Z" fill="#92400E" stroke="#451A03" stroke-width="2.5"/>
                <ellipse cx="18" cy="46" rx="11" ry="18" fill="#FDE68A" stroke="#78350F" stroke-width="2.5"/>
                <ellipse cx="18" cy="46" rx="6" ry="10" fill="none" stroke="#B45309" stroke-width="1.8"/>
                <circle cx="18" cy="46" r="2.2" fill="#92400E"/>
                <path d="M36 38 Q48 35 60 39 M34 52 Q50 56 64 51" fill="none" stroke="#78350F" stroke-width="2" stroke-linecap="round"/>
            </svg>
        `,

        // Hồ cá có hoa sen (tr. 103)
        fish_pond: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <ellipse cx="46" cy="48" rx="38" ry="22" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
                <ellipse cx="46" cy="48" rx="31" ry="16" fill="#7DD3FC"/>
                <ellipse cx="28" cy="46" rx="9" ry="5" fill="#FB923C" stroke="#C2410C" stroke-width="1.5"/>
                <polygon points="36,46 43,41 43,51" fill="#F97316"/>
                <circle cx="64" cy="42" r="9" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
                <path d="M64 42 L72 38 L70 46 Z" fill="#7DD3FC"/>
                <circle cx="62" cy="36" r="4.5" fill="#F472B6"/>
            </svg>
        `,

        // Lọ cà pháo (tr. 104)
        pickled_jar: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="28" y="12" width="32" height="10" rx="4" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>
                <rect x="20" y="22" width="48" height="54" rx="14" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>
                <circle cx="34" cy="58" r="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>
                <circle cx="52" cy="58" r="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>
                <circle cx="43" cy="43" r="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>
                <path d="M39 36 Q43 32 47 36" stroke="#16A34A" stroke-width="2.5" fill="none"/>
            </svg>
        `,

        // Lá me kép (tr. 105)
        tamarind_leaf: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M18 70 Q44 44 72 18" stroke="#15803D" stroke-width="3.5" fill="none" stroke-linecap="round"/>
                <ellipse cx="29" cy="47" rx="8" ry="4" transform="rotate(-48 29 47)" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/>
                <ellipse cx="39" cy="57" rx="8" ry="4" transform="rotate(-48 39 57)" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/>
                <ellipse cx="40" cy="36" rx="8" ry="4" transform="rotate(-48 40 36)" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
                <ellipse cx="50" cy="46" rx="8" ry="4" transform="rotate(-48 50 46)" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
                <ellipse cx="52" cy="24" rx="8" ry="4" transform="rotate(-48 52 24)" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/>
                <ellipse cx="62" cy="34" rx="8" ry="4" transform="rotate(-48 62 34)" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/>
            </svg>
        `,

        // Lá hẹ xanh (tr. 104)
        chive_leaf: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M26 76 Q30 42 22 14 M36 76 Q42 40 40 12 M46 76 Q52 44 58 16 M56 76 Q60 48 70 22" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
                <rect x="24" y="54" width="38" height="8" rx="4" fill="#FB7185" stroke="#BE123C" stroke-width="1.8"/>
            </svg>
        `,

        // Bó mạ non (tr. 105)
        rice_seedling: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M30 74 Q36 42 24 14 M40 74 Q44 38 44 10 M50 74 Q54 42 64 16 M58 74 Q60 48 72 24" fill="none" stroke="#4ADE80" stroke-width="5.5" stroke-linecap="round"/>
                <rect x="28" y="48" width="32" height="8" rx="4" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
                <path d="M28 74 Q44 79 60 74" fill="none" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
            </svg>
        `,

        // Mũ nỉ có quả bông (tr. 105)
        wool_hat: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <circle cx="44" cy="18" r="9" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
                <path d="M18 58 C18 30 70 30 70 58 Z" fill="#EC4899" stroke="#9D174D" stroke-width="2.5"/>
                <path d="M32 33 Q30 46 30 58 M44 30 L44 58 M56 33 Q58 46 58 58" fill="none" stroke="#F9A8D4" stroke-width="2"/>
                <rect x="14" y="56" width="60" height="14" rx="7" fill="#F472B6" stroke="#9D174D" stroke-width="2.5"/>
            </svg>
        `,

        // Bó rạ vàng (tr. 106)
        straw_bundle: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M24 72 L30 18 L40 72 Z M38 74 L44 14 L52 74 Z M50 72 L60 18 L66 72 Z" fill="#FBBF24" stroke="#B45309" stroke-width="2" stroke-linejoin="round"/>
                <rect x="26" y="44" width="36" height="9" rx="4.5" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>
            </svg>
        `,

        // Bộ rễ cây (tr. 106)
        tree_roots: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="34" y="14" width="20" height="32" rx="4" fill="#92400E" stroke="#451A03" stroke-width="2.2"/>
                <path d="M36 44 Q24 54 14 72 M41 46 Q36 60 30 76 M47 46 Q52 60 58 76 M52 44 Q64 54 74 72" fill="none" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>
                <line x1="10" y1="46" x2="78" y2="46" stroke="#16A34A" stroke-width="3" stroke-dasharray="5 4"/>
            </svg>
        `,

        // Chim se sẻ (tr. 106)
        sparrow: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <line x1="40" y1="62" x2="38" y2="76" stroke="#EA580C" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="50" y1="62" x2="52" y2="76" stroke="#EA580C" stroke-width="2.6" stroke-linecap="round"/>
                <ellipse cx="46" cy="50" rx="20" ry="15" fill="#B45309" stroke="#78350F" stroke-width="2.2"/>
                <ellipse cx="42" cy="53" rx="12" ry="9" fill="#FEF3C7"/>
                <circle cx="32" cy="36" r="12" fill="#92400E" stroke="#451A03" stroke-width="2"/>
                <polygon points="20,35 10,39 20,42" fill="#FACC15" stroke="#B45309" stroke-width="1.4"/>
                <circle cx="29" cy="34" r="2.2" fill="#1E293B"/>
                <polygon points="63,46 78,36 74,52" fill="#78350F"/>
            </svg>
        `,

        // Sổ đỏ (tr. 106)
        red_book: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="20" y="14" width="48" height="60" rx="6" fill="#DC2626" stroke="#7F1D1D" stroke-width="2.5"/>
                <rect x="26" y="14" width="5" height="60" fill="#991B1B"/>
                <rect x="36" y="26" width="24" height="12" rx="3" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.5"/>
                <circle cx="48" cy="54" r="8" fill="#FACC15"/>
            </svg>
        `,

        // Củ từ (tr. 107)
        taro_root: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="44" cy="48" rx="22" ry="28" fill="#92400E" stroke="#451A03" stroke-width="2.5"/>
                <path d="M26 38 Q44 44 62 38 M24 52 Q44 58 64 52 M30 64 Q44 68 58 64" fill="none" stroke="#78350F" stroke-width="2"/>
                <path d="M44 20 Q40 12 34 14 M44 20 Q48 12 54 14" stroke="#22C55E" stroke-width="3" fill="none" stroke-linecap="round"/>
            </svg>
        `,

        // Tủ gỗ 2 cánh (tr. 107)
        wooden_cabinet: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="18" y="14" width="52" height="60" rx="5" fill="#B45309" stroke="#78350F" stroke-width="2.6"/>
                <rect x="23" y="20" width="20" height="44" rx="2" fill="#D97706" stroke="#78350F" stroke-width="1.8"/>
                <rect x="45" y="20" width="20" height="44" rx="2" fill="#D97706" stroke="#78350F" stroke-width="1.8"/>
                <circle cx="39" cy="42" r="2.6" fill="#FEF08A"/><circle cx="49" cy="42" r="2.6" fill="#FEF08A"/>
                <rect x="22" y="74" width="6" height="6" rx="1.5" fill="#78350F"/><rect x="60" y="74" width="6" height="6" rx="1.5" fill="#78350F"/>
            </svg>
        `,

        // Vé số (tr. 107)
        lottery_ticket: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="12" y="22" width="68" height="38" rx="7" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
                <line x1="30" y1="22" x2="30" y2="60" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/>
                <polygon points="56,28 58.5,35 66,35 60,39.5 62,46.5 56,42 50,46.5 52,39.5 46,35 53.5,35" fill="#EF4444"/>
                <text x="56" y="55" text-anchor="middle" fill="#92400E" font-size="9" font-weight="900">123456</text>
            </svg>
        `,

        // Lò xo (tr. 108)
        spring_coil: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M22 22 C22 14 66 14 66 22 C66 30 22 30 22 38 C22 46 66 46 66 54 C66 62 22 62 22 70 C22 76 66 76 66 70" fill="none" stroke="#475569" stroke-width="5.5" stroke-linecap="round"/>
                <path d="M22 22 C22 14 66 14 66 22 C66 30 22 30 22 38 C22 46 66 46 66 54 C66 62 22 62 22 70" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
            </svg>
        `,

        // Sa Pa — núi mây xanh (tr. 112)
        sapa_mountain: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="6" y="10" width="80" height="60" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
                <polygon points="10,70 36,24 62,70" fill="#16A34A" stroke="#14532D" stroke-width="2" stroke-linejoin="round"/>
                <polygon points="40,70 64,30 86,70" fill="#22C55E" stroke="#14532D" stroke-width="2" stroke-linejoin="round"/>
                <ellipse cx="32" cy="24" rx="14" ry="6" fill="#FFFFFF" opacity="0.92"/>
                <ellipse cx="64" cy="24" rx="12" ry="5" fill="#FFFFFF" opacity="0.92"/>
            </svg>
        `,

        /* =================== SVG PHẦN 2 (tr. 20–30 & ĐỌC 108–114) =================== */

        // Lá tre xanh (tr. 30, 114)
        bamboo_leaf: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="24" y="12" width="10" height="64" rx="4" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/>
                <line x1="23" y1="32" x2="35" y2="32" stroke="#15803D" stroke-width="2.5"/>
                <line x1="23" y1="54" x2="35" y2="54" stroke="#15803D" stroke-width="2.5"/>
                <path d="M34 32 Q54 16 74 18 Q58 34 34 32 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <path d="M34 34 Q58 30 76 40 Q54 46 34 34 Z" fill="#16A34A" stroke="#14532D" stroke-width="1.8"/>
                <path d="M34 54 Q52 44 68 54 Q50 64 34 54 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/>
                <path d="M24 44 Q12 36 8 46 Q14 54 24 44 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
            </svg>
        `,

        // Cá trê có râu dài (tr. 114)
        catfish: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <path d="M58 40 L84 26 C80 38 80 44 84 54 Z" fill="#475569" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>
                <path d="M28 28 Q48 16 66 32" fill="#64748B" stroke="#1E293B" stroke-width="2"/>
                <ellipse cx="42" cy="40" rx="26" ry="13" fill="#475569" stroke="#1E293B" stroke-width="2.2"/>
                <ellipse cx="42" cy="45" rx="18" ry="6" fill="#CBD5E1" opacity="0.8"/>
                <circle cx="24" cy="36" r="2.6" fill="#FDE047"/><circle cx="24" cy="36" r="1.2" fill="#0F172A"/>
                <!-- Râu cá trê đặc trưng -->
                <path d="M18 42 Q8 34 6 24 M17 44 Q6 46 4 56 M20 46 Q12 56 14 66" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>
            </svg>
        `,

        // Quả khế 5 múi vàng xanh (tr. 113)
        starfruit: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 10 L44 18" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
                <ellipse cx="34" cy="46" rx="18" ry="26" fill="#A3E635" stroke="#4D7C0F" stroke-width="2.2"/>
                <ellipse cx="34" cy="46" rx="9" ry="25" fill="#FDE047" stroke="#65A30D" stroke-width="1.8"/>
                <!-- Lát cắt hình ngôi sao 5 cánh -->
                <polygon points="62,36 66,47 78,47 68,54 72,66 62,59 52,66 56,54 46,47 58,47" fill="#FEF08A" stroke="#65A30D" stroke-width="2.2" stroke-linejoin="round"/>
                <circle cx="62" cy="52" r="2.2" fill="#92400E"/>
            </svg>
        `,

        // Tổ quạ trên cành cây (tr. 113)
        crow_nest: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <line x1="10" y1="68" x2="78" y2="62" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
                <!-- Chú quạ đen đậu trên tổ -->
                <ellipse cx="44" cy="36" rx="15" ry="12" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
                <circle cx="34" cy="24" r="9" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
                <polygon points="25,23 14,27 25,29" fill="#F59E0B" stroke="#B45309" stroke-width="1.4"/>
                <circle cx="32" cy="22" r="2" fill="#FDE047"/>
                <polygon points="57,34 72,26 68,40" fill="#334155"/>
                <!-- Tổ rơm cành khô -->
                <path d="M16 48 C18 68 30 72 44 72 C58 72 70 68 72 48 Q44 56 16 48 Z" fill="#B45309" stroke="#78350F" stroke-width="2.4"/>
                <path d="M22 57 Q44 65 66 57 M26 64 Q44 70 62 64" fill="none" stroke="#FDE68A" stroke-width="2"/>
            </svg>
        `,

        // Chú nghé tơ (trâu con — tr. 110)
        calf_buffalo: () => `
            <svg viewBox="0 0 92 84" class="w-full h-full drop-shadow-sm">
                <ellipse cx="46" cy="75" rx="34" ry="5" fill="#86EFAC"/>
                <rect x="26" y="42" width="44" height="24" rx="10" fill="#64748B" stroke="#334155" stroke-width="2.2"/>
                <rect x="30" y="62" width="6" height="13" rx="2.5" fill="#475569"/>
                <rect x="40" y="62" width="6" height="13" rx="2.5" fill="#475569"/>
                <rect x="54" y="62" width="6" height="13" rx="2.5" fill="#475569"/>
                <rect x="62" y="62" width="6" height="13" rx="2.5" fill="#475569"/>
                <path d="M70 48 Q78 52 76 62" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
                <!-- Đầu nghé con với cặp sừng nhú đáng yêu -->
                <circle cx="24" cy="40" r="13" fill="#64748B" stroke="#334155" stroke-width="2.2"/>
                <path d="M15 30 Q10 21 18 25 M32 30 Q38 21 30 25" fill="none" stroke="#CBD5E1" stroke-width="3.5" stroke-linecap="round"/>
                <ellipse cx="20" cy="45" rx="8" ry="5" fill="#94A3B8" stroke="#334155" stroke-width="1.5"/>
                <circle cx="19" cy="36" r="2" fill="#0F172A"/><circle cx="27" cy="36" r="2" fill="#0F172A"/>
                <circle cx="17" cy="45" r="1.4" fill="#334155"/><circle cx="23" cy="45" r="1.4" fill="#334155"/>
            </svg>
        `,

        // Ghế đá bờ hồ (tr. 109)
        stone_bench: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <ellipse cx="46" cy="70" rx="38" ry="6" fill="#86EFAC"/>
                <!-- Tựa lưng cong đá mài -->
                <rect x="14" y="20" width="64" height="16" rx="5" fill="#E2E8F0" stroke="#64748B" stroke-width="2.4"/>
                <line x1="22" y1="28" x2="70" y2="28" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 4"/>
                <!-- Mặt ghế đá -->
                <rect x="10" y="40" width="72" height="12" rx="4" fill="#CBD5E1" stroke="#475569" stroke-width="2.4"/>
                <!-- Hai chân ghế đá vững chắc -->
                <rect x="20" y="52" width="10" height="18" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="2"/>
                <rect x="62" y="52" width="10" height="18" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="2"/>
            </svg>
        `,

        // Giỏ cá đan tre (tr. 109)
        fish_basket: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <!-- Đuôi và thân cá ló ra khỏi giỏ -->
                <ellipse cx="40" cy="30" rx="14" ry="8" transform="rotate(-24 40 30)" fill="#38BDF8" stroke="#0369A1" stroke-width="2"/>
                <polygon points="52,22 66,14 62,30" fill="#0EA5E9" stroke="#0369A1" stroke-width="1.8"/>
                <circle cx="33" cy="31" r="2" fill="#0F172A"/>
                <!-- Thân giỏ tre đan -->
                <path d="M22 36 L66 36 C72 56 64 74 44 74 C24 74 16 56 22 36 Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.5"/>
                <ellipse cx="44" cy="36" rx="22" ry="6" fill="#FDE68A" stroke="#92400E" stroke-width="2.2"/>
                <path d="M22 50 Q44 58 66 50 M26 62 Q44 68 62 62" fill="none" stroke="#78350F" stroke-width="2"/>
                <path d="M34 42 L36 72 M44 42 L44 74 M54 42 L52 72" fill="none" stroke="#78350F" stroke-width="2"/>
            </svg>
        `,

        // Xe chỉ / Cuộn chỉ màu (tr. 108)
        spinning_wheel: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <!-- Cuộn chỉ gỗ quay tròn -->
                <rect x="20" y="16" width="48" height="10" rx="4" fill="#D97706" stroke="#78350F" stroke-width="2.2"/>
                <rect x="20" y="62" width="48" height="10" rx="4" fill="#D97706" stroke="#78350F" stroke-width="2.2"/>
                <rect x="27" y="26" width="34" height="36" fill="#EC4899" stroke="#9D174D" stroke-width="2"/>
                <line x1="27" y1="34" x2="61" y2="34" stroke="#FBCFE8" stroke-width="2.5"/>
                <line x1="27" y1="44" x2="61" y2="44" stroke="#FBCFE8" stroke-width="2.5"/>
                <line x1="27" y1="54" x2="61" y2="54" stroke="#FBCFE8" stroke-width="2.5"/>
                <!-- Sợi chỉ uốn lượn + kim khâu -->
                <path d="M61 48 Q78 52 74 68 Q70 78 56 76" fill="none" stroke="#DB2777" stroke-width="3" stroke-linecap="round"/>
            </svg>
        `,

        // Chú thợ nề xây tường gạch (tr. 114)
        mason: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <!-- Tường gạch đỏ bên phải -->
                <rect x="52" y="42" width="28" height="32" rx="3" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>
                <line x1="52" y1="52" x2="80" y2="52" stroke="#FEE2E2" stroke-width="2"/>
                <line x1="52" y1="62" x2="80" y2="62" stroke="#FEE2E2" stroke-width="2"/>
                <line x1="66" y1="42" x2="66" y2="52" stroke="#FEE2E2" stroke-width="2"/>
                <line x1="60" y1="52" x2="60" y2="62" stroke="#FEE2E2" stroke-width="2"/>
                <line x1="72" y1="62" x2="72" y2="74" stroke="#FEE2E2" stroke-width="2"/>
                <!-- Chú thợ nề đội mũ bảo hộ vàng cầm bay xây -->
                <circle cx="30" cy="34" r="12" fill="#FDE6D2" stroke="#D97706" stroke-width="2"/>
                <path d="M16 30 C16 18 44 18 44 30 Z" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
                <rect x="14" y="29" width="32" height="4" rx="2" fill="#EAB308" stroke="#B45309" stroke-width="1.5"/>
                <circle cx="26" cy="35" r="1.8" fill="#1E293B"/><circle cx="34" cy="35" r="1.8" fill="#1E293B"/>
                <path d="M26 40 Q30 43 34 40" fill="none" stroke="#E11D48" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M16 74 C16 52 44 52 44 74 Z" fill="#2563EB" stroke="#1E40AF" stroke-width="2"/>
                <polygon points="44,50 56,42 52,56" fill="#94A3B8" stroke="#475569" stroke-width="1.6"/>
            </svg>
        `,

        // Lá khô mùa thu (tr. 111)
        dry_leaf: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M20 68 C16 40 36 16 68 18 C70 48 48 70 20 68 Z" fill="#D97706" stroke="#78350F" stroke-width="2.5"/>
                <path d="M14 74 L62 24" stroke="#78350F" stroke-width="2.8" stroke-linecap="round"/>
                <path d="M32 56 L28 42 M44 44 L40 30 M44 44 L58 40 M34 54 L48 52" stroke="#92400E" stroke-width="2" stroke-linecap="round"/>
                <ellipse cx="64" cy="64" rx="12" ry="7" transform="rotate(-24 64 64)" fill="#F59E0B" stroke="#92400E" stroke-width="1.8"/>
            </svg>
        `,

        // Giá đỗ trắng giòn (tr. 109)
        bean_sprouts: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M26 70 Q20 46 32 24" fill="none" stroke="#F8FAFC" stroke-width="6" stroke-linecap="round"/>
                <path d="M26 70 Q20 46 32 24" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
                <path d="M44 74 Q50 48 42 22" fill="none" stroke="#F8FAFC" stroke-width="6" stroke-linecap="round"/>
                <path d="M44 74 Q50 48 42 22" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
                <path d="M60 72 Q68 48 56 28" fill="none" stroke="#F8FAFC" stroke-width="6" stroke-linecap="round"/>
                <path d="M60 72 Q68 48 56 28" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
                <circle cx="32" cy="22" r="6" fill="#FDE047" stroke="#CA8A04" stroke-width="1.8"/>
                <circle cx="42" cy="20" r="6.5" fill="#FDE047" stroke="#CA8A04" stroke-width="1.8"/>
                <circle cx="56" cy="26" r="6" fill="#FDE047" stroke="#CA8A04" stroke-width="1.8"/>
            </svg>
        `,

        // Niêu cá kho tộ (tr. 111)
        braised_fish: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M30 22 Q33 15 30 10 M46 20 Q49 13 46 8" fill="none" stroke="#CBD5E1" stroke-width="2.4" stroke-linecap="round"/>
                <path d="M14 44 C14 68 28 74 44 74 C60 74 74 68 74 44 Z" fill="#9A3412" stroke="#431407" stroke-width="2.5"/>
                <ellipse cx="44" cy="44" rx="30" ry="10" fill="#B45309" stroke="#431407" stroke-width="2.2"/>
                <ellipse cx="40" cy="44" rx="14" ry="6" fill="#D97706" stroke="#78350F" stroke-width="1.8"/>
                <polygon points="53,44 63,39 63,49" fill="#D97706" stroke="#78350F" stroke-width="1.5"/>
                <circle cx="34" cy="42" r="2.2" fill="#22C55E"/><circle cx="48" cy="46" r="2.2" fill="#EF4444"/>
            </svg>
        `,

        // Cá ngừ đại dương (tr. 110)
        tuna_fish: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <polygon points="62,40 84,22 76,40 84,58" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2" stroke-linejoin="round"/>
                <path d="M36 24 L50 14 L54 27 Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="1.8"/>
                <ellipse cx="42" cy="40" rx="26" ry="15" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2.2"/>
                <path d="M18 42 Q42 52 66 42 Q44 56 18 42 Z" fill="#E0F2FE"/>
                <circle cx="25" cy="36" r="2.8" fill="#FFFFFF"/><circle cx="25" cy="36" r="1.4" fill="#0F172A"/>
            </svg>
        `,

        // Chả quế vàng ươm trên lá chuối (tr. 113)
        cinnamon_pork: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="44" cy="56" rx="34" ry="18" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/>
                <ellipse cx="35" cy="50" rx="16" ry="11" fill="#FEF3C7" stroke="#D97706" stroke-width="3.5"/>
                <ellipse cx="53" cy="52" rx="16" ry="11" fill="#FEF3C7" stroke="#EA580C" stroke-width="3.5"/>
                <ellipse cx="44" cy="40" rx="15" ry="10" fill="#FEF9C3" stroke="#C2410C" stroke-width="3.5"/>
            </svg>
        `,

        // Con đường gồ ghề (tr. 109 — câu trùm Phù Thủy g/gh!)
        bumpy_road: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="6" y="10" width="80" height="60" rx="12" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                <path d="M6 52 Q20 34 34 48 Q48 28 62 46 Q74 34 86 48 L86 70 L6 70 Z" fill="#D97706" stroke="#78350F" stroke-width="2.5"/>
                <circle cx="24" cy="56" r="5" fill="#94A3B8" stroke="#475569" stroke-width="1.6"/>
                <circle cx="48" cy="52" r="6" fill="#CBD5E1" stroke="#475569" stroke-width="1.6"/>
                <circle cx="68" cy="58" r="5" fill="#94A3B8" stroke="#475569" stroke-width="1.6"/>
            </svg>
        `,

        // Phố cổ mái ngói đỏ (tr. 112)
        old_town: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <!-- Nhà to bên trái -->
                <rect x="12" y="30" width="36" height="40" fill="#FEF08A" stroke="#B45309" stroke-width="2"/>
                <polygon points="8,32 30,14 52,32" fill="#DC2626" stroke="#991B1B" stroke-width="2" stroke-linejoin="round"/>
                <rect x="24" y="48" width="12" height="22" rx="2" fill="#15803D"/>
                <rect x="23" y="35" width="14" height="9" rx="1.5" fill="#38BDF8" stroke="#0369A1" stroke-width="1.4"/>
                <!-- Nhà nhỏ kề bên phải -->
                <rect x="48" y="42" width="30" height="28" fill="#FED7AA" stroke="#C2410C" stroke-width="2"/>
                <polygon points="45,44 63,28 81,44" fill="#EA580C" stroke="#9A3412" stroke-width="2" stroke-linejoin="round"/>
                <rect x="58" y="53" width="10" height="17" rx="2" fill="#92400E"/>
            </svg>
        `,

        // Giò chả gói lá chuối (tr. 109, 110)
        pork_roll: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="22" y="20" width="44" height="48" rx="12" fill="#4ADE80" stroke="#15803D" stroke-width="2.5"/>
                <line x1="22" y1="36" x2="66" y2="36" stroke="#FEF08A" stroke-width="4"/>
                <line x1="22" y1="52" x2="66" y2="52" stroke="#FEF08A" stroke-width="4"/>
                <line x1="44" y1="20" x2="44" y2="68" stroke="#FEF08A" stroke-width="4"/>
                <circle cx="44" cy="44" r="10" fill="#FDE6D2" stroke="#D97706" stroke-width="2"/>
            </svg>
        `,

        // Ngã ba đường (tr. 110)
        crossroads: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="8" y="8" width="72" height="72" rx="14" fill="#BBF7D0" stroke="#16A34A" stroke-width="2"/>
                <path d="M38 80 L38 48 L12 22 L24 12 L44 34 L64 12 L76 22 L50 48 L50 80 Z" fill="#64748B" stroke="#334155" stroke-width="2"/>
                <line x1="44" y1="74" x2="44" y2="52" stroke="#FEF08A" stroke-width="3" stroke-dasharray="5 4"/>
            </svg>
        `,

        // Lá ngổ thơm (tr. 110)
        herb_ngo: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 76 L44 18" stroke="#15803D" stroke-width="3.5" stroke-linecap="round"/>
                <ellipse cx="32" cy="56" rx="12" ry="6" transform="rotate(-20 32 56)" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/>
                <ellipse cx="56" cy="56" rx="12" ry="6" transform="rotate(20 56 56)" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/>
                <ellipse cx="32" cy="38" rx="11" ry="5.5" transform="rotate(-24 32 38)" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <ellipse cx="56" cy="38" rx="11" ry="5.5" transform="rotate(24 56 38)" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <circle cx="44" cy="20" r="6" fill="#86EFAC" stroke="#15803D" stroke-width="1.8"/>
            </svg>
        `,

        // Pha lê lấp lánh (tr. 112)
        crystal_glass: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <polygon points="44,12 68,36 44,76 20,36" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="44,12 56,36 44,76 32,36" fill="#E0F2FE" opacity="0.8"/>
                <line x1="20" y1="36" x2="68" y2="36" stroke="#38BDF8" stroke-width="2"/>
                <path d="M72 18 L76 22 M76 18 L72 22 M14 20 L18 24 M18 20 L14 24" stroke="#FACC15" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
        `,

        /* =================== SVG PHẦN 3 (20 VẦN MỞ tr. 33–45 & TRUYỆN 115–123) =================== */

        // Cái loa phát thanh (vần oa — tr. 34)
        megaphone: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <polygon points="22,38 58,18 58,64 22,48" fill="#EF4444" stroke="#991B1B" stroke-width="2.5" stroke-linejoin="round"/>
                <ellipse cx="58" cy="41" rx="6" ry="22" fill="#FCA5A5" stroke="#991B1B" stroke-width="2"/>
                <rect x="13" y="36" width="10" height="14" rx="3" fill="#475569"/>
                <path d="M26 49 L32 69 L40 67 L35 50 Z" fill="#64748B" stroke="#334155" stroke-width="1.6"/>
                <path d="M68 32 Q76 41 68 50 M74 25 Q84 41 74 57" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
            </svg>
        `,

        // Lá mía / Cây mía xanh (vần ia — tr. 115)
        sugarcane: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="34" y="14" width="12" height="62" rx="4" fill="#84CC16" stroke="#3F6212" stroke-width="2.2"/>
                <line x1="33" y1="30" x2="47" y2="30" stroke="#3F6212" stroke-width="2.6"/>
                <line x1="33" y1="46" x2="47" y2="46" stroke="#3F6212" stroke-width="2.6"/>
                <line x1="33" y1="62" x2="47" y2="62" stroke="#3F6212" stroke-width="2.6"/>
                <path d="M46 28 Q66 16 78 24 Q62 34 46 32 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <path d="M34 38 Q16 26 8 36 Q20 44 34 42 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/>
                <path d="M46 48 Q66 42 76 54 Q60 58 46 52 Z" fill="#16A34A" stroke="#14532D" stroke-width="1.8"/>
            </svg>
        `,

        // Đĩa sứ hoa xanh (vần ia — tr. 115)
        porcelain_plate: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="44" cy="48" rx="34" ry="22" fill="#F8FAFC" stroke="#0284C7" stroke-width="2.8"/>
                <ellipse cx="44" cy="48" rx="24" ry="14" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="2" stroke-dasharray="4 3"/>
                <circle cx="44" cy="48" r="5" fill="#38BDF8"/>
                <circle cx="38" cy="46" r="2.5" fill="#BAE6FD"/><circle cx="50" cy="46" r="2.5" fill="#BAE6FD"/>
                <circle cx="44" cy="41" r="2.5" fill="#BAE6FD"/><circle cx="44" cy="55" r="2.5" fill="#BAE6FD"/>
            </svg>
        `,

        // Bìa vở đỏ có nhãn tên (vần ia — tr. 115)
        notebook_cover: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="18" y="12" width="52" height="64" rx="6" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
                <rect x="24" y="12" width="6" height="64" fill="#B91C1C"/>
                <rect x="35" y="24" width="28" height="18" rx="4" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="2"/>
                <line x1="39" y1="30" x2="59" y2="30" stroke="#64748B" stroke-width="2"/>
                <line x1="39" y1="36" x2="55" y2="36" stroke="#94A3B8" stroke-width="2"/>
                <polygon points="49,50 51.5,56 58,56 52.8,60 54.6,66 49,62.3 43.4,66 45.2,60 40,56 46.5,56" fill="#FDE047"/>
            </svg>
        `,

        // Ngựa gỗ bập bênh (vần ưa — tr. 116)
        wood_horse: () => `
            <svg viewBox="0 0 92 84" class="w-full h-full drop-shadow-sm">
                <path d="M12 64 Q46 78 80 64" fill="none" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>
                <rect x="28" y="38" width="36" height="16" rx="7" fill="#D97706" stroke="#78350F" stroke-width="2.2"/>
                <rect x="31" y="52" width="6" height="15" rx="2" fill="#B45309"/><rect x="55" y="52" width="6" height="15" rx="2" fill="#B45309"/>
                <path d="M28 42 L20 22 L32 18 L36 38 Z" fill="#D97706" stroke="#78350F" stroke-width="2" stroke-linejoin="round"/>
                <ellipse cx="22" cy="24" rx="8" ry="6" fill="#F59E0B" stroke="#78350F" stroke-width="2"/>
                <circle cx="22" cy="22" r="1.8" fill="#1E293B"/>
                <rect x="38" y="34" width="16" height="7" rx="3" fill="#EF4444" stroke="#991B1B" stroke-width="1.5"/>
                <path d="M64 42 Q74 44 72 54" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
            </svg>
        `,

        // Quả vải thiều đỏ hồng (vần ai — tr. 117)
        lychee: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 12 L34 34 M44 12 L56 38" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
                <ellipse cx="56" cy="20" rx="11" ry="5" transform="rotate(-18 56 20)" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <circle cx="32" cy="50" r="17" fill="#F43F5E" stroke="#BE123C" stroke-width="2.4"/>
                <circle cx="56" cy="54" r="16" fill="#FB7185" stroke="#BE123C" stroke-width="2.4"/>
                <circle cx="27" cy="46" r="2" fill="#FECDD3"/><circle cx="35" cy="44" r="2" fill="#FECDD3"/>
                <circle cx="31" cy="54" r="2" fill="#FECDD3"/><circle cx="52" cy="50" r="2" fill="#FECDD3"/>
                <circle cx="60" cy="52" r="2" fill="#FECDD3"/><circle cx="55" cy="60" r="2" fill="#FECDD3"/>
            </svg>
        `,

        // Quả ổi xanh ruột hồng (vần ôi — tr. 118)
        guava: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M36 16 L36 26" stroke="#78350F" stroke-width="3.2" stroke-linecap="round"/>
                <ellipse cx="47" cy="20" rx="10" ry="4.5" transform="rotate(-20 47 20)" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <circle cx="35" cy="50" r="22" fill="#4ADE80" stroke="#15803D" stroke-width="2.5"/>
                <!-- Nửa quả ổi cắt khoe ruột hồng -->
                <circle cx="58" cy="56" r="17" fill="#86EFAC" stroke="#15803D" stroke-width="2.2"/>
                <circle cx="58" cy="56" r="12" fill="#FDA4AF"/>
                <circle cx="54" cy="53" r="1.4" fill="#FEF08A"/><circle cx="61" cy="54" r="1.4" fill="#FEF08A"/>
                <circle cx="58" cy="60" r="1.4" fill="#FEF08A"/>
            </svg>
        `,

        // Xe nôi em bé (vần ôi — tr. 37, 118)
        baby_crib: () => `
            <svg viewBox="0 0 92 84" class="w-full h-full drop-shadow-sm">
                <path d="M18 32 L26 42" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
                <path d="M24 40 C24 62 42 64 56 64 C70 64 76 54 76 40 Z" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.5"/>
                <path d="M46 40 C46 22 72 22 76 40 Z" fill="#F472B6" stroke="#BE185D" stroke-width="2.2"/>
                <circle cx="36" cy="69" r="8" fill="#FFFFFF" stroke="#475569" stroke-width="3"/>
                <circle cx="64" cy="69" r="8" fill="#FFFFFF" stroke="#475569" stroke-width="3"/>
                <circle cx="36" cy="69" r="2.5" fill="#475569"/><circle cx="64" cy="69" r="2.5" fill="#475569"/>
            </svg>
        `,

        // Phao bơi sọc hồng trắng (vần ơi — tr. 118)
        swim_ring: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <circle cx="44" cy="44" r="30" fill="#FB7185" stroke="#BE123C" stroke-width="2.8"/>
                <path d="M44 14 L44 28 M74 44 L60 44 M44 74 L44 60 M14 44 L28 44" stroke="#FFFFFF" stroke-width="8"/>
                <circle cx="44" cy="44" r="30" fill="none" stroke="#BE123C" stroke-width="2.8"/>
                <circle cx="44" cy="44" r="14" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>
            </svg>
        `,

        // Bó củi khô buộc dây (vần ui — tr. 119)
        firewood: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="14" y="24" width="60" height="14" rx="6" fill="#92400E" stroke="#451A03" stroke-width="2"/>
                <rect x="18" y="36" width="60" height="14" rx="6" fill="#B45309" stroke="#451A03" stroke-width="2"/>
                <rect x="14" y="48" width="60" height="14" rx="6" fill="#78350F" stroke="#451A03" stroke-width="2"/>
                <circle cx="72" cy="31" r="5" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>
                <circle cx="76" cy="43" r="5" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>
                <circle cx="72" cy="55" r="5" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>
                <rect x="40" y="21" width="9" height="44" rx="3" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
            </svg>
        `,

        // Khung cửi dệt vải (vần ưi — tr. 38)
        loom: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="14" y="16" width="6" height="58" rx="2" fill="#92400E"/>
                <rect x="68" y="16" width="6" height="58" rx="2" fill="#92400E"/>
                <rect x="12" y="18" width="64" height="7" rx="2" fill="#D97706" stroke="#78350F" stroke-width="1.8"/>
                <rect x="12" y="62" width="64" height="7" rx="2" fill="#D97706" stroke="#78350F" stroke-width="1.8"/>
                <line x1="28" y1="25" x2="28" y2="62" stroke="#F472B6" stroke-width="3"/>
                <line x1="36" y1="25" x2="36" y2="62" stroke="#38BDF8" stroke-width="3"/>
                <line x1="44" y1="25" x2="44" y2="62" stroke="#FACC15" stroke-width="3"/>
                <line x1="52" y1="25" x2="52" y2="62" stroke="#4ADE80" stroke-width="3"/>
                <line x1="60" y1="25" x2="60" y2="62" stroke="#A78BFA" stroke-width="3"/>
                <rect x="20" y="42" width="48" height="18" rx="2" fill="#F472B6" stroke="#BE185D" stroke-width="1.6"/>
                <line x1="20" y1="48" x2="68" y2="48" stroke="#FEF08A" stroke-width="2.5"/>
                <line x1="20" y1="54" x2="68" y2="54" stroke="#BAE6FD" stroke-width="2.5"/>
            </svg>
        `,

        // Tàu thủy trên sóng biển (vần uy — tr. 40)
        ship_water: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="34" y="14" width="10" height="16" rx="2" fill="#EF4444" stroke="#991B1B" stroke-width="1.8"/>
                <rect x="48" y="18" width="8" height="12" rx="2" fill="#F59E0B" stroke="#B45309" stroke-width="1.8"/>
                <rect x="24" y="28" width="44" height="16" rx="4" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.2"/>
                <circle cx="34" cy="36" r="3" fill="#38BDF8"/><circle cx="46" cy="36" r="3" fill="#38BDF8"/><circle cx="58" cy="36" r="3" fill="#38BDF8"/>
                <polygon points="12,44 80,44 70,60 22,60" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.4" stroke-linejoin="round"/>
                <path d="M8 62 Q22 56 36 62 Q50 68 64 62 Q76 56 86 62 L86 72 L8 72 Z" fill="#38BDF8"/>
            </svg>
        `,

        // Chú thợ xây (vần ây — tr. 40)
        builder: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="52" y="38" width="28" height="36" rx="3" fill="#EA580C" stroke="#9A3412" stroke-width="2"/>
                <line x1="52" y1="48" x2="80" y2="48" stroke="#FFEDD5" stroke-width="2"/>
                <line x1="52" y1="58" x2="80" y2="58" stroke="#FFEDD5" stroke-width="2"/>
                <line x1="52" y1="68" x2="80" y2="68" stroke="#FFEDD5" stroke-width="2"/>
                <line x1="66" y1="38" x2="66" y2="48" stroke="#FFEDD5" stroke-width="2"/>
                <line x1="60" y1="48" x2="60" y2="58" stroke="#FFEDD5" stroke-width="2"/>
                <circle cx="30" cy="34" r="12" fill="#FDE6D2" stroke="#D97706" stroke-width="2"/>
                <path d="M16 30 C16 17 44 17 44 30 Z" fill="#F97316" stroke="#9A3412" stroke-width="2"/>
                <rect x="14" y="29" width="32" height="4" rx="2" fill="#FB923C" stroke="#9A3412" stroke-width="1.5"/>
                <circle cx="26" cy="35" r="1.8" fill="#1E293B"/><circle cx="34" cy="35" r="1.8" fill="#1E293B"/>
                <path d="M26 40 Q30 43 34 40" fill="none" stroke="#E11D48" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M16 74 C16 52 44 52 44 74 Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="2"/>
            </svg>
        `,

        // Cây cau cao vút (vần au — tr. 122)
        areca_palm: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="40" y="30" width="8" height="48" rx="3" fill="#A16207" stroke="#713F12" stroke-width="2"/>
                <line x1="40" y1="44" x2="48" y2="44" stroke="#713F12" stroke-width="1.6"/>
                <line x1="40" y1="56" x2="48" y2="56" stroke="#713F12" stroke-width="1.6"/>
                <line x1="40" y1="68" x2="48" y2="68" stroke="#713F12" stroke-width="1.6"/>
                <path d="M44 30 Q22 14 10 26 Q28 28 44 30 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <path d="M44 30 Q66 14 78 26 Q60 28 44 30 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <path d="M44 30 Q30 8 44 6 Q58 8 44 30 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/>
                <circle cx="36" cy="36" r="4" fill="#16A34A" stroke="#14532D" stroke-width="1.4"/>
                <circle cx="44" cy="38" r="4" fill="#16A34A" stroke="#14532D" stroke-width="1.4"/>
                <circle cx="52" cy="36" r="4" fill="#16A34A" stroke="#14532D" stroke-width="1.4"/>
            </svg>
        `,

        // Rau cải xanh mơn mởn (vần au — tr. 122)
        bok_choy: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M26 56 C14 38 18 16 34 18 C42 20 44 34 40 56 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.2"/>
                <path d="M62 56 C74 38 70 16 54 18 C46 20 44 34 48 56 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.2"/>
                <path d="M36 58 C28 32 34 10 44 10 C54 10 60 32 52 58 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/>
                <path d="M30 56 C30 70 36 76 44 76 C52 76 58 70 58 56 Z" fill="#ECFCCB" stroke="#65A30D" stroke-width="2.2"/>
            </svg>
        `,

        // Cái phễu (vần êu — tr. 123)
        funnel: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <polygon points="14,22 74,22 50,52 50,74 38,70 38,52" fill="#38BDF8" stroke="#0369A1" stroke-width="2.6" stroke-linejoin="round"/>
                <ellipse cx="44" cy="22" rx="30" ry="7" fill="#BAE6FD" stroke="#0369A1" stroke-width="2.4"/>
                <ellipse cx="44" cy="22" rx="20" ry="3.5" fill="#0284C7" opacity="0.45"/>
            </svg>
        `,

        // Cây nêu ngày Tết (vần êu — tr. 123)
        tet_pole: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="41" y="14" width="6" height="64" rx="2.5" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <path d="M44 14 Q28 6 20 16 Q32 18 44 16 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/>
                <path d="M44 14 Q60 6 68 16 Q56 18 44 16 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/>
                <rect x="47" y="22" width="22" height="12" rx="2" fill="#EF4444" stroke="#991B1B" stroke-width="1.8"/>
                <circle cx="58" cy="28" r="3" fill="#FDE047"/>
                <circle cx="30" cy="34" r="8" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
                <line x1="30" y1="42" x2="30" y2="50" stroke="#EF4444" stroke-width="2.5"/>
            </svg>
        `,

        // Cành cây trĩu quả (vần iu — tr. 123)
        fruit_tree: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M12 24 Q44 34 76 28" fill="none" stroke="#78350F" stroke-width="5.5" stroke-linecap="round"/>
                <ellipse cx="26" cy="20" rx="10" ry="5" transform="rotate(-15 26 20)" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
                <ellipse cx="60" cy="22" rx="10" ry="5" transform="rotate(15 60 22)" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
                <circle cx="28" cy="48" r="11" fill="#FB923C" stroke="#C2410C" stroke-width="2.2"/>
                <circle cx="46" cy="58" r="12" fill="#EF4444" stroke="#991B1B" stroke-width="2.2"/>
                <circle cx="64" cy="48" r="11" fill="#FACC15" stroke="#B45309" stroke-width="2.2"/>
                <line x1="28" y1="28" x2="28" y2="37" stroke="#78350F" stroke-width="2.2"/>
                <line x1="46" y1="30" x2="46" y2="46" stroke="#78350F" stroke-width="2.2"/>
                <line x1="64" y1="29" x2="64" y2="37" stroke="#78350F" stroke-width="2.2"/>
            </svg>
        `,

        // Đĩa xôi vàng ươm của bà (Truyện Đĩa xôi — tr. 119)
        sticky_rice: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="44" cy="58" rx="34" ry="15" fill="#F8FAFC" stroke="#0284C7" stroke-width="2.5"/>
                <path d="M18 56 C20 30 68 30 70 56 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="2.4"/>
                <circle cx="34" cy="44" r="2.2" fill="#F59E0B"/><circle cx="44" cy="40" r="2.2" fill="#F59E0B"/>
                <circle cx="54" cy="45" r="2.2" fill="#F59E0B"/><circle cx="40" cy="50" r="2.2" fill="#F59E0B"/>
                <circle cx="50" cy="51" r="2.2" fill="#F59E0B"/>
                <path d="M34 24 Q37 17 34 12 M50 24 Q53 17 50 12" fill="none" stroke="#CBD5E1" stroke-width="2.4" stroke-linecap="round"/>
            </svg>
        `,

        // Chảo xào rau xanh (Truyện Xào rau — tr. 122)
        stir_fry: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <line x1="66" y1="42" x2="84" y2="32" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
                <path d="M14 42 C16 64 28 68 42 68 C56 68 68 64 70 42 Z" fill="#475569" stroke="#1E293B" stroke-width="2.5"/>
                <ellipse cx="42" cy="42" rx="28" ry="8" fill="#64748B" stroke="#1E293B" stroke-width="2"/>
                <ellipse cx="34" cy="36" rx="10" ry="6" transform="rotate(-15 34 36)" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/>
                <ellipse cx="48" cy="34" rx="11" ry="6" transform="rotate(14 48 34)" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <circle cx="42" cy="40" r="5" fill="#86EFAC" stroke="#15803D" stroke-width="1.6"/>
            </svg>
        `,

        // Rửa rau sạch dưới vòi nước (Đọc hiểu Truyện Xào rau — tr. 122)
        wash_veggies: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M18 46 C20 68 30 72 44 72 C58 72 68 68 70 46 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="2.4"/>
                <ellipse cx="36" cy="44" rx="12" ry="8" fill="#4ADE80" stroke="#15803D" stroke-width="2"/>
                <ellipse cx="52" cy="44" rx="12" ry="8" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
                <path d="M36 16 Q33 24 36 28 Q39 24 36 16 Z" fill="#38BDF8"/>
                <path d="M48 12 Q45 20 48 24 Q51 20 48 12 Z" fill="#0EA5E9"/>
                <path d="M58 20 Q55 28 58 32 Q61 28 58 20 Z" fill="#38BDF8"/>
            </svg>
        `,

        // Quả lựu đỏ mọng (vần ưu — tr. 45)
        pomegranate: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <polygon points="36,22 40,12 44,18 48,12 52,22" fill="#DC2626" stroke="#991B1B" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="44" cy="50" r="26" fill="#EF4444" stroke="#991B1B" stroke-width="2.6"/>
                <ellipse cx="34" cy="40" rx="6" ry="9" transform="rotate(-20 34 40)" fill="#FCA5A5" opacity="0.55"/>
                <circle cx="52" cy="54" r="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>
                <circle cx="49" cy="51" r="2.5" fill="#B91C1C"/><circle cx="55" cy="52" r="2.5" fill="#B91C1C"/>
                <circle cx="52" cy="58" r="2.5" fill="#B91C1C"/>
            </svg>
        `,

        // Cá ngựa dễ thương (vần ưa — tr. 116)
        seahorse: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 18 C58 18 62 34 52 46 C44 54 44 64 52 68 C58 70 62 64 56 60" fill="none" stroke="#F97316" stroke-width="12" stroke-linecap="round"/>
                <path d="M44 18 C58 18 62 34 52 46 C44 54 44 64 52 68" fill="none" stroke="#C2410C" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="42" cy="24" r="10" fill="#FB923C" stroke="#C2410C" stroke-width="2"/>
                <rect x="24" y="23" width="12" height="5" rx="2.5" fill="#F97316" stroke="#C2410C" stroke-width="1.6"/>
                <circle cx="40" cy="22" r="2" fill="#0F172A"/>
            </svg>
        `,

        /* =================== SVG PHẦN 4 (62 VẦN ĐÓNG 2 CHỮ CÁI tr. 46–73) =================== */

        // Cái bàn gỗ (vần an — tr. 47)
        wood_table: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <polygon points="10,28 82,28 74,40 18,40" fill="#F59E0B" stroke="#92400E" stroke-width="2.4" stroke-linejoin="round"/>
                <rect x="14" y="38" width="64" height="7" rx="2" fill="#D97706" stroke="#78350F" stroke-width="2"/>
                <rect x="20" y="45" width="7" height="26" rx="2" fill="#92400E"/>
                <rect x="65" y="45" width="7" height="26" rx="2" fill="#92400E"/>
                <rect x="27" y="45" width="5" height="20" rx="2" fill="#B45309" opacity="0.8"/>
                <rect x="60" y="45" width="5" height="20" rx="2" fill="#B45309" opacity="0.8"/>
            </svg>
        `,

        // Quạt trần (vần ân — tr. 47)
        ceiling_fan: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="38" y="8" width="16" height="6" rx="3" fill="#64748B"/>
                <rect x="43" y="14" width="6" height="22" fill="#94A3B8"/>
                <ellipse cx="22" cy="40" rx="18" ry="6" transform="rotate(-8 22 40)" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
                <ellipse cx="70" cy="40" rx="18" ry="6" transform="rotate(8 70 40)" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
                <ellipse cx="46" cy="54" rx="12" ry="6" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/>
                <circle cx="46" cy="40" r="10" fill="#F8FAFC" stroke="#0284C7" stroke-width="2.4"/>
                <circle cx="46" cy="40" r="4" fill="#FACC15"/>
            </svg>
        `,

        // Áo len ấm áp (vần en — tr. 48)
        wool_sweater: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M28 20 L10 38 L19 48 L27 40 L27 74 L61 74 L61 40 L69 48 L78 38 L60 20 Z" fill="#EF4444" stroke="#991B1B" stroke-width="2.4" stroke-linejoin="round"/>
                <rect x="34" y="14" width="20" height="9" rx="4" fill="#FCA5A5" stroke="#991B1B" stroke-width="2"/>
                <path d="M27 38 L34 45 L41 38 L48 45 L55 38 L61 44" fill="none" stroke="#FEF08A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M27 54 L61 54" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="5 4"/>
                <rect x="27" y="67" width="34" height="7" rx="2" fill="#B91C1C"/>
            </svg>
        `,

        // Con tằm trắng ăn lá dâu (vần ăm — tr. 52)
        silkworm: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <ellipse cx="48" cy="56" rx="34" ry="14" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/>
                <circle cx="26" cy="46" r="10" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/>
                <circle cx="38" cy="43" r="9.5" fill="#FEFCE8" stroke="#CA8A04" stroke-width="2"/>
                <circle cx="50" cy="45" r="9.5" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/>
                <circle cx="62" cy="48" r="9" fill="#FEFCE8" stroke="#CA8A04" stroke-width="2"/>
                <circle cx="72" cy="50" r="7" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/>
                <circle cx="22" cy="44" r="2" fill="#1E293B"/>
                <path d="M20 50 Q23 53 27 50" fill="none" stroke="#D97706" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
        `,

        // Ống nhòm thám hiểm (vần om — tr. 54)
        binoculars: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="38" y="34" width="16" height="10" rx="3" fill="#475569"/>
                <path d="M16 58 L24 22 L40 22 L38 58 Z" fill="#334155" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
                <path d="M54 58 L52 22 L68 22 L76 58 Z" fill="#334155" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
                <circle cx="27" cy="58" r="12" fill="#38BDF8" stroke="#0F172A" stroke-width="3"/>
                <circle cx="65" cy="58" r="12" fill="#38BDF8" stroke="#0F172A" stroke-width="3"/>
                <circle cx="24" cy="54" r="3.5" fill="#E0F2FE"/><circle cx="62" cy="54" r="3.5" fill="#E0F2FE"/>
            </svg>
        `,

        // Quả chôm chôm đỏ có râu xanh (vần ôm — tr. 54)
        rambutan: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 12 L44 22 M20 26 L28 32 M68 26 L60 32 M12 48 L22 48 M76 48 L66 48 M20 68 L28 62 M68 68 L60 62 M44 78 L44 68" stroke="#84CC16" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M28 16 L34 25 M60 16 L54 25 M14 36 L24 40 M74 36 L64 40 M14 58 L24 55 M74 58 L64 55 M30 74 L35 66 M58 74 L53 66" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
                <circle cx="44" cy="46" r="24" fill="#DC2626" stroke="#991B1B" stroke-width="2.5"/>
                <ellipse cx="36" cy="38" rx="6" ry="8" transform="rotate(-20 36 38)" fill="#FCA5A5" opacity="0.5"/>
            </svg>
        `,

        // Mắc áo (vần ăc — tr. 57)
        hanger: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <path d="M46 28 C46 18 54 14 54 21 C54 25 46 26 46 32" fill="none" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
                <polygon points="46,32 10,56 82,56" fill="none" stroke="#F59E0B" stroke-width="5.5" stroke-linejoin="round"/>
                <line x1="16" y1="56" x2="76" y2="56" stroke="#D97706" stroke-width="5" stroke-linecap="round"/>
            </svg>
        `,

        // Quả gấc đỏ cam có gai mềm (vần âc — tr. 57)
        gac_fruit: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 10 L44 20" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
                <ellipse cx="53" cy="15" rx="9" ry="4" transform="rotate(-18 53 15)" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
                <ellipse cx="44" cy="49" rx="26" ry="30" fill="#EA580C" stroke="#9A3412" stroke-width="2.6"/>
                <circle cx="32" cy="36" r="3" fill="#FDE047"/><circle cx="44" cy="32" r="3" fill="#FDE047"/><circle cx="56" cy="36" r="3" fill="#FDE047"/>
                <circle cx="28" cy="50" r="3" fill="#FDE047"/><circle cx="44" cy="48" r="3.2" fill="#FDE047"/><circle cx="60" cy="50" r="3" fill="#FDE047"/>
                <circle cx="34" cy="64" r="3" fill="#FDE047"/><circle cx="54" cy="64" r="3" fill="#FDE047"/>
            </svg>
        `,

        // Lọ mực tím (vần ưc — tr. 58)
        ink_bottle: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="30" y="14" width="28" height="12" rx="3" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
                <path d="M32 26 L20 40 L20 72 C20 75 24 76 28 76 L60 76 C64 76 68 75 68 72 L68 40 L56 26 Z" fill="#6D28D9" stroke="#4C1D95" stroke-width="2.5" stroke-linejoin="round"/>
                <rect x="26" y="44" width="36" height="22" rx="4" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.8"/>
                <circle cx="44" cy="55" r="6" fill="#7C3AED"/>
            </svg>
        `,

        // Búp bê lật đật Nga đỏ đáng yêu (vần ât — tr. 60)
        roly_poly: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <circle cx="44" cy="58" r="22" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
                <circle cx="44" cy="28" r="15" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
                <circle cx="44" cy="29" r="10.5" fill="#FDE6D2"/>
                <circle cx="40" cy="28" r="1.8" fill="#1E293B"/><circle cx="48" cy="28" r="1.8" fill="#1E293B"/>
                <path d="M41 33 Q44 36 47 33" fill="none" stroke="#E11D48" stroke-width="1.8" stroke-linecap="round"/>
                <circle cx="24" cy="50" r="6" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
                <circle cx="64" cy="50" r="6" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
                <circle cx="44" cy="58" r="7" fill="#FEF08A"/>
            </svg>
        `,

        // Quả bồ kết nâu cong (vần êt — tr. 61)
        soapberry: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M22 66 C14 40 34 16 68 18 C64 46 46 70 22 66 Z" fill="#78350F" stroke="#451A03" stroke-width="2.6"/>
                <circle cx="34" cy="54" r="6.5" fill="#92400E" stroke="#451A03" stroke-width="1.6"/>
                <circle cx="46" cy="42" r="7" fill="#92400E" stroke="#451A03" stroke-width="1.6"/>
                <circle cx="57" cy="30" r="6" fill="#92400E" stroke="#451A03" stroke-width="1.6"/>
                <path d="M66 18 Q74 12 76 8" fill="none" stroke="#15803D" stroke-width="3" stroke-linecap="round"/>
            </svg>
        `,

        // Khay mứt Tết nhiều màu (vần ưt — tr. 62)
        tet_jam: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <polygon points="44,10 72,26 72,62 44,78 16,62 16,26" fill="#DC2626" stroke="#991B1B" stroke-width="2.8" stroke-linejoin="round"/>
                <circle cx="44" cy="44" r="10" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
                <circle cx="44" cy="24" r="8" fill="#FB923C"/><circle cx="62" cy="34" r="8" fill="#4ADE80"/>
                <circle cx="62" cy="54" r="8" fill="#F472B6"/><circle cx="44" cy="64" r="8" fill="#FEF08A"/>
                <circle cx="26" cy="54" r="8" fill="#F97316"/><circle cx="26" cy="34" r="8" fill="#A3E635"/>
            </svg>
        `,

        // Hộp sáp màu cầu vồng (vần ap — tr. 64)
        crayons: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <polygon points="20,24 26,12 32,24" fill="#EF4444"/><rect x="20" y="24" width="12" height="48" rx="2" fill="#EF4444" stroke="#991B1B" stroke-width="1.8"/>
                <polygon points="34,20 40,8 46,20" fill="#FACC15"/><rect x="34" y="20" width="12" height="52" rx="2" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
                <polygon points="48,22 54,10 60,22" fill="#22C55E"/><rect x="48" y="22" width="12" height="50" rx="2" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <polygon points="62,26 68,14 74,26" fill="#3B82F6"/><rect x="62" y="26" width="12" height="46" rx="2" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.8"/>
                <rect x="14" y="46" width="66" height="28" rx="5" fill="#FFFBEB" stroke="#D97706" stroke-width="2.4"/>
                <circle cx="47" cy="60" r="7" fill="#F472B6"/>
            </svg>
        `,

        // Bếp ga đôi có ngọn lửa xanh (vần êp — tr. 64)
        gas_stove: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="10" y="34" width="72" height="34" rx="7" fill="#CBD5E1" stroke="#475569" stroke-width="2.5"/>
                <rect x="18" y="30" width="24" height="6" rx="2" fill="#334155"/>
                <rect x="50" y="30" width="24" height="6" rx="2" fill="#334155"/>
                <path d="M24 30 Q30 14 36 30 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.6"/>
                <path d="M56 30 Q62 14 68 30 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.6"/>
                <circle cx="30" cy="54" r="6" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>
                <circle cx="62" cy="54" r="6" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>
            </svg>
        `,

        // Dòng sông uốn lượn (vần ong — tr. 72)
        river_flow: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <rect x="6" y="10" width="80" height="60" rx="12" fill="#86EFAC" stroke="#16A34A" stroke-width="2.2"/>
                <path d="M34 10 C18 28 66 42 42 70 L66 70 C84 44 40 28 54 10 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
                <path d="M40 26 Q46 28 42 34 M50 48 Q56 50 52 56" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="20" cy="26" r="6" fill="#22C55E"/><circle cx="74" cy="24" r="6" fill="#22C55E"/>
            </svg>
        `,

        // Thùng nước xanh có quai xách (vần ung — tr. 72)
        water_bucket: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M24 28 C24 10 64 10 64 28" fill="none" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="20,28 68,28 60,74 28,74" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.6" stroke-linejoin="round"/>
                <ellipse cx="44" cy="28" rx="24" ry="7" fill="#BAE6FD" stroke="#1D4ED8" stroke-width="2.4"/>
                <path d="M36 46 Q44 58 52 46 Q44 38 36 46 Z" fill="#E0F2FE"/>
            </svg>
        `,

        // Chim chích bông xinh xắn (vần ich — tr. 67)
        sparrow_bird: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <line x1="40" y1="62" x2="38" y2="76" stroke="#EA580C" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="50" y1="62" x2="52" y2="76" stroke="#EA580C" stroke-width="2.6" stroke-linecap="round"/>
                <ellipse cx="46" cy="50" rx="20" ry="14" fill="#84CC16" stroke="#3F6212" stroke-width="2.2"/>
                <ellipse cx="42" cy="54" rx="12" ry="8" fill="#FEF08A"/>
                <circle cx="32" cy="36" r="12" fill="#F97316" stroke="#9A3412" stroke-width="2"/>
                <polygon points="20,35 10,38 20,41" fill="#FACC15" stroke="#B45309" stroke-width="1.4"/>
                <circle cx="29" cy="34" r="2.2" fill="#0F172A"/>
                <polygon points="62,46 78,34 74,52" fill="#65A30D"/>
            </svg>
        `,

        // Chim bìm bịp cánh nâu (vần ip — tr. 65)
        coucal_bird: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <line x1="40" y1="62" x2="38" y2="76" stroke="#334155" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="50" y1="62" x2="52" y2="76" stroke="#334155" stroke-width="2.6" stroke-linecap="round"/>
                <ellipse cx="46" cy="50" rx="20" ry="14" fill="#B45309" stroke="#78350F" stroke-width="2.2"/>
                <circle cx="31" cy="35" r="12" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
                <polygon points="19,35 9,39 19,42" fill="#475569"/>
                <circle cx="28" cy="33" r="2.5" fill="#EF4444"/>
                <polygon points="62,48 80,38 76,56" fill="#1E293B"/>
            </svg>
        `,

        /* =================== SVG PHẦN 5 (56 VẦN PHỨC 3–4 CHỮ tr. 74–99) =================== */

        // Quả sầu riêng có gai xanh & múi vàng (vần iêng — tr. 77)
        durian: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 10 L44 20" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
                <polygon points="44,18 52,24 62,22 64,32 72,38 68,48 72,58 62,64 56,74 44,72 32,74 26,64 16,58 20,48 16,38 24,32 26,22 36,24" fill="#84CC16" stroke="#3F6212" stroke-width="2.2" stroke-linejoin="round"/>
                <ellipse cx="38" cy="48" rx="9" ry="15" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.8"/>
                <ellipse cx="52" cy="50" rx="8" ry="14" fill="#FDE047" stroke="#CA8A04" stroke-width="1.8"/>
            </svg>
        `,

        // Que diêm bùng lửa nhỏ (vần iêm — tr. 77)
        matchstick: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <line x1="20" y1="74" x2="54" y2="38" stroke="#D97706" stroke-width="7" stroke-linecap="round"/>
                <circle cx="57" cy="34" r="8" fill="#DC2626" stroke="#991B1B" stroke-width="2"/>
                <path d="M58 28 C52 16 62 8 68 18 C72 24 66 32 58 28 Z" fill="#F97316" stroke="#EA580C" stroke-width="1.6"/>
                <path d="M60 26 C57 20 62 15 65 20 C66 23 63 26 60 26 Z" fill="#FDE047"/>
            </svg>
        `,

        // Tấm liếp đan nan tre (vần iêp — tr. 78)
        bamboo_screen: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="14" y="16" width="60" height="56" rx="5" fill="#FDE68A" stroke="#92400E" stroke-width="2.6"/>
                <line x1="14" y1="30" x2="74" y2="30" stroke="#B45309" stroke-width="2.2"/>
                <line x1="14" y1="44" x2="74" y2="44" stroke="#B45309" stroke-width="2.2"/>
                <line x1="14" y1="58" x2="74" y2="58" stroke="#B45309" stroke-width="2.2"/>
                <line x1="28" y1="16" x2="28" y2="72" stroke="#D97706" stroke-width="2.2"/>
                <line x1="44" y1="16" x2="44" y2="72" stroke="#D97706" stroke-width="2.2"/>
                <line x1="60" y1="16" x2="60" y2="72" stroke="#D97706" stroke-width="2.2"/>
            </svg>
        `,

        // Quả bưởi xanh tròn có lá (vần ươi — tr. 80)
        pomelo: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 12 L44 22" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
                <ellipse cx="56" cy="18" rx="12" ry="5" transform="rotate(-18 56 18)" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>
                <path d="M44 20 C24 20 14 38 16 56 C18 70 30 78 44 78 C58 78 70 70 72 56 C74 38 64 20 44 20 Z" fill="#A3E635" stroke="#4D7C0F" stroke-width="2.6"/>
                <circle cx="34" cy="40" r="2" fill="#65A30D"/><circle cx="48" cy="36" r="2" fill="#65A30D"/>
                <circle cx="56" cy="50" r="2" fill="#65A30D"/><circle cx="36" cy="58" r="2" fill="#65A30D"/>
                <ellipse cx="32" cy="38" rx="6" ry="10" transform="rotate(-22 32 38)" fill="#ECFCCB" opacity="0.55"/>
            </svg>
        `,

        // Con lươn vàng nâu uốn lượn (vần ươn — tr. 80)
        eel: () => `
            <svg viewBox="0 0 92 80" class="w-full h-full drop-shadow-sm">
                <path d="M16 46 C22 24 40 24 46 42 C52 60 70 60 78 36" fill="none" stroke="#B45309" stroke-width="13" stroke-linecap="round"/>
                <path d="M16 46 C22 24 40 24 46 42 C52 60 70 60 78 36" fill="none" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
                <circle cx="15" cy="45" r="7" fill="#B45309" stroke="#78350F" stroke-width="1.8"/>
                <circle cx="13" cy="43" r="1.8" fill="#FEF08A"/>
            </svg>
        `,

        // Quả mướp xanh dài có hoa vàng (vần ươp — tr. 81)
        luffa_gourd: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M22 72 C24 50 40 26 62 16 C70 24 56 54 34 74 C28 78 22 76 22 72 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
                <path d="M30 68 C38 50 50 32 60 22" fill="none" stroke="#15803D" stroke-width="1.8" opacity="0.65"/>
                <path d="M62 16 Q68 10 74 12" stroke="#15803D" stroke-width="3" fill="none" stroke-linecap="round"/>
                <circle cx="22" cy="74" r="6" fill="#FACC15" stroke="#CA8A04" stroke-width="1.6"/>
            </svg>
        `,

        // Chim chích chòe đen trắng (vần oe — tr. 74)
        magpie_robin: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <line x1="40" y1="62" x2="38" y2="76" stroke="#475569" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="50" y1="62" x2="52" y2="76" stroke="#475569" stroke-width="2.6" stroke-linecap="round"/>
                <ellipse cx="46" cy="50" rx="20" ry="13" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
                <ellipse cx="44" cy="55" rx="13" ry="7" fill="#FFFFFF"/>
                <path d="M40 46 Q52 44 60 50 L44 52 Z" fill="#FFFFFF"/>
                <circle cx="30" cy="36" r="11" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
                <polygon points="19,35 10,38 19,41" fill="#F59E0B"/>
                <circle cx="28" cy="34" r="2" fill="#FFFFFF"/>
                <polygon points="64,46 80,30 76,48" fill="#1E293B"/>
            </svg>
        `,

        // Hoa huệ trắng thanh tao (vần uê — tr. 75)
        tuberose: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M44 78 Q42 52 46 22" fill="none" stroke="#16A34A" stroke-width="4" stroke-linecap="round"/>
                <path d="M44 64 Q26 54 22 44 Q34 52 44 58 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/>
                <path d="M44 56 Q62 46 66 36 Q54 44 44 50 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/>
                <circle cx="46" cy="22" r="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
                <circle cx="34" cy="32" r="8.5" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.8"/>
                <circle cx="56" cy="34" r="8.5" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.8"/>
                <circle cx="46" cy="22" r="3" fill="#FDE047"/><circle cx="34" cy="32" r="2.5" fill="#FDE047"/><circle cx="56" cy="34" r="2.5" fill="#FDE047"/>
            </svg>
        `,

        // Hoa tầm xuân hồng phấn (vần uân — tr. 86)
        spring_flower: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M22 76 Q44 52 64 26" fill="none" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
                <circle cx="46" cy="34" r="8" fill="#F472B6" stroke="#BE185D" stroke-width="1.6"/>
                <circle cx="58" cy="34" r="8" fill="#F472B6" stroke="#BE185D" stroke-width="1.6"/>
                <circle cx="52" cy="24" r="8" fill="#F9A8D4" stroke="#BE185D" stroke-width="1.6"/>
                <circle cx="48" cy="44" r="8" fill="#F9A8D4" stroke="#BE185D" stroke-width="1.6"/>
                <circle cx="58" cy="44" r="8" fill="#F472B6" stroke="#BE185D" stroke-width="1.6"/>
                <circle cx="52" cy="35" r="5.5" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5"/>
                <ellipse cx="30" cy="56" rx="10" ry="5" transform="rotate(-32 30 56)" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/>
            </svg>
        `,

        // Áo choàng hoàng gia (vần oang — tr. 89)
        cloak_cape: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M32 22 L12 72 Q44 82 76 72 L56 22 Z" fill="#9333EA" stroke="#581C87" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M32 22 L28 74 M56 22 L60 74" stroke="#C084FC" stroke-width="2" opacity="0.7"/>
                <path d="M30 22 Q44 30 58 22 L54 16 Q44 22 34 16 Z" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
                <circle cx="44" cy="26" r="5" fill="#FDE047" stroke="#B45309" stroke-width="1.8"/>
            </svg>
        `,

        // Khoanh giò lụa thơm ngon (vần oanh — tr. 89)
        pork_roll_slice: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <ellipse cx="44" cy="52" rx="34" ry="20" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/>
                <ellipse cx="44" cy="48" rx="25" ry="15" fill="#FDE6D2" stroke="#D97706" stroke-width="2.6"/>
                <ellipse cx="44" cy="48" rx="19" ry="11" fill="#FFF7ED"/>
                <circle cx="38" cy="46" r="1.6" fill="#92400E"/><circle cx="50" cy="48" r="1.6" fill="#92400E"/>
                <circle cx="44" cy="52" r="1.6" fill="#92400E"/>
            </svg>
        `,

        // Hoa quỳnh nở về đêm (vần uynh — tr. 92)
        night_cereus: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <rect x="8" y="8" width="72" height="72" rx="14" fill="#1E1B4B" stroke="#4338CA" stroke-width="2"/>
                <circle cx="22" cy="20" r="3" fill="#FDE047"/><circle cx="68" cy="22" r="2.5" fill="#FDE047"/>
                <path d="M44 72 L44 50" stroke="#4ADE80" stroke-width="4" stroke-linecap="round"/>
                <ellipse cx="44" cy="36" rx="10" ry="18" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
                <ellipse cx="32" cy="42" rx="14" ry="8" transform="rotate(-24 32 42)" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
                <ellipse cx="56" cy="42" rx="14" ry="8" transform="rotate(24 56 42)" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
                <circle cx="44" cy="44" r="6" fill="#FEF08A" stroke="#F59E0B" stroke-width="1.6"/>
            </svg>
        `,

        // Sò huyết có gân nổi (vần uyêt — tr. 94)
        blood_cockle: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M16 54 C14 26 32 16 44 16 C56 16 74 26 72 54 C70 68 58 74 44 74 C30 74 18 68 16 54 Z" fill="#FED7AA" stroke="#9A3412" stroke-width="2.6"/>
                <path d="M44 74 L44 18 M44 74 L28 24 M44 74 L60 24 M44 74 L19 42 M44 74 L69 42" stroke="#C2410C" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
        `,

        // Khuỷu tay (vần uyu — tr. 92)
        elbow_arm: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <path d="M22 24 L42 54 L70 36" fill="none" stroke="#FDBA74" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22 24 L42 54 L70 36" fill="none" stroke="#C2410C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="42" cy="56" r="10" fill="none" stroke="#EF4444" stroke-width="3" stroke-dasharray="4 3"/>
            </svg>
        `,

        // Bé ngoan giơ tay phát biểu / phiếu bé ngoan (vần oan — tr. 88)
        good_child: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <circle cx="44" cy="44" r="32" fill="#FEF08A" stroke="#CA8A04" stroke-width="3"/>
                <circle cx="44" cy="44" r="24" fill="#FFFFFF" stroke="#F59E0B" stroke-width="2"/>
                <polygon points="44,24 49,36 62,37 52,45 55,58 44,51 33,58 36,45 26,37 39,36" fill="#EF4444" stroke="#B91C1C" stroke-width="1.8" stroke-linejoin="round"/>
            </svg>
        `,

        // Thu hoạch trái cây vào giỏ (vần oach — tr. 88)
        harvest_tree: () => `
            <svg viewBox="0 0 88 88" class="w-full h-full drop-shadow-sm">
                <circle cx="34" cy="36" r="10" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>
                <circle cx="52" cy="36" r="10" fill="#F97316" stroke="#C2410C" stroke-width="2"/>
                <circle cx="43" cy="28" r="10" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
                <path d="M16 42 L72 42 L64 74 L24 74 Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.6" stroke-linejoin="round"/>
                <line x1="20" y1="54" x2="68" y2="54" stroke="#92400E" stroke-width="2.2"/>
                <line x1="22" y1="64" x2="66" y2="64" stroke="#92400E" stroke-width="2.2"/>
                <line x1="44" y1="42" x2="44" y2="74" stroke="#92400E" stroke-width="2.2"/>
            </svg>
        `
    };

    // Nhóm 3: Khuôn mặt Mẹo nhớ 5 Dấu thanh (tr. 4) có hỗ trợ làm sáng từng bộ phận!
    function renderToneFaceSVG(highlightTone = 'all', options = {}) {
        const hi = highlightTone || 'all';
        const showLabels = Boolean(options.showLabels);
        const sizeClass = options.sizeClass || 'w-32 h-32 sm:w-40 sm:h-40';

        const isHi = (toneKey) => hi === 'all' || hi === toneKey;
        const dimOpacity = (toneKey) => (hi === 'all' || hi === 'ngang') ? 1 : (hi === toneKey ? 1 : 0.25);

        const sacHalo = hi === 'sac' ? `<ellipse cx="45" cy="45" rx="18" ry="10" transform="rotate(-24 45 45)" fill="#FFEDD5" stroke="#F97316" stroke-width="2.2"/>` : '';
        const huyenHalo = hi === 'huyen' ? `<ellipse cx="95" cy="45" rx="18" ry="10" transform="rotate(24 95 45)" fill="#DBEAFE" stroke="#3B82F6" stroke-width="2.2"/>` : '';
        const hoiHalo = hi === 'hoi' ? `<circle cx="70" cy="76" r="14" fill="#ECFCCB" stroke="#65A30D" stroke-width="2.2"/>` : '';
        const ngaHalo = hi === 'nga' ? `<ellipse cx="70" cy="102" rx="22" ry="11" fill="#FEF9C3" stroke="#EAB308" stroke-width="2.2"/>` : '';
        const nangHalo = hi === 'nang' ? `<circle cx="48" cy="64" r="11" fill="#E2E8F0" stroke="#475569" stroke-width="2.2"/><circle cx="92" cy="64" r="11" fill="#E2E8F0" stroke="#475569" stroke-width="2.2"/>` : '';

        return `
            <svg viewBox="0 0 140 140" class="${sizeClass} drop-shadow-sm select-none" role="img" aria-label="Khuôn mặt mẹo nhớ 5 dấu thanh">
                <!-- Tóc mái đáng yêu -->
                <circle cx="24" cy="68" r="11" fill="#FDE6D2" stroke="#F59E0B" stroke-width="2.2"/>
                <circle cx="116" cy="68" r="11" fill="#FDE6D2" stroke="#F59E0B" stroke-width="2.2"/>
                <!-- Khuôn mặt tròn hồng hào -->
                <circle cx="70" cy="72" r="50" fill="#FFF1E6" stroke="${hi === 'ngang' ? '#C0267D' : '#F59E0B'}" stroke-width="${hi === 'ngang' ? 4 : 3}"/>
                <path d="M25 55 C28 24 55 16 70 22 C85 16 112 24 115 55 C100 36 86 32 70 35 C54 32 40 36 25 55 Z" fill="#92400E"/>
                <!-- Má hồng -->
                <ellipse cx="38" cy="83" rx="8" ry="5" fill="#FDA4AF" opacity="0.55"/>
                <ellipse cx="102" cy="83" rx="8" ry="5" fill="#FDA4AF" opacity="0.55"/>

                <!-- Vòng sáng gợi ý dấu thanh đang hỏi -->
                ${sacHalo}${huyenHalo}${hoiHalo}${ngaHalo}${nangHalo}

                <!-- 1. Lông mày trái xiên lên = Dấu Sắc (Cam đất #C2590A) -->
                <g opacity="${dimOpacity('sac')}">
                    <path d="M35 51 L55 39" stroke="#C2590A" stroke-width="${isHi('sac') && hi !== 'all' ? 7 : 5.5}" stroke-linecap="round"/>
                    ${showLabels ? `<text x="38" y="34" fill="#C2590A" font-size="10" font-weight="900">sắc</text>` : ''}
                </g>

                <!-- 2. Lông mày phải xiên xuống = Dấu Huyền (Xanh dương #3B82F6) -->
                <g opacity="${dimOpacity('huyen')}">
                    <path d="M85 39 L105 51" stroke="#3B82F6" stroke-width="${isHi('huyen') && hi !== 'all' ? 7 : 5.5}" stroke-linecap="round"/>
                    ${showLabels ? `<text x="86" y="34" fill="#3B82F6" font-size="10" font-weight="900">huyền</text>` : ''}
                </g>

                <!-- 3. Đôi mắt tròn xoe = Dấu Nặng (Xám xanh #475569) -->
                <g opacity="${dimOpacity('nang')}">
                    <circle cx="48" cy="64" r="${isHi('nang') && hi !== 'all' ? 7.5 : 6}" fill="#475569"/>
                    <circle cx="92" cy="64" r="${isHi('nang') && hi !== 'all' ? 7.5 : 6}" fill="#475569"/>
                    <circle cx="46" cy="62" r="2" fill="#FFFFFF"/>
                    <circle cx="90" cy="62" r="2" fill="#FFFFFF"/>
                </g>

                <!-- 4. Chiếc mũi cong nhỏ = Dấu Hỏi (Xanh lá #4D7C0F) -->
                <g opacity="${dimOpacity('hoi')}">
                    <path d="M66 67 C73 64 78 70 73 76 C70 79 69 81 70 84" fill="none" stroke="#4D7C0F" stroke-width="${isHi('hoi') && hi !== 'all' ? 5.5 : 4.2}" stroke-linecap="round"/>
                </g>

                <!-- 5. Miệng cười lượn sóng = Dấu Ngã (Vàng đậm #CA8A04) -->
                <g opacity="${dimOpacity('nga')}">
                    <path d="M53 102 Q61 93 70 102 Q79 111 87 102" fill="none" stroke="#CA8A04" stroke-width="${isHi('nga') && hi !== 'all' ? 6.5 : 5}" stroke-linecap="round"/>
                </g>
            </svg>
        `;
    }

    // Vẽ biểu tượng mũ dấu thanh sắc nét bằng SVG (không bị lệch font ký tự dấu tổ hợp trên điện thoại/iPad)
    function renderToneMarkSVG(toneKey, sizePx = 28) {
        const meta = (typeof VnSpeech !== 'undefined' && VnSpeech.TONE_META[toneKey])
            ? VnSpeech.TONE_META[toneKey]
            : { color: '#C0267D' };
        const col = meta.color;
        let pathHTML = '';
        if (toneKey === 'sac') {
            pathHTML = `<line x1="12" y1="26" x2="26" y2="10" stroke="${col}" stroke-width="5.5" stroke-linecap="round"/>`;
        } else if (toneKey === 'huyen') {
            pathHTML = `<line x1="10" y1="10" x2="26" y2="26" stroke="${col}" stroke-width="5.5" stroke-linecap="round"/>`;
        } else if (toneKey === 'hoi') {
            pathHTML = `<path d="M13 13 C18 6 27 10 23 18 C20 22 18 24 19 28" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
        } else if (toneKey === 'nga') {
            pathHTML = `<path d="M6 21 Q13 11 19 19 Q25 27 32 16" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
        } else if (toneKey === 'nang') {
            pathHTML = `<circle cx="19" cy="21" r="6" fill="${col}"/>`;
        } else {
            // ngang (không dấu)
            pathHTML = `<line x1="8" y1="19" x2="30" y2="19" stroke="${col}" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="5 4"/>`;
        }
        return `<svg viewBox="0 0 38 36" width="${sizePx}" height="${sizePx}" class="inline-block shrink-0" aria-hidden="true">${pathHTML}</svg>`;
    }

    function registerArt(artKey, rendererOrEmoji) {
        if (!artKey || !rendererOrEmoji) return;
        if (typeof rendererOrEmoji === 'function') {
            CUSTOM_SVGS[artKey] = rendererOrEmoji;
        } else if (typeof rendererOrEmoji === 'string') {
            EMOJI_MAP[artKey] = rendererOrEmoji;
        }
    }

    // Hàm render minh họa thống nhất cho mọi dạng bài Tiếng Việt
    function renderIllustration(artKey, sizeClass = 'w-16 h-16', options = {}) {
        if (artKey === 'tone_face_svg') {
            return renderToneFaceSVG(options.highlightTone || 'all', {
                sizeClass,
                showLabels: Boolean(options.showLabels)
            });
        }
        if (artKey && CUSTOM_SVGS[artKey]) {
            return `<div class="${sizeClass} flex items-center justify-center shrink-0">${CUSTOM_SVGS[artKey](options)}</div>`;
        }
        if (artKey && EMOJI_MAP[artKey]) {
            const emojiFontClass = options.emojiClass || 'text-4xl sm:text-5xl';
            return `<div class="${sizeClass} flex items-center justify-center leading-none select-none shrink-0"><span class="${emojiFontClass}">${EMOJI_MAP[artKey]}</span></div>`;
        }
        const fallbackLabel = options.fallbackLabel || '📖';
        return `<div class="${sizeClass} flex items-center justify-center rounded-2xl bg-[#FFF0F5] border-2 border-[#FFC2D4] text-2xl font-bold text-[#9D174D] shrink-0">${fallbackLabel}</div>`;
    }

    // Tô màu từng tiếng theo quy tắc sư phạm sách giấy (Chặng 1–8: Phụ âm đỏ / Nguyên âm xanh; Chặng 9–15: Phụ âm xanh / Vần đỏ)
    function formatColoredSyllableHTML(syllableText, options = {}) {
        const str = String(syllableText || '');
        const punctMatch = str.match(/^([.,!?;:"'()—–\-…]*)(.+?)([.,!?;:"'()—–\-…]*)$/);
        const leadPunct = punctMatch ? punctMatch[1] : '';
        const core = punctMatch ? punctMatch[2] : str;
        const trailPunct = punctMatch ? punctMatch[3] : '';
        const parsed = typeof VnSpeech !== 'undefined' ? VnSpeech.parseSyllable(core) : null;
        if (!parsed) return str;

        const isRimeMode = Boolean(options.rimeMode);
        const onsetColor = isRimeMode ? COLORS.onsetRime : COLORS.onsetEarly;
        const rimeColor = isRimeMode ? COLORS.rimeNucleus : COLORS.vowelEarly;
        const raw = parsed.text;
        const onsetLen = parsed.onset.length;

        const onsetPart = raw.slice(0, onsetLen);
        const rimePart = raw.slice(onsetLen);

        // Chặng 9–15: tách nổi lõi vần/nguyên âm đôi màu Đỏ (#DC2626) và âm cuối phụ âm màu Đen đậm (#1E293B) đúng sách tr. 46–99!
        let rimeHTML = `<span style="color:${rimeColor}">${rimePart}</span>`;
        if (isRimeMode && rimePart.length >= 2) {
            const codaMatch = rimePart.match(/^(.+?)(ch|nh|ng|[cmnpt])$/i);
            if (codaMatch && codaMatch[1]) {
                rimeHTML = `<span style="color:${rimeColor}">${codaMatch[1]}</span><span style="color:${COLORS.rimeCoda}">${codaMatch[2]}</span>`;
            }
        }

        if (!onsetLen) {
            return `${leadPunct}${rimeHTML}${trailPunct}`;
        }
        return `${leadPunct}<span style="color:${onsetColor}">${onsetPart}</span>${rimeHTML}${trailPunct}`;
    }

    function formatColoredPhraseHTML(phrase, options = {}) {
        return String(phrase || '')
            .split(/(\s+)/)
            .map(tok => (/^\s+$/.test(tok) ? tok : formatColoredSyllableHTML(tok, options)))
            .join('');
    }

    return {
        COLORS,
        EMOJI_MAP,
        registerArt,
        renderToneFaceSVG,
        renderToneMarkSVG,
        renderIllustration,
        formatColoredSyllableHTML,
        formatColoredPhraseHTML
    };
})();
