export type Locale = 'en' | 'id';

export const SITE_CONFIG = {
	brandName: 'Kuta Coffee',
	tagline: 'Good Coffee. Good Vibes.',
	whatsappDisplay: '+62 8775-9207-416',
	whatsappNote: {
		en: 'Placeholder number for demo',
		id: 'Nomor placeholder untuk demo',
	},
	email: 'hello@kutacoffee-demo.example',
	instagramHandle: '@kutacoffee.lombok',
	instagramUrl: 'https://instagram.com/kutacoffee.lombok',
	address: {
		street: 'Jl. Raya Kuta No. 24 (Placeholder Address)',
		area: 'Kuta, Pujut, Central Lombok',
		region: 'West Nusa Tenggara 83573, Indonesia',
	},
	googleMapsUrl:
		'https://www.google.com/maps/search/?api=1&query=-8.878278,116.273750',
	googleMapsEmbedUrl:
		'https://maps.google.com/maps?q=-8.878278,116.273750&z=16&output=embed',
	hours: {
		days: {
			en: 'Monday – Sunday',
			id: 'Senin – Minggu',
		},
		time: '07:00 – 21:00 WITA',
	},
	coordinates: "8°52'41.8 S 116°16'25.5 E",
};

export const UI_COPY = {
	nav: {
		home: { en: 'Home', id: 'Beranda' },
		menu: { en: 'Menu', id: 'Menu' },
		about: { en: 'About', id: 'Tentang' },
		gallery: { en: 'Gallery', id: 'Galeri' },
		contact: { en: 'Contact', id: 'Kontak' },
		orderWhatsapp: { en: 'Order on WhatsApp', id: 'Pesan via WhatsApp' },
		shortWhatsapp: { en: 'Order', id: 'Pesan' },
	},
	home: {
		heroEyebrow: {
			en: 'Kuta, Lombok · Neighborhood Coffee Shop',
			id: 'Kuta, Lombok · Kedai Kopi Lingkungan',
		},
		heroHeadline: {
			en: 'Good Coffee. Good Vibes.',
			id: 'Good Coffee. Good Vibes.',
		},
		heroSubtext: {
			en: 'Your favorite coffee shop in Kuta, Lombok.',
			id: 'Kedai kopi favoritmu di Kuta, Lombok.',
		},
		exploreMenu: {
			en: 'Explore Menu',
			id: 'Lihat Menu',
		},
		findLocation: {
			en: 'Find Our Location',
			id: 'Temukan Lokasi Kami',
		},
		heroHoursLabel: {
			en: 'Open Daily',
			id: 'Buka Setiap Hari',
		},
		heroAddressLabel: {
			en: 'Kuta, Central Lombok',
			id: 'Kuta, Lombok Tengah',
		},
		aboutEyebrow: {
			en: 'Welcome In',
			id: 'Selamat Datang',
		},
		aboutHeadline: {
			en: 'A Cozy Place in Kuta',
			id: 'Tempat Nyaman di Kuta',
		},
		aboutDescription: {
			en: "More than just a coffee shop — we're a space to relax, connect, work, and enjoy good company.",
			id: 'Lebih dari sekadar kedai kopi — kami adalah ruang untuk bersantai, bertemu teman, bekerja, dan menikmati momen bersama.',
		},
		aboutSecondary: {
			en: 'Designed around natural daylight, raw concrete, warm walnut timber, and calm acoustics, Kuta Coffee is built to feel unhurried whether you stop by for a quick morning espresso or settle in with your laptop for the afternoon.',
			id: 'Dirancang dengan cahaya alami, beton ekspos, kayu walnut hangat, dan suasana yang tenang, Kuta Coffee nyaman dikunjungi untuk espresso pagi singkat maupun bekerja santai di sore hari.',
		},
		aboutCta: {
			en: 'Read Our Story',
			id: 'Kenali Cerita Kami',
		},
		highlights: [
			{
				label: { en: 'Daily', id: 'Setiap Hari' },
				value: { en: '07:00 – 21:00', id: '07:00 – 21:00' },
			},
			{
				label: { en: 'Workspace', id: 'Ruang Kerja' },
				value: { en: 'Wi-Fi & Power Outlets', id: 'Wi-Fi & Stopkontak' },
			},
			{
				label: { en: 'Ordering', id: 'Pemesanan' },
				value: { en: 'Dine-in & WhatsApp', id: 'Dine-in & WhatsApp' },
			},
		],
		featuredEyebrow: {
			en: 'House Favorites',
			id: 'Favorit Pelanggan',
		},
		featuredHeadline: {
			en: 'Made to Be Enjoyed.',
			id: 'Dibuat untuk Dinikmati.',
		},
		featuredSubtext: {
			en: 'A few of the everyday drinks and freshly baked bites our guests reach for most. Sample menu for demonstration.',
			id: 'Beberapa minuman harian dan sajian pastry pilihan yang paling digemari. Menu ini merupakan contoh demo.',
		},
		viewFullMenu: {
			en: 'View Full Menu',
			id: 'Lihat Semua Menu',
		},
		atmosphereEyebrow: {
			en: 'The Experience',
			id: 'Suasana Kami',
		},
		atmosphereHeadline: {
			en: 'Warm Light, Concrete & Good Company',
			id: 'Cahaya Hangat, Beton & Kebersamaan',
		},
		atmosphereSubtext: {
			en: 'From the first espresso pour of the morning to unhurried afternoon conversations across our wooden communal table.',
			id: 'Dari seduhan espresso pertama di pagi hari hingga obrolan santai di meja kayu panjang kami pada sore hari.',
		},
		viewGallery: {
			en: 'Explore Gallery',
			id: 'Lihat Galeri',
		},
		locationEyebrow: {
			en: 'Visit Kuta Coffee',
			id: 'Kunjungi Kuta Coffee',
		},
		locationHeadline: {
			en: 'Come for the coffee, stay for the moment.',
			id: 'Datang untuk kopinya, betah karena suasananya.',
		},
		locationSubtext: {
			en: 'Visit us at our coffee shop in Kuta, Lombok.',
			id: 'Kunjungi kedai kopi kami di Kuta, Lombok.',
		},
	},
	menuPage: {
		eyebrow: { en: 'Digital Menu', id: 'Menu Digital' },
		headline: { en: 'Simple, Thoughtful, Fresh.', id: 'Sederhana, Segar, Berkualitas.' },
		subtext: {
			en: 'Browse our coffee, non-coffee drinks, and fresh bites. Tap any item to send a prefilled order directly on WhatsApp.',
			id: 'Jelajahi pilihan kopi, minuman non-kopi, dan makanan ringan kami. Klik tombol pesan untuk mengirim pesanan langsung via WhatsApp.',
		},
		demoBanner: {
			en: 'Sample Menu Notice: Items, descriptions, and IDR prices shown below are realistic demo content created for presentation purposes.',
			id: 'Catatan Menu Demo: Daftar item, deskripsi, dan harga dalam Rupiah di bawah merupakan contoh data untuk keperluan demonstrasi.',
		},
		categories: {
			all: { en: 'All', id: 'Semua' },
			coffee: { en: 'Coffee', id: 'Kopi' },
			nonCoffee: { en: 'Non-Coffee', id: 'Non-Kopi' },
			food: { en: 'Food', id: 'Makanan' },
		},
		bestSeller: { en: 'Best Seller', id: 'Favorit' },
		orderItem: { en: 'Order via WA', id: 'Pesan WA' },
		showingItems: { en: 'Showing', id: 'Menampilkan' },
		itemsLabel: { en: 'items', id: 'menu' },
		bottomNote: {
			en: 'Prefer to customize milk, sweetness, or ice level? Just let us know in your WhatsApp message.',
			id: 'Ingin mengatur jenis susu, tingkat manis, atau es? Cukup sampaikan lewat pesan WhatsApp.',
		},
	},
	aboutPage: {
		eyebrow: { en: 'About Us', id: 'Tentang Kami' },
		headline: {
			en: 'A Neighborhood Space Built for Everyday Moments',
			id: 'Ruang Hangat untuk Momen Sehari-hari',
		},
		subtext: {
			en: 'Welcoming locals, travelers, remote workers, and coffee lovers in Kuta, Lombok.',
			id: 'Menyambut warga lokal, wisatawan, pekerja jarak jauh, dan penikmat kopi di Kuta, Lombok.',
		},
		storyEyebrow: { en: 'Our Story', id: 'Cerita Kami' },
		storyTitle: { en: 'Kept Simple on Purpose', id: 'Sederhana dengan Niat Baik' },
		storyP1: {
			en: 'Kuta Coffee started with a straightforward idea: create a bright, comfortable neighborhood cafe where anyone walking through the door immediately feels welcome.',
			id: 'Kuta Coffee berawal dari gagasan sederhana: menghadirkan kedai kopi lingkungan yang terang dan nyaman, di mana siapa pun yang masuk langsung merasa diterima.',
		},
		storyP2: {
			en: 'Whether you live in Kuta, are passing through Lombok on holiday, or need a quiet table to get through a workday, we wanted to offer honest coffee, friendly conversation, and a calm interior that never feels rushed.',
			id: 'Baik Anda tinggal di Kuta, sedang berlibur di Lombok, maupun mencari meja tenang untuk menyelesaikan pekerjaan, kami ingin menyajikan kopi yang jujur, sapaan ramah, dan ruang yang tidak terburu-buru.',
		},
		philosophyEyebrow: { en: 'Coffee Philosophy', id: 'Filosofi Kopi' },
		philosophyTitle: {
			en: 'Approachable, Consistent, Comforting',
			id: 'Akrab, Konsisten, dan Menyenangkan',
		},
		philosophyP1: {
			en: 'We believe good coffee should be easy to enjoy. No intimidating jargon or complicated rules — just well-prepared espresso, balanced milk textures, refreshing cold drinks, and simple food that pairs naturally with your cup.',
			id: 'Kami percaya kopi yang enak seharusnya mudah dinikmati. Tanpa istilah rumit — cukup espresso yang diseduh baik, tekstur susu seimbang, minuman dingin menyegarkan, dan makanan ringan yang pas sebagai teman ngopi.',
		},
		philosophyPillars: [
			{
				title: { en: 'Balanced Everyday Cups', id: 'Cangkir Harian yang Seimbang' },
				desc: {
					en: 'Focused on clean espresso preparation, smooth microfoam, and refreshing iced builds.',
					id: 'Berfokus pada persiapan espresso yang rapi, microfoam halus, dan sajian es yang menyegarkan.',
				},
			},
			{
				title: { en: 'Non-Coffee Welcome Too', id: 'Pilihan Non-Kopi Lengkap' },
				desc: {
					en: 'Thoughtful matcha, spiced chai, and rich chocolate drinks so everyone at the table has a favorite.',
					id: 'Matcha, chai hangat, dan cokelat spesial agar setiap tamu di meja punya pilihan favorit.',
				},
			},
			{
				title: { en: 'Honest Hospitality', id: 'Keramahan yang Tulus' },
				desc: {
					en: 'Casual, attentive service where regulars and first-time visitors feel equally at home.',
					id: 'Pelayanan santai dan ramah agar pelanggan tetap maupun pengunjung baru merasa sama nyamannya.',
				},
			},
		],
		spaceEyebrow: { en: 'Our Space', id: 'Ruang Kami' },
		spaceTitle: {
			en: 'Bright Modern Industrial Design',
			id: 'Desain Modern Industrial yang Terang',
		},
		spaceP1: {
			en: 'Instead of dark corners or loud decor, our interior pairs smooth exposed concrete walls with black steel window frames, natural oak and walnut tables, and soft warm lighting.',
			id: 'Alih-alih sudut gelap atau dekorasi berlebihan, interior kami memadukan dinding beton ekspos dengan jendela rangka baja hitam, meja kayu alami, dan pencahayaan hangat yang lembut.',
		},
		spaceP2: {
			en: 'Large windows fill the cafe with daylight throughout the day, creating a relaxed backdrop for morning coffee, casual catch-ups, and focused remote work.',
			id: 'Jendela besar mengalirkan cahaya matahari sepanjang hari, menciptakan suasana rileks untuk kopi pagi, obrolan santai, maupun kerja fokus.',
		},
		whyEyebrow: { en: 'Why Visit Kuta Coffee?', id: 'Mengapa ke Kuta Coffee?' },
		whyTitle: {
			en: 'Designed Around How You Actually Spend Your Day',
			id: 'Dirancang untuk Menemani Aktivitas Anda',
		},
		reasons: [
			{
				title: { en: 'Bright, Airy Interior', id: 'Interior Terang & Lapang' },
				desc: {
					en: 'Generous natural light, clean lines, and comfortable spacing between tables.',
					id: 'Cahaya alami melimpah, desain bersih, dan jarak antarmeja yang lega.',
				},
			},
			{
				title: { en: 'Remote-Work Friendly', id: 'Ramah Pekerja Jarak Jauh' },
				desc: {
					en: 'Long wooden communal table, calm background music, and seating made for longer stays.',
					id: 'Meja kayu komunal luas, musik latar tenang, dan kursi nyaman untuk duduk lama.',
				},
			},
			{
				title: { en: 'Easy WhatsApp Ordering', id: 'Pesan Mudah via WhatsApp' },
				desc: {
					en: 'Skip the wait by sending your pickup inquiry or order directly through WhatsApp.',
					id: 'Kirim pertanyaan atau pesanan takeaway langsung melalui WhatsApp tanpa ribet.',
				},
			},
			{
				title: { en: 'For Locals & Travelers', id: 'Untuk Warga & Wisatawan' },
				desc: {
					en: 'Bilingual menu and welcoming atmosphere right in the heart of Kuta, Lombok.',
					id: 'Menu dwibahasa dan suasana bersahabat di pusat kawasan Kuta, Lombok.',
				},
			},
		],
	},
	galleryPage: {
		eyebrow: { en: 'Gallery', id: 'Galeri' },
		headline: { en: 'Inside Kuta Coffee', id: 'Suasana di Kuta Coffee' },
		subtext: {
			en: 'A glimpse into our bright industrial space, daily brews, fresh pastries, and everyday moments.',
			id: 'Potret ruang industrial yang terang, seduhan harian, pastry segar, dan momen kebersamaan.',
		},
		filters: {
			all: { en: 'All', id: 'Semua' },
			interior: { en: 'Interior', id: 'Interior' },
			coffee: { en: 'Coffee & Drinks', id: 'Kopi & Minuman' },
			food: { en: 'Food & Pastries', id: 'Makanan & Pastry' },
			people: { en: 'Barista & Moments', id: 'Barista & Momen' },
		},
		closeHint: {
			en: 'Press Esc or click outside to close',
			id: 'Tekan Esc atau klik di luar untuk menutup',
		},
	},
	contactPage: {
		eyebrow: { en: 'Contact', id: 'Kontak' },
		headline: { en: "Let's Grab a Coffee", id: 'Mari Ngopi Bareng' },
		subtext: {
			en: 'Drop by our shop in Kuta, Lombok, send us a message on WhatsApp, or follow along on Instagram.',
			id: 'Mampir ke kedai kami di Kuta, Lombok, kirim pesan via WhatsApp, atau ikuti kami di Instagram.',
		},
		placeholderNotice: {
			en: 'Demo Contact Details: Address, phone number, email, and map pin shown on this page are clearly marked placeholders for portfolio presentation.',
			id: 'Detail Kontak Demo: Alamat, nomor telepon, email, dan titik peta pada halaman ini merupakan data placeholder untuk keperluan portofolio.',
		},
		cards: {
			address: { en: 'Address', id: 'Alamat' },
			hours: { en: 'Opening Hours', id: 'Jam Buka' },
			whatsapp: { en: 'WhatsApp', id: 'WhatsApp' },
			instagram: { en: 'Instagram', id: 'Instagram' },
		},
		mapBadge: {
			en: 'Map Embed Placeholder',
			id: 'Placeholder Peta Lokasi',
		},
		mapTitle: {
			en: 'Kuta, Lombok — Central Area',
			id: 'Kuta, Lombok — Area Pusat',
		},
		mapSubtext: {
			en: 'Interactive Google Maps embed can be connected here once the final shop street address is confirmed.',
			id: 'Embed Google Maps interaktif dapat dihubungkan di sini setelah alamat resmi kedai dikonfirmasi.',
		},
		openInMaps: {
			en: 'Open Directions in Google Maps',
			id: 'Buka Rute di Google Maps',
		},
		directContactTitle: {
			en: 'Quickest Way to Reach Us',
			id: 'Cara Tercepat Menghubungi Kami',
		},
		directContactBody: {
			en: 'Want to check seating availability, ask about menu items, or place a quick pickup order? Send us a WhatsApp message and our team will be glad to help.',
			id: 'Ingin menanyakan ketersediaan meja, detail menu, atau pesan cepat untuk diambil? Kirim pesan WhatsApp dan tim kami siap membantu.',
		},
		chatWhatsapp: {
			en: 'Chat on WhatsApp',
			id: 'Chat di WhatsApp',
		},
		followInstagram: {
			en: 'Follow on Instagram',
			id: 'Ikuti di Instagram',
		},
	},
	footer: {
		navigation: { en: 'Navigation', id: 'Navigasi' },
		visitUs: { en: 'Visit Us', id: 'Kunjungi Kami' },
		hours: { en: 'Opening Hours', id: 'Jam Operasional' },
		connect: { en: 'Connect', id: 'Terhubung' },
		demoNote: {
			en: 'Portfolio demo website for a coffee shop brand in Kuta, Lombok.',
			id: 'Website portofolio demo untuk brand kedai kopi di Kuta, Lombok.',
		},
		rights: {
			en: 'All rights reserved.',
			id: 'Hak cipta dilindungi.',
		},
	},
	cart: {
		title: { en: 'Your Order', id: 'Keranjang Pesanan' },
		openLabel: { en: 'Open order cart', id: 'Buka keranjang pesanan' },
		closeLabel: { en: 'Close order cart', id: 'Tutup keranjang pesanan' },
		addToCart: { en: 'Add', id: 'Tambah' },
		viewCart: { en: 'View Cart', id: 'Lihat Keranjang' },
		itemsCount: { en: 'items', id: 'item' },
		itemSingular: { en: 'item', id: 'item' },
		emptyTitle: { en: 'Your cart is still empty', id: 'Keranjang masih kosong' },
		emptyDesc: {
			en: 'Save your favorite coffee, drinks, or pastries here, then send everything in one WhatsApp message.',
			id: 'Simpan kopi, minuman, atau pastry favoritmu di sini, lalu kirim semuanya dalam satu pesan WhatsApp.',
		},
		browseMenu: { en: 'Explore Menu', id: 'Lihat Menu' },
		nameLabel: { en: 'Name (optional)', id: 'Nama (opsional)' },
		namePlaceholder: { en: 'e.g. Budi', id: 'contoh: Budi' },
		noteLabel: { en: 'Order note (optional)', id: 'Catatan pesanan (opsional)' },
		notePlaceholder: {
			en: 'e.g. Less ice, oat milk, takeaway',
			id: 'contoh: Less ice, oat milk, takeaway',
		},
		totalLabel: { en: 'Estimated Total', id: 'Total Estimasi' },
		checkoutWhatsapp: {
			en: 'Order via WhatsApp',
			id: 'Pesan via WhatsApp',
		},
		clearCart: { en: 'Clear cart', id: 'Kosongkan' },
		removeItem: { en: 'Remove item', id: 'Hapus item' },
		decreaseQty: { en: 'Decrease quantity', id: 'Kurangi jumlah' },
		increaseQty: { en: 'Increase quantity', id: 'Tambah jumlah' },
		whatsappHint: {
			en: 'Your order list will be prefilled automatically in WhatsApp.',
			id: 'Daftar pesanan akan otomatis terisi di pesan WhatsApp.',
		},
	},
} as const;
