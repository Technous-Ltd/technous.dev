// Translations (Turkish, German, Spanish, French, Italian, Portuguese, Chinese, Japanese, Russian, Hindi) for every element tagged with data-i18n / data-i18n-placeholder / data-i18n-label.
// English is captured from the markup itself at load time, so it never goes stale.
(function () {
  var TR = {
    'nav.apps': 'Uygulamalar',
    'nav.studio': 'Stüdyo',
    'nav.work': 'Birlikte çalışalım',
    'nav.contact': 'İletişim',

    'hero.title': 'Her güne uygulamalar, <em>özenle yapılmış.</em>',
    'hero.desc': 'Technous bağımsız bir uygulama stüdyosudur. Kendi uygulamalarımızı tasarlar, geliştirir ve işletiriz: tek bir işi iyi yapan, gizliliğinize saygı duyan ve her gün kullanması keyifli, odaklı araçlar.',
    'hero.apps': 'Uygulamalarımızı görün',
    'hero.studio': 'Nasıl geliştiriyoruz',
    'hero.apps.nimble': 'Yapay zeka koçu',
    'hero.apps.tact': 'Yazım aracı',
    'hero.apps.skye': 'Yapay zeka astroloğu',

    'apps.badge': 'Uygulamalarımız',
    'apps.title': 'Geliştirdiğimiz ve her gün kullandığımız uygulamalar',
    'products.tact.tagline': 'Her seferinde doğru söyleyin',
    'products.tact.desc': 'Tact mesajlarınıza doğru tonu verir ve yapay zeka komutlarınızı daha etkili hale getirir. Tasarımı gereği gizli; sözleriniz asla kaydedilmez.',
    'products.nimble.tagline': 'Sabah koçun',
    'products.nimble.desc': "Mira, Arden, Vexo veya Kai'den birini seçin; ruh halinize, hedeflerinize ve alışkanlıklarınıza göre hazırlanmış taze bir mesajla onların sesine uyanın.",
    'products.soon': 'Yakında',
    'products.skye.tagline': 'Kozmik kızın',
    'products.skye.desc': 'Doğum haritan, bugünün gökyüzü ve tarot hakkında Skye ile istediğin zaman sohbet et. Yıldızlarını okur ve seninle bir arkadaş gibi konuşur.',

    'studio.badge': 'Stüdyo',
    'studio.title': 'Uygulamalarımızı nasıl yapıyoruz',
    'studio.desc': 'Kendimizin de kullanmak istediği ürünleri geliştiren küçük ve deneyimli bir ekibiz. Asla taviz vermediğimiz birkaç kural:',
    'studio.1.title': 'Gündelik anlar için',
    'studio.1.desc': 'Uyanmak, bir mesaj yazmak, yıldızlarına bakmak. Her gün yaşanan küçük anlar için geliştiriyoruz.',
    'studio.2.title': 'Tasarımı gereği gizli',
    'studio.2.desc': 'Yalnızca uygulamanın çalışması için gerekeni toplarız ve bunun ne olduğunu açıkça söyleriz.',
    'studio.3.title': 'Ayrıntılara özen',
    'studio.3.desc': 'Hareket, ses ve sözcükler; her ekranda ve her dilde doğru hissettirene kadar ince ayar.',
    'studio.4.title': 'Uzun soluklu',
    'studio.4.desc': 'Yayınladığımızı biz işletiriz. Güncellemeler, destek ve düzeltmeler lansmandan çok sonra da sürer.',

    'work.badge': 'Birlikte çalışalım',
    'work.title': 'Seçili projelerde de ortaklık yapıyoruz',
    'work.desc': 'Zaman zaman inandığımız bir şey geliştiren şirketlerle ekip oluyor, kendi uygulamalarımızın arkasındaki ürün mühendisliği, keşif ve bulut deneyimini onlara da taşıyoruz.',
    'work.reach': 'Bize anlatın',

    'footer.tagline': 'Technous Ltd. Özenle yapıldı.',
    'footer.privacy': 'Gizlilik politikası',
    'footer.terms': 'Şartlar ve koşullar',
    'footer.contact': 'İletişim',
    'footer.home': 'Ana sayfa',

    'contact.badge': 'İletişim',
    'contact.title': 'Merhaba deyin',
    'contact.desc': 'Uygulamalarımız hakkında sorular, basın, ortaklıklar ya da aklınızdaki bir proje. Bize yazın, bir iş günü içinde yanıt verelim.',
    'contact.form.topic': 'Konu nedir?',
    'contact.topic.apps': 'Uygulama desteği',
    'lb.contact.topic.pick': 'Ya da bir uygulama seçin',
    'contact.topic.press': 'Basın ve medya',
    'contact.topic.work': 'Ortaklık veya proje',
    'contact.topic.careers': 'Kariyer',
    'contact.topic.other': 'Başka bir konu',
    'contact.form.name': 'Ad soyad',
    'contact.form.email': 'E-posta',
    'contact.form.company': 'Şirket (isteğe bağlı)',
    'contact.form.message': 'Size nasıl yardımcı olabiliriz?',
    'contact.form.send': 'Mesaj gönder',
    'contact.details.title': 'Kısa bilgiler',
    'contact.details.desc': 'E-postayı mı tercih edersiniz? Bize doğrudan yazın, notunuzu doğru kişiye iletelim.',
    'contact.details.remote': 'Uzaktan öncelikli, GMT çalışma saatleri',
    'contact.details.response': '1 iş günü içinde yanıt',
    'contact.include.title': 'Daha hızlı yanıt vermemize yardımcı olur',
    'contact.include.1': 'Destek için: uygulama, cihazınız ve ne olduğu',
    'contact.include.2': 'Basın için: yayın kuruluşunuz ve son teslim tarihi',
    'contact.include.3': 'Projeler için: hedefler, zaman planı ve bütçe',
    'contact.include.4': 'Kariyer için: çalışmalarınızın veya özgeçmişinizin bağlantısı',
    'contact.status': 'E-posta istemciniz açılıyor. Açılmazsa bize doğrudan hello@technous.dev adresinden yazın',

    'ph.contact.form.company': 'Şirket adı',
    'ph.contact.form.message': 'Aklınızdakini anlatın'
  };

  var DE = {
    'nav.apps': 'Apps',
    'nav.studio': 'Studio',
    'nav.work': 'Zusammenarbeit',
    'nav.contact': 'Kontakt',

    'hero.title': 'Apps für jeden Tag, <em>mit Sorgfalt gemacht.</em>',
    'hero.desc': 'Technous ist ein unabhängiges App-Studio. Wir entwerfen, entwickeln und betreiben unsere eigenen Apps: fokussierte Werkzeuge, die eine Sache gut machen, Ihre Privatsphäre respektieren und sich jeden Tag gut anfühlen.',
    'hero.apps': 'Unsere Apps ansehen',
    'hero.studio': 'Wie wir bauen',
    'hero.apps.nimble': 'KI-Coach',
    'hero.apps.tact': 'Schreibwerkzeug',
    'hero.apps.skye': 'KI-Astrologin',

    'apps.badge': 'Unsere Apps',
    'apps.title': 'Apps, die wir bauen und selbst täglich nutzen',
    'products.tact.tagline': 'Jedes Mal den richtigen Ton treffen',
    'products.tact.desc': 'Tact gibt Ihren Nachrichten den perfekten Ton und macht Ihre KI-Prompts wirksamer. Privat by Design – Ihre Worte werden nie gespeichert.',
    'products.nimble.tagline': 'Dein Morgen-Coach',
    'products.nimble.desc': 'Wählen Sie eine von vier Figuren – Mira, Arden, Vexo oder Kai – und wachen Sie zu ihrer Stimme auf, mit einer frischen Nachricht rund um Ihre Stimmung, Ihre Ziele und Ihre Gewohnheiten.',
    'products.soon': 'Bald',
    'products.skye.tagline': 'Dein kosmisches Girl',
    'products.skye.desc': 'Sprich mit Skye jederzeit über dein Geburtshoroskop, den Himmel von heute und Tarot. Sie liest deine Sterne und redet mit dir wie eine Freundin.',

    'studio.badge': 'Studio',
    'studio.title': 'Wie wir Apps machen',
    'studio.desc': 'Wir sind ein kleines, erfahrenes Team und bauen Produkte, die wir selbst nutzen wollen. Ein paar Regeln, an denen wir festhalten:',
    'studio.1.title': 'Für kleine Momente im Alltag',
    'studio.1.desc': 'Aufwachen, eine Nachricht schreiben, einen Blick in die Sterne werfen. Wir bauen für die kleinen Momente, die jeden Tag passieren.',
    'studio.2.title': 'Privat by Design',
    'studio.2.desc': 'Wir erheben nur, was eine App zum Funktionieren braucht, und sagen klar, was das ist.',
    'studio.3.title': 'Liebe zum Detail',
    'studio.3.desc': 'Bewegung, Klang und Worte, so lange verfeinert, bis sie sich richtig anfühlen – auf jedem Screen und in jeder Sprache.',
    'studio.4.title': 'Auf Dauer angelegt',
    'studio.4.desc': 'Wir betreiben, was wir veröffentlichen. Updates, Support und Fixes gibt es auch lange nach dem Launch.',

    'work.badge': 'Zusammenarbeit',
    'work.title': 'Ausgewählte Projekte begleiten wir auch als Partner',
    'work.desc': 'Ab und zu arbeiten wir mit Unternehmen zusammen, die etwas bauen, an das wir glauben – mit derselben Produktentwicklung, Discovery- und Cloud-Erfahrung, die hinter unseren eigenen Apps steckt.',
    'work.reach': 'Erzählen Sie uns davon',

    'footer.tagline': 'Technous Ltd. Mit Sorgfalt gebaut.',
    'footer.privacy': 'Datenschutzerklärung',
    'footer.terms': 'Allgemeine Geschäftsbedingungen',
    'footer.contact': 'Kontakt',
    'footer.home': 'Startseite',

    'contact.badge': 'Kontakt',
    'contact.title': 'Sagen Sie Hallo',
    'contact.desc': 'Fragen zu unseren Apps, Presse, Partnerschaften oder ein Projekt im Kopf? Schreiben Sie uns, wir antworten innerhalb eines Werktags.',
    'contact.form.topic': 'Worum geht es?',
    'contact.topic.apps': 'App-Support',
    'lb.contact.topic.pick': 'Oder eine App wählen',
    'contact.topic.press': 'Presse und Medien',
    'contact.topic.work': 'Partnerschaft oder Projekt',
    'contact.topic.careers': 'Karriere',
    'contact.topic.other': 'Etwas anderes',
    'contact.form.name': 'Vollständiger Name',
    'contact.form.email': 'E-Mail',
    'contact.form.company': 'Unternehmen (optional)',
    'contact.form.message': 'Wie können wir helfen?',
    'contact.form.send': 'Nachricht senden',
    'contact.details.title': 'Kurz und knapp',
    'contact.details.desc': 'Lieber per E-Mail? Schreiben Sie uns direkt, wir leiten Ihre Nachricht an die richtige Person weiter.',
    'contact.details.remote': 'Remote-first, Kernzeiten GMT',
    'contact.details.response': 'Antwort innerhalb von 1 Werktag',
    'contact.include.title': 'So können wir schneller antworten',
    'contact.include.1': 'Für Support: die App, Ihr Gerät und was passiert ist',
    'contact.include.2': 'Für Presse: Ihr Medium und Ihre Deadline',
    'contact.include.3': 'Für Projekte: Ziele, Zeitplan und Budget',
    'contact.include.4': 'Für Karriere: ein Link zu Ihren Arbeiten oder Ihrem Lebenslauf',
    'contact.status': 'Ihr E-Mail-Programm wird geöffnet. Falls nicht, schreiben Sie uns direkt an hello@technous.dev',

    'ph.contact.form.company': 'Firmenname',
    'ph.contact.form.message': 'Erzählen Sie uns, worum es geht'
  };

  var ES = {
    'nav.apps': 'Apps',
    'nav.studio': 'Estudio',
    'nav.work': 'Trabajemos juntos',
    'nav.contact': 'Contacto',

    'hero.title': 'Apps para cada día, <em>hechas con cariño.</em>',
    'hero.desc': 'Technous es un estudio de apps independiente. Diseñamos, desarrollamos y gestionamos nuestras propias apps: herramientas enfocadas que hacen una cosa bien, respetan tu privacidad y da gusto usar cada día.',
    'hero.apps': 'Ver nuestras apps',
    'hero.studio': 'Cómo creamos',
    'hero.apps.nimble': 'Coach con IA',
    'hero.apps.tact': 'Herramienta de escritura',
    'hero.apps.skye': 'Astróloga con IA',

    'apps.badge': 'Nuestras apps',
    'apps.title': 'Apps que creamos y usamos cada día',
    'products.tact.tagline': 'Dilo bien, siempre',
    'products.tact.desc': 'Tact da a tus mensajes el tono perfecto y hace que tus prompts de IA rindan más. Privada por diseño: tus palabras nunca se guardan.',
    'products.nimble.tagline': 'Tu coach matutino',
    'products.nimble.desc': 'Elige uno de cuatro personajes, Mira, Arden, Vexo o Kai, y despierta con su voz y un mensaje nuevo pensado para tu estado de ánimo, tus metas y tus hábitos.',
    'products.soon': 'Pronto',
    'products.skye.tagline': 'Tu chica cósmica',
    'products.skye.desc': 'Habla con Skye sobre tu carta natal, el cielo de hoy y el tarot cuando quieras. Lee tus estrellas y charla contigo como una amiga.',

    'studio.badge': 'Estudio',
    'studio.title': 'Cómo hacemos nuestras apps',
    'studio.desc': 'Somos un equipo pequeño y con experiencia que crea productos que queremos usar nosotros mismos. Unas cuantas reglas que no rompemos:',
    'studio.1.title': 'Para los momentos de cada día',
    'studio.1.desc': 'Despertarte, escribir un mensaje, mirar tus estrellas. Creamos para los pequeños momentos que ocurren cada día.',
    'studio.2.title': 'Privacidad por diseño',
    'studio.2.desc': 'Solo recogemos lo que una app necesita para funcionar y te decimos claramente qué es.',
    'studio.3.title': 'Cuidamos los detalles',
    'studio.3.desc': 'Movimiento, sonido y palabras ajustados hasta que se sienten bien, en cada pantalla y en cada idioma.',
    'studio.4.title': 'Aquí para quedarnos',
    'studio.4.desc': 'Mantenemos lo que lanzamos. Las actualizaciones, el soporte y las correcciones siguen llegando mucho después del lanzamiento.',

    'work.badge': 'Trabajemos juntos',
    'work.title': 'También colaboramos en proyectos seleccionados',
    'work.desc': 'De vez en cuando nos unimos a empresas que crean algo en lo que creemos, y aportamos la misma experiencia en ingeniería de producto, descubrimiento y nube que hay detrás de nuestras propias apps.',
    'work.reach': 'Cuéntanos',

    'footer.tagline': 'Technous Ltd. Hecho con cariño.',
    'footer.privacy': 'Política de privacidad',
    'footer.terms': 'Términos y condiciones',
    'footer.contact': 'Contacto',
    'footer.home': 'Inicio',

    'contact.badge': 'Contacto',
    'contact.title': 'Salúdanos',
    'contact.desc': 'Preguntas sobre nuestras apps, prensa, colaboraciones o un proyecto en mente. Escríbenos y te responderemos en un día laborable.',
    'contact.form.topic': '¿De qué se trata?',
    'contact.topic.apps': 'Soporte de apps',
    'lb.contact.topic.pick': 'O elige una app',
    'contact.topic.press': 'Prensa y medios',
    'contact.topic.work': 'Colaboración o proyecto',
    'contact.topic.careers': 'Empleo',
    'contact.topic.other': 'Otro tema',
    'contact.form.name': 'Nombre completo',
    'contact.form.email': 'Correo electrónico',
    'contact.form.company': 'Empresa (opcional)',
    'contact.form.message': '¿Cómo podemos ayudarte?',
    'contact.form.send': 'Enviar mensaje',
    'contact.details.title': 'Datos rápidos',
    'contact.details.desc': '¿Prefieres el correo? Escríbenos directamente y haremos llegar tu nota a la persona adecuada.',
    'contact.details.remote': 'En remoto, horario principal GMT',
    'contact.details.response': 'Respuesta en 1 día laborable',
    'contact.include.title': 'Nos ayuda a responder antes',
    'contact.include.1': 'Para soporte: la app, tu dispositivo y qué ha pasado',
    'contact.include.2': 'Para prensa: tu medio y tu fecha límite',
    'contact.include.3': 'Para proyectos: objetivos, plazos y presupuesto',
    'contact.include.4': 'Para empleo: un enlace a tu trabajo o CV',
    'contact.status': 'Abriendo tu cliente de correo. Si no se abre, escríbenos directamente a hello@technous.dev',

    'ph.contact.form.company': 'Nombre de la empresa',
    'ph.contact.form.message': 'Cuéntanos qué tienes en mente'
  };

  var FR = {
    'nav.apps': 'Apps',
    'nav.studio': 'Studio',
    'nav.work': 'Collaborer',
    'nav.contact': 'Contact',

    'hero.title': 'Des apps pour chaque jour, <em>faites avec soin.</em>',
    'hero.desc': 'Technous est un studio d’apps indépendant. Nous concevons, développons et faisons vivre nos propres apps : des outils ciblés qui font une chose bien, respectent votre vie privée et sont agréables à utiliser chaque jour.',
    'hero.apps': 'Voir nos apps',
    'hero.studio': 'Notre façon de faire',
    'hero.apps.nimble': 'Coach IA',
    'hero.apps.tact': 'Outil d’écriture',
    'hero.apps.skye': 'Astrologue IA',

    'apps.badge': 'Nos apps',
    'apps.title': 'Des apps que nous créons et utilisons chaque jour',
    'products.tact.tagline': 'Le mot juste, à chaque fois',
    'products.tact.desc': 'Tact donne à vos messages le ton parfait et rend vos prompts IA plus efficaces. Confidentiel par conception : vos mots ne sont jamais enregistrés.',
    'products.nimble.tagline': 'Ton coach du matin',
    'products.nimble.desc': 'Choisissez l’un des quatre personnages, Mira, Arden, Vexo ou Kai, et réveillez-vous avec sa voix et un message inédit adapté à votre humeur, vos objectifs et vos habitudes.',
    'products.soon': 'Bientôt',
    'products.skye.tagline': 'Ta copine cosmique',
    'products.skye.desc': 'Parle avec Skye de ton thème astral, du ciel du jour et du tarot, quand tu veux. Elle lit tes étoiles et discute avec toi comme une amie.',

    'studio.badge': 'Studio',
    'studio.title': 'Comment nous créons nos apps',
    'studio.desc': 'Nous sommes une petite équipe expérimentée qui crée des produits que nous voulons utiliser nous-mêmes. Quelques règles auxquelles nous ne dérogeons pas :',
    'studio.1.title': 'Pour les moments du quotidien',
    'studio.1.desc': 'Se réveiller, écrire un message, consulter ses étoiles. Nous créons pour les petits moments de chaque jour.',
    'studio.2.title': 'Confidentiel par conception',
    'studio.2.desc': 'Nous ne collectons que ce dont une app a besoin pour fonctionner, et nous disons clairement de quoi il s’agit.',
    'studio.3.title': 'Le souci du détail',
    'studio.3.desc': 'Mouvement, son et mots ajustés jusqu’à ce qu’ils sonnent juste, sur chaque écran et dans chaque langue.',
    'studio.4.title': 'Sur le long terme',
    'studio.4.desc': 'Nous faisons vivre ce que nous publions. Mises à jour, support et correctifs continuent bien après le lancement.',

    'work.badge': 'Collaborer',
    'work.title': 'Nous collaborons aussi sur certains projets',
    'work.desc': 'De temps en temps, nous faisons équipe avec des entreprises qui construisent quelque chose en quoi nous croyons, en apportant la même expertise en ingénierie produit, discovery et cloud que celle derrière nos propres apps.',
    'work.reach': 'Parlez-nous de votre projet',

    'footer.tagline': 'Technous Ltd. Fait avec soin.',
    'footer.privacy': 'Politique de confidentialité',
    'footer.terms': 'Conditions générales',
    'footer.contact': 'Contact',
    'footer.home': 'Accueil',

    'contact.badge': 'Contact',
    'contact.title': 'Dites bonjour',
    'contact.desc': 'Des questions sur nos apps, la presse, un partenariat ou un projet en tête ? Écrivez-nous, nous répondons sous un jour ouvré.',
    'contact.form.topic': 'De quoi s’agit-il ?',
    'contact.topic.apps': 'Support des apps',
    'lb.contact.topic.pick': 'Ou choisissez une app',
    'contact.topic.press': 'Presse et médias',
    'contact.topic.work': 'Partenariat ou projet',
    'contact.topic.careers': 'Carrières',
    'contact.topic.other': 'Autre chose',
    'contact.form.name': 'Nom complet',
    'contact.form.email': 'E-mail',
    'contact.form.company': 'Entreprise (facultatif)',
    'contact.form.message': 'Comment pouvons-nous vous aider ?',
    'contact.form.send': 'Envoyer le message',
    'contact.details.title': 'En bref',
    'contact.details.desc': 'Vous préférez l’e-mail ? Écrivez-nous directement et nous transmettrons votre message à la bonne personne.',
    'contact.details.remote': 'En télétravail, horaires principaux GMT',
    'contact.details.response': 'Réponse sous 1 jour ouvré',
    'contact.include.title': 'Pour une réponse plus rapide',
    'contact.include.1': 'Pour le support : l’app, votre appareil et ce qui s’est passé',
    'contact.include.2': 'Pour la presse : votre média et votre date limite',
    'contact.include.3': 'Pour les projets : objectifs, calendrier et budget',
    'contact.include.4': 'Pour les carrières : un lien vers vos travaux ou votre CV',
    'contact.status': 'Ouverture de votre messagerie. Si elle ne s’ouvre pas, écrivez-nous directement à hello@technous.dev',

    'ph.contact.form.company': 'Nom de l’entreprise',
    'ph.contact.form.message': 'Dites-nous ce que vous avez en tête'
  };

  var IT = {
    'nav.apps': 'App',
    'nav.studio': 'Studio',
    'nav.work': 'Collabora con noi',
    'nav.contact': 'Contatti',

    'hero.title': 'App per ogni giorno, <em>fatte con cura.</em>',
    'hero.desc': 'Technous è uno studio di app indipendente. Progettiamo, sviluppiamo e gestiamo le nostre app: strumenti mirati che fanno bene una cosa sola, rispettano la tua privacy e sono piacevoli da usare ogni giorno.',
    'hero.apps': 'Scopri le nostre app',
    'hero.studio': 'Come lavoriamo',
    'hero.apps.nimble': 'Coach IA',
    'hero.apps.tact': 'Strumento di scrittura',
    'hero.apps.skye': 'Astrologa IA',

    'apps.badge': 'Le nostre app',
    'apps.title': 'App che creiamo e usiamo ogni giorno',
    'products.tact.tagline': 'Dillo nel modo giusto, sempre',
    'products.tact.desc': 'Tact dà ai tuoi messaggi il tono perfetto e rende più efficaci i tuoi prompt IA. Pensata per la privacy: le tue parole non vengono mai salvate.',
    'products.nimble.tagline': 'Il tuo coach del mattino',
    'products.nimble.desc': 'Scegli uno dei quattro personaggi, Mira, Arden, Vexo o Kai, e svegliati con la sua voce e un messaggio nuovo pensato per il tuo umore, i tuoi obiettivi e le tue abitudini.',
    'products.soon': 'Presto',
    'products.skye.tagline': 'La tua amica cosmica',
    'products.skye.desc': 'Parla con Skye del tuo tema natale, del cielo di oggi e dei tarocchi, quando vuoi. Legge le tue stelle e chiacchiera con te come un’amica.',

    'studio.badge': 'Studio',
    'studio.title': 'Come creiamo le nostre app',
    'studio.desc': 'Siamo un team piccolo ed esperto che crea prodotti che vogliamo usare noi per primi. Alcune regole su cui non transigiamo:',
    'studio.1.title': 'Per i momenti di ogni giorno',
    'studio.1.desc': 'Svegliarsi, scrivere un messaggio, guardare le stelle. Creiamo per i piccoli momenti che accadono ogni giorno.',
    'studio.2.title': 'Pensate per la privacy',
    'studio.2.desc': 'Raccogliamo solo ciò che serve a un’app per funzionare, e diciamo chiaramente di cosa si tratta.',
    'studio.3.title': 'Cura dei dettagli',
    'studio.3.desc': 'Movimenti, suoni e parole rifiniti finché non suonano giusti, su ogni schermo e in ogni lingua.',
    'studio.4.title': 'Qui per restare',
    'studio.4.desc': 'Gestiamo ciò che pubblichiamo. Aggiornamenti, supporto e correzioni continuano ad arrivare ben oltre il lancio.',

    'work.badge': 'Collabora con noi',
    'work.title': 'Collaboriamo anche su progetti selezionati',
    'work.desc': 'Di tanto in tanto facciamo squadra con aziende che costruiscono qualcosa in cui crediamo, portando la stessa esperienza di product engineering, discovery e cloud che sta dietro alle nostre app.',
    'work.reach': 'Raccontaci il tuo progetto',

    'footer.tagline': 'Technous Ltd. Fatto con cura.',
    'footer.privacy': 'Informativa sulla privacy',
    'footer.terms': 'Termini e condizioni',
    'footer.contact': 'Contatti',
    'footer.home': 'Home',

    'contact.badge': 'Contatti',
    'contact.title': 'Salutaci',
    'contact.desc': 'Domande sulle nostre app, stampa, collaborazioni o un progetto in mente? Scrivici e ti risponderemo entro un giorno lavorativo.',
    'contact.form.topic': 'Di cosa si tratta?',
    'contact.topic.apps': 'Supporto app',
    'lb.contact.topic.pick': 'Oppure scegli un’app',
    'contact.topic.press': 'Stampa e media',
    'contact.topic.work': 'Collaborazione o progetto',
    'contact.topic.careers': 'Lavora con noi',
    'contact.topic.other': 'Altro',
    'contact.form.name': 'Nome e cognome',
    'contact.form.email': 'Email',
    'contact.form.company': 'Azienda (facoltativo)',
    'contact.form.message': 'Come possiamo aiutarti?',
    'contact.form.send': 'Invia messaggio',
    'contact.details.title': 'In breve',
    'contact.details.desc': 'Preferisci l’email? Scrivici direttamente e inoltreremo il tuo messaggio alla persona giusta.',
    'contact.details.remote': 'Da remoto, orario principale GMT',
    'contact.details.response': 'Risposta entro 1 giorno lavorativo',
    'contact.include.title': 'Ci aiuta a rispondere prima',
    'contact.include.1': 'Per il supporto: l’app, il tuo dispositivo e cosa è successo',
    'contact.include.2': 'Per la stampa: la tua testata e la scadenza',
    'contact.include.3': 'Per i progetti: obiettivi, tempistiche e budget',
    'contact.include.4': 'Per le candidature: un link ai tuoi lavori o al CV',
    'contact.status': 'Apertura del tuo client email. Se non si apre, scrivici direttamente a hello@technous.dev',

    'ph.contact.form.company': 'Nome dell’azienda',
    'ph.contact.form.message': 'Raccontaci cosa hai in mente'
  };

  var PT = {
    'nav.apps': 'Apps',
    'nav.studio': 'Estúdio',
    'nav.work': 'Colaboração',
    'nav.contact': 'Contato',

    'hero.title': 'Apps para o dia a dia, <em>feitos com carinho.</em>',
    'hero.desc': 'A Technous é um estúdio de apps independente. Projetamos, desenvolvemos e mantemos nossos próprios apps: ferramentas focadas que fazem uma coisa bem, respeitam sua privacidade e são agradáveis de usar todos os dias.',
    'hero.apps': 'Conheça nossos apps',
    'hero.studio': 'Como criamos',
    'hero.apps.nimble': 'Coach com IA',
    'hero.apps.tact': 'Ferramenta de escrita',
    'hero.apps.skye': 'Astróloga com IA',

    'apps.badge': 'Nossos apps',
    'apps.title': 'Apps que criamos e usamos todos os dias',
    'products.tact.tagline': 'Diga do jeito certo, sempre',
    'products.tact.desc': 'O Tact dá às suas mensagens o tom perfeito e faz seus prompts de IA renderem mais. Privado por design: suas palavras nunca são salvas.',
    'products.nimble.tagline': 'Seu coach matinal',
    'products.nimble.desc': 'Escolha um de quatro personagens, Mira, Arden, Vexo ou Kai, e acorde com a voz escolhida e uma mensagem nova, pensada para o seu humor, suas metas e seus hábitos.',
    'products.soon': 'Em breve',
    'products.skye.tagline': 'Sua garota cósmica',
    'products.skye.desc': 'Converse com a Skye sobre seu mapa astral, o céu de hoje e tarô, quando quiser. Ela lê suas estrelas e conversa com você como uma amiga.',

    'studio.badge': 'Estúdio',
    'studio.title': 'Como fazemos nossos apps',
    'studio.desc': 'Somos uma equipe pequena e experiente que cria produtos que nós mesmos queremos usar. Algumas regras das quais não abrimos mão:',
    'studio.1.title': 'Para os momentos do dia a dia',
    'studio.1.desc': 'Acordar, escrever uma mensagem, olhar suas estrelas. Criamos para os pequenos momentos que acontecem todos os dias.',
    'studio.2.title': 'Privado por design',
    'studio.2.desc': 'Coletamos só o que um app precisa para funcionar, e dizemos claramente o que é.',
    'studio.3.title': 'Capricho nos detalhes',
    'studio.3.desc': 'Movimento, som e palavras ajustados até parecerem certos, em cada tela e em cada idioma.',
    'studio.4.title': 'Para o longo prazo',
    'studio.4.desc': 'Mantemos o que lançamos. Atualizações, suporte e correções continuam chegando muito depois do lançamento.',

    'work.badge': 'Colaboração',
    'work.title': 'Também fazemos parcerias em projetos selecionados',
    'work.desc': 'De vez em quando nos unimos a empresas que estão criando algo em que acreditamos, trazendo a mesma experiência em engenharia de produto, discovery e nuvem que está por trás dos nossos próprios apps.',
    'work.reach': 'Conte para a gente',

    'footer.tagline': 'Technous Ltd. Feito com carinho.',
    'footer.privacy': 'Política de privacidade',
    'footer.terms': 'Termos e condições',
    'footer.contact': 'Contato',
    'footer.home': 'Início',

    'contact.badge': 'Contato',
    'contact.title': 'Diga olá',
    'contact.desc': 'Dúvidas sobre nossos apps, imprensa, parcerias ou um projeto em mente? Escreva para a gente e responderemos em até um dia útil.',
    'contact.form.topic': 'Qual é o assunto?',
    'contact.topic.apps': 'Suporte aos apps',
    'lb.contact.topic.pick': 'Ou escolha um app',
    'contact.topic.press': 'Imprensa e mídia',
    'contact.topic.work': 'Parceria ou projeto',
    'contact.topic.careers': 'Carreiras',
    'contact.topic.other': 'Outro assunto',
    'contact.form.name': 'Nome completo',
    'contact.form.email': 'E-mail',
    'contact.form.company': 'Empresa (opcional)',
    'contact.form.message': 'Como podemos ajudar?',
    'contact.form.send': 'Enviar mensagem',
    'contact.details.title': 'Informações rápidas',
    'contact.details.desc': 'Prefere e-mail? Escreva diretamente para a gente e encaminharemos sua mensagem à pessoa certa.',
    'contact.details.remote': 'Trabalho remoto, horário principal GMT',
    'contact.details.response': 'Resposta em até 1 dia útil',
    'contact.include.title': 'Ajuda a responder mais rápido',
    'contact.include.1': 'Para suporte: o app, seu dispositivo e o que aconteceu',
    'contact.include.2': 'Para imprensa: seu veículo e o prazo',
    'contact.include.3': 'Para projetos: objetivos, cronograma e orçamento',
    'contact.include.4': 'Para carreiras: um link para seu trabalho ou currículo',
    'contact.status': 'Abrindo seu aplicativo de e-mail. Se ele não abrir, escreva diretamente para hello@technous.dev',

    'ph.contact.form.company': 'Nome da empresa',
    'ph.contact.form.message': 'Conte o que você tem em mente'
  };

  var ZH = {
    'nav.apps': '应用',
    'nav.studio': '工作室',
    'nav.work': '合作',
    'nav.contact': '联系我们',

    'hero.title': '日常应用，<em>用心打造。</em>',
    'hero.desc': 'Technous 是一家独立应用工作室。我们设计、开发并运营自己的应用：专注的工具，把一件事做好，尊重你的隐私，每天用起来都很舒心。',
    'hero.apps': '查看我们的应用',
    'hero.studio': '我们如何打造',
    'hero.apps.nimble': 'AI 教练',
    'hero.apps.tact': '写作工具',
    'hero.apps.skye': 'AI 占星师',

    'apps.badge': '我们的应用',
    'apps.title': '我们打造并每天使用的应用',
    'products.tact.tagline': '每一次，都说得恰到好处',
    'products.tact.desc': 'Tact 为你的消息找到恰当的语气，并让你的 AI 提示词更有效。隐私至上的设计，你的文字从不被保存。',
    'products.nimble.tagline': '你的晨间教练',
    'products.nimble.desc': '从 Mira、Arden、Vexo 和 Kai 四个角色中选一个，每天在 TA 的声音中醒来，听一条根据你的心情、目标和习惯量身定制的新消息。',
    'products.soon': '即将推出',
    'products.skye.tagline': '你的宇宙女孩',
    'products.skye.desc': '随时和 Skye 聊聊你的星盘、今天的星象和塔罗。她会解读你的星座，像朋友一样和你聊天。',

    'studio.badge': '工作室',
    'studio.title': '我们如何打造应用',
    'studio.desc': '我们是一支小而资深的团队，打造我们自己也想用的产品。以下几条原则我们从不妥协：',
    'studio.1.title': '为日常时刻而生',
    'studio.1.desc': '起床、写一条消息、看看星座。我们为每天都会发生的小时刻而打造。',
    'studio.2.title': '隐私至上的设计',
    'studio.2.desc': '我们只收集应用运行所必需的数据，并清楚告诉你是哪些。',
    'studio.3.title': '精益求精',
    'studio.3.desc': '动效、声音和文字反复打磨，直到在每块屏幕、每种语言中都恰到好处。',
    'studio.4.title': '长期陪伴',
    'studio.4.desc': '我们运营自己发布的产品。上线之后很久，更新、支持和修复依然持续。',

    'work.badge': '合作',
    'work.title': '我们也参与精选项目合作',
    'work.desc': '我们偶尔会与正在打造我们所认同产品的公司合作，带去支撑我们自家应用的产品工程、需求探索和云服务经验。',
    'work.reach': '和我们聊聊',

    'footer.tagline': 'Technous Ltd. 用心打造。',
    'footer.privacy': '隐私政策',
    'footer.terms': '条款与条件',
    'footer.contact': '联系我们',
    'footer.home': '首页',

    'contact.badge': '联系我们',
    'contact.title': '打个招呼',
    'contact.desc': '关于我们的应用、媒体、合作，或你心中的项目，都欢迎来信。我们会在一个工作日内回复。',
    'contact.form.topic': '关于什么？',
    'contact.topic.apps': '应用支持',
    'lb.contact.topic.pick': '或选择一个应用',
    'contact.topic.press': '媒体与新闻',
    'contact.topic.work': '合作或项目',
    'contact.topic.careers': '招聘',
    'contact.topic.other': '其他',
    'contact.form.name': '姓名',
    'contact.form.email': '电子邮箱',
    'contact.form.company': '公司（选填）',
    'contact.form.message': '我们能帮你什么？',
    'contact.form.send': '发送消息',
    'contact.details.title': '简要信息',
    'contact.details.desc': '更喜欢用邮件？直接写信给我们，我们会把你的留言转给合适的人。',
    'contact.details.remote': '远程优先，核心时间为 GMT',
    'contact.details.response': '1 个工作日内回复',
    'contact.include.title': '这些信息能帮我们更快回复',
    'contact.include.1': '支持：应用、你的设备以及发生了什么',
    'contact.include.2': '媒体：你的媒体名称和截稿时间',
    'contact.include.3': '项目：目标、时间安排和预算',
    'contact.include.4': '求职：你的作品或简历链接',
    'contact.status': '正在打开你的邮件客户端。如果没有打开，请直接发邮件至 hello@technous.dev',

    'ph.contact.form.company': '公司名称',
    'ph.contact.form.message': '说说你的想法'
  };

  var JA = {
    'nav.apps': 'アプリ',
    'nav.studio': 'スタジオ',
    'nav.work': 'お仕事のご相談',
    'nav.contact': 'お問い合わせ',

    'hero.title': '毎日使うアプリを、<em>心を込めて。</em>',
    'hero.desc': 'Technous は独立系のアプリスタジオです。自社アプリを設計・開発・運営しています。ひとつのことをしっかりこなし、プライバシーを尊重し、毎日気持ちよく使える、目的に特化したツールです。',
    'hero.apps': 'アプリを見る',
    'hero.studio': '私たちのつくり方',
    'hero.apps.nimble': 'AIコーチ',
    'hero.apps.tact': '文章ツール',
    'hero.apps.skye': 'AI占星術師',

    'apps.badge': '私たちのアプリ',
    'apps.title': '私たちがつくり、毎日使っているアプリ',
    'products.tact.tagline': 'いつでも、ちょうどいい言葉で',
    'products.tact.desc': 'Tact はメッセージにぴったりのトーンを与え、AIへのプロンプトをより効果的にします。プライバシーを守る設計で、あなたの言葉が保存されることはありません。',
    'products.nimble.tagline': 'あなたの朝のコーチ',
    'products.nimble.desc': 'Mira、Arden、Vexo、Kai の4人のキャラクターから1人を選ぶと、その声で目覚められます。気分や目標、習慣に合わせた新しいメッセージを毎朝お届けします。',
    'products.soon': '近日公開',
    'products.skye.tagline': 'あなたのコズミックガール',
    'products.skye.desc': 'ホロスコープ、今日の星空、タロットのことを、いつでも Skye とおしゃべりしよう。あなたの星を読み、友だちのように話してくれます。',

    'studio.badge': 'スタジオ',
    'studio.title': '私たちのアプリのつくり方',
    'studio.desc': '私たちは、自分たちが使いたいと思えるプロダクトをつくる、少人数で経験豊富なチームです。決して譲らないルールがいくつかあります：',
    'studio.1.title': '毎日のひとときのために',
    'studio.1.desc': '目覚めるとき、メッセージを書くとき、星占いを見るとき。毎日訪れる小さな瞬間のためにつくっています。',
    'studio.2.title': 'プライバシーを守る設計',
    'studio.2.desc': '収集するのはアプリの動作に必要なものだけ。それが何かも、はっきりお伝えします。',
    'studio.3.title': '細部までこだわる',
    'studio.3.desc': '動き、音、言葉を、どの画面でもどの言語でもしっくりくるまで調整します。',
    'studio.4.title': '長く続けるために',
    'studio.4.desc': 'リリースしたものは私たちが運営します。アップデート、サポート、修正はリリース後もずっと続きます。',

    'work.badge': 'お仕事のご相談',
    'work.title': '厳選したプロジェクトでパートナーにもなります',
    'work.desc': '私たちが共感するものをつくる企業と、ときどきチームを組んでいます。自社アプリを支えるプロダクトエンジニアリング、ディスカバリー、クラウドの経験をそのまま活かします。',
    'work.reach': 'ご相談ください',

    'footer.tagline': 'Technous Ltd. 心を込めて。',
    'footer.privacy': 'プライバシーポリシー',
    'footer.terms': '利用規約',
    'footer.contact': 'お問い合わせ',
    'footer.home': 'ホーム',

    'contact.badge': 'お問い合わせ',
    'contact.title': 'お気軽にどうぞ',
    'contact.desc': 'アプリについてのご質問、取材、提携、プロジェクトのご相談など。メッセージをいただければ、1営業日以内にお返事します。',
    'contact.form.topic': 'ご用件は？',
    'contact.topic.apps': 'アプリのサポート',
    'lb.contact.topic.pick': 'またはアプリを選択',
    'contact.topic.press': '取材・メディア',
    'contact.topic.work': '提携・プロジェクト',
    'contact.topic.careers': '採用',
    'contact.topic.other': 'その他',
    'contact.form.name': 'お名前',
    'contact.form.email': 'メールアドレス',
    'contact.form.company': '会社名（任意）',
    'contact.form.message': 'どのようなご用件でしょうか？',
    'contact.form.send': 'メッセージを送信',
    'contact.details.title': '基本情報',
    'contact.details.desc': 'メールがよろしければ、直接ご連絡ください。担当者におつなぎします。',
    'contact.details.remote': 'リモート中心、コアタイムはGMT',
    'contact.details.response': '1営業日以内に返信',
    'contact.include.title': '早くお返事するために',
    'contact.include.1': 'サポート：アプリ名、お使いの端末、起きたこと',
    'contact.include.2': '取材：媒体名と締め切り',
    'contact.include.3': 'プロジェクト：目標、スケジュール、予算',
    'contact.include.4': '採用：作品または履歴書へのリンク',
    'contact.status': 'メールアプリを開いています。開かない場合は hello@technous.dev まで直接ご連絡ください',

    'ph.contact.form.company': '会社名',
    'ph.contact.form.message': 'ご用件をお聞かせください'
  };

  var RU = {
    'nav.apps': 'Приложения',
    'nav.studio': 'Студия',
    'nav.work': 'Сотрудничество',
    'nav.contact': 'Контакты',

    'hero.title': 'Приложения на каждый день, <em>сделанные с заботой.</em>',
    'hero.desc': 'Technous — независимая студия приложений. Мы проектируем, создаём и поддерживаем собственные приложения: продуманные инструменты, которые хорошо делают одно дело, уважают вашу приватность и приятны в использовании каждый день.',
    'hero.apps': 'Наши приложения',
    'hero.studio': 'Как мы работаем',
    'hero.apps.nimble': 'ИИ-коуч',
    'hero.apps.tact': 'Помощник для текстов',
    'hero.apps.skye': 'ИИ-астролог',

    'apps.badge': 'Наши приложения',
    'apps.title': 'Приложения, которые мы создаём и используем каждый день',
    'products.tact.tagline': 'Нужные слова — каждый раз',
    'products.tact.desc': 'Tact придаёт вашим сообщениям идеальный тон и делает ваши промпты для ИИ эффективнее. Приватность заложена в основу: ваши слова никогда не сохраняются.',
    'products.nimble.tagline': 'Твой утренний коуч',
    'products.nimble.desc': 'Выберите одного из четырёх персонажей — Mira, Arden, Vexo или Kai — и просыпайтесь под голос выбранного персонажа с новым сообщением, созданным с учётом вашего настроения, целей и привычек.',
    'products.soon': 'Скоро',
    'products.skye.tagline': 'Твоя космическая подруга',
    'products.skye.desc': 'Болтай со Skye о своей натальной карте, сегодняшнем небе и таро в любое время. Она читает твои звёзды и общается с тобой как подруга.',

    'studio.badge': 'Студия',
    'studio.title': 'Как мы создаём приложения',
    'studio.desc': 'Мы небольшая опытная команда и создаём продукты, которыми хотим пользоваться сами. Несколько правил, от которых мы не отступаем:',
    'studio.1.title': 'Для повседневных моментов',
    'studio.1.desc': 'Проснуться, написать сообщение, заглянуть в гороскоп. Мы создаём для маленьких моментов, которые случаются каждый день.',
    'studio.2.title': 'Приватность в основе',
    'studio.2.desc': 'Мы собираем только то, что нужно приложению для работы, и прямо говорим, что именно.',
    'studio.3.title': 'Внимание к деталям',
    'studio.3.desc': 'Анимация, звук и слова, отточенные до идеала на каждом экране и на каждом языке.',
    'studio.4.title': 'Надолго',
    'studio.4.desc': 'Мы поддерживаем то, что выпускаем. Обновления, поддержка и исправления выходят ещё долго после запуска.',

    'work.badge': 'Сотрудничество',
    'work.title': 'Мы также берёмся за избранные проекты',
    'work.desc': 'Время от времени мы объединяемся с компаниями, которые создают то, во что мы верим, и привносим тот же опыт в продуктовой разработке, исследованиях и облачных технологиях, что стоит за нашими приложениями.',
    'work.reach': 'Расскажите нам',

    'footer.tagline': 'Technous Ltd. Сделано с заботой.',
    'footer.privacy': 'Политика конфиденциальности',
    'footer.terms': 'Условия использования',
    'footer.contact': 'Контакты',
    'footer.home': 'Главная',

    'contact.badge': 'Контакты',
    'contact.title': 'Напишите нам',
    'contact.desc': 'Вопросы о наших приложениях, пресса, партнёрство или идея проекта? Напишите нам, и мы ответим в течение одного рабочего дня.',
    'contact.form.topic': 'Тема обращения',
    'contact.topic.apps': 'Поддержка приложений',
    'lb.contact.topic.pick': 'Или выберите приложение',
    'contact.topic.press': 'Пресса и СМИ',
    'contact.topic.work': 'Партнёрство или проект',
    'contact.topic.careers': 'Вакансии',
    'contact.topic.other': 'Другое',
    'contact.form.name': 'Имя и фамилия',
    'contact.form.email': 'Эл. почта',
    'contact.form.company': 'Компания (необязательно)',
    'contact.form.message': 'Чем мы можем помочь?',
    'contact.form.send': 'Отправить сообщение',
    'contact.details.title': 'Коротко',
    'contact.details.desc': 'Предпочитаете почту? Напишите нам напрямую, и мы передадим ваше сообщение нужному человеку.',
    'contact.details.remote': 'Удалённо, основные часы по GMT',
    'contact.details.response': 'Ответ в течение 1 рабочего дня',
    'contact.include.title': 'Так мы ответим быстрее',
    'contact.include.1': 'Для поддержки: приложение, ваше устройство и что произошло',
    'contact.include.2': 'Для прессы: ваше издание и сроки',
    'contact.include.3': 'Для проектов: цели, сроки и бюджет',
    'contact.include.4': 'Для вакансий: ссылка на ваши работы или резюме',
    'contact.status': 'Открываем ваш почтовый клиент. Если он не открылся, напишите нам напрямую на hello@technous.dev',

    'ph.contact.form.company': 'Название компании',
    'ph.contact.form.message': 'Расскажите, что у вас на уме'
  };

  var HI = {
    'nav.apps': 'ऐप्स',
    'nav.studio': 'स्टूडियो',
    'nav.work': 'साथ काम करें',
    'nav.contact': 'संपर्क',

    'hero.title': 'हर दिन के ऐप्स, <em>पूरे दिल से बनाए गए।</em>',
    'hero.desc': 'Technous एक स्वतंत्र ऐप स्टूडियो है। हम अपने ऐप्स खुद डिज़ाइन करते हैं, बनाते हैं और चलाते हैं: ऐसे फ़ोकस्ड टूल जो एक काम अच्छी तरह करते हैं, आपकी निजता का सम्मान करते हैं और हर दिन इस्तेमाल करने में अच्छे लगते हैं।',
    'hero.apps': 'हमारे ऐप्स देखें',
    'hero.studio': 'हम कैसे बनाते हैं',
    'hero.apps.nimble': 'AI कोच',
    'hero.apps.tact': 'लेखन टूल',
    'hero.apps.skye': 'AI ज्योतिषी',

    'apps.badge': 'हमारे ऐप्स',
    'apps.title': 'ऐप्स जो हम बनाते हैं और हर दिन इस्तेमाल करते हैं',
    'products.tact.tagline': 'हर बार, सही बात सही तरीके से',
    'products.tact.desc': 'Tact आपके मैसेज को सही लहजा देता है और आपके AI प्रॉम्प्ट को और असरदार बनाता है। निजता को ध्यान में रखकर बनाया गया, आपके शब्द कभी सेव नहीं होते।',
    'products.nimble.tagline': 'तुम्हारा सुबह का कोच',
    'products.nimble.desc': 'चार किरदारों, Mira, Arden, Vexo या Kai, में से एक चुनें और उनकी आवाज़ के साथ जागें, एक नए मैसेज के साथ जो आपके मूड, लक्ष्यों और आदतों के हिसाब से बना हो।',
    'products.soon': 'जल्द आ रहा है',
    'products.skye.tagline': 'तुम्हारी कॉस्मिक गर्ल',
    'products.skye.desc': 'अपनी जन्म कुंडली, आज के आसमान और टैरो के बारे में Skye से कभी भी बात करो। वह तुम्हारे सितारे पढ़ती है और एक दोस्त की तरह तुमसे बात करती है।',

    'studio.badge': 'स्टूडियो',
    'studio.title': 'हम ऐप्स कैसे बनाते हैं',
    'studio.desc': 'हम एक छोटी, अनुभवी टीम हैं जो ऐसे प्रोडक्ट बनाती है जिन्हें हम खुद इस्तेमाल करना चाहते हैं। कुछ नियम जिन पर हम कभी समझौता नहीं करते:',
    'studio.1.title': 'रोज़ के पलों के लिए',
    'studio.1.desc': 'जागना, मैसेज लिखना, अपने सितारे देखना। हम उन छोटे पलों के लिए बनाते हैं जो हर दिन आते हैं।',
    'studio.2.title': 'निजता सबसे पहले',
    'studio.2.desc': 'हम सिर्फ़ वही जानकारी लेते हैं जो ऐप को चलाने के लिए ज़रूरी है, और साफ़-साफ़ बताते हैं कि वह क्या है।',
    'studio.3.title': 'हर बारीकी पर ध्यान',
    'studio.3.desc': 'मोशन, आवाज़ और शब्दों को तब तक निखारते हैं जब तक वे हर स्क्रीन पर और हर भाषा में सही न लगें।',
    'studio.4.title': 'लंबे समय के लिए',
    'studio.4.desc': 'जो हम लॉन्च करते हैं, उसे हम ही चलाते हैं। अपडेट, सपोर्ट और सुधार लॉन्च के लंबे समय बाद तक आते रहते हैं।',

    'work.badge': 'साथ काम करें',
    'work.title': 'हम चुनिंदा प्रोजेक्ट्स में साझेदारी भी करते हैं',
    'work.desc': 'कभी-कभी हम उन कंपनियों के साथ मिलकर काम करते हैं जो कुछ ऐसा बना रही हैं जिस पर हमें भरोसा है, और वही प्रोडक्ट इंजीनियरिंग, डिस्कवरी और क्लाउड का अनुभव लाते हैं जो हमारे अपने ऐप्स के पीछे है।',
    'work.reach': 'हमें बताएँ',

    'footer.tagline': 'Technous Ltd. पूरे दिल से बनाया गया।',
    'footer.privacy': 'गोपनीयता नीति',
    'footer.terms': 'नियम और शर्तें',
    'footer.contact': 'संपर्क',
    'footer.home': 'होम',

    'contact.badge': 'संपर्क',
    'contact.title': 'नमस्ते कहें',
    'contact.desc': 'हमारे ऐप्स के बारे में सवाल, प्रेस, साझेदारी या कोई प्रोजेक्ट? हमें लिखें, हम एक कार्यदिवस के अंदर जवाब देंगे।',
    'contact.form.topic': 'किस बारे में है?',
    'contact.topic.apps': 'ऐप सपोर्ट',
    'lb.contact.topic.pick': 'या कोई ऐप चुनें',
    'contact.topic.press': 'प्रेस और मीडिया',
    'contact.topic.work': 'साझेदारी या प्रोजेक्ट',
    'contact.topic.careers': 'करियर',
    'contact.topic.other': 'कुछ और',
    'contact.form.name': 'पूरा नाम',
    'contact.form.email': 'ईमेल',
    'contact.form.company': 'कंपनी (वैकल्पिक)',
    'contact.form.message': 'हम आपकी कैसे मदद कर सकते हैं?',
    'contact.form.send': 'मैसेज भेजें',
    'contact.details.title': 'संक्षिप्त जानकारी',
    'contact.details.desc': 'ईमेल पसंद है? हमें सीधे लिखें, हम आपका संदेश सही व्यक्ति तक पहुँचा देंगे।',
    'contact.details.remote': 'रिमोट-फ़र्स्ट, मुख्य समय GMT',
    'contact.details.response': '1 कार्यदिवस के अंदर जवाब',
    'contact.include.title': 'इससे हमें जल्दी जवाब देने में मदद मिलती है',
    'contact.include.1': 'सपोर्ट के लिए: ऐप, आपका डिवाइस और क्या हुआ',
    'contact.include.2': 'प्रेस के लिए: आपका प्रकाशन और डेडलाइन',
    'contact.include.3': 'प्रोजेक्ट्स के लिए: लक्ष्य, समय-सीमा और बजट',
    'contact.include.4': 'करियर के लिए: आपके काम या CV का लिंक',
    'contact.status': 'आपका ईमेल ऐप खुल रहा है। अगर यह नहीं खुलता, तो हमें सीधे hello@technous.dev पर लिखें',

    'ph.contact.form.company': 'कंपनी का नाम',
    'ph.contact.form.message': 'बताएँ, आपके मन में क्या है'
  };

  // Strings that live only in script, so they are not captured from the markup.
  var EN = {
    'contact.status': 'Opening your email client. If it doesn\'t open, email us directly at hello@technous.dev'
  };

  var DICTS = { en: EN, tr: TR, de: DE, es: ES, fr: FR, it: IT, pt: PT, zh: ZH, ja: JA, ru: RU, hi: HI };
  var LANGS = ['en', 'tr', 'de', 'es', 'fr', 'it', 'pt', 'zh', 'ja', 'ru', 'hi'];

  var root = document.documentElement;
  var textNodes = document.querySelectorAll('[data-i18n]');
  var placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
  var labelNodes = document.querySelectorAll('[data-i18n-label]');

  textNodes.forEach(function (el) {
    var value = el.hasAttribute('data-i18n-html') ? el.innerHTML : el.textContent;
    EN[el.getAttribute('data-i18n')] = value.trim().replace(/\s+/g, ' ');
  });
  placeholderNodes.forEach(function (el) {
    EN['ph.' + el.getAttribute('data-i18n-placeholder')] = el.getAttribute('placeholder') || '';
  });
  labelNodes.forEach(function (el) {
    EN['lb.' + el.getAttribute('data-i18n-label')] = el.getAttribute('label') || '';
  });

  function apply(lang) {
    var dict = DICTS[lang] || EN;
    textNodes.forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n')];
      if (value == null) value = EN[el.getAttribute('data-i18n')];
      if (value != null) {
        if (el.hasAttribute('data-i18n-html')) el.innerHTML = value;
        else el.textContent = value;
      }
    });
    placeholderNodes.forEach(function (el) {
      var value = dict['ph.' + el.getAttribute('data-i18n-placeholder')];
      if (value == null) value = EN['ph.' + el.getAttribute('data-i18n-placeholder')];
      if (value != null) el.setAttribute('placeholder', value);
    });
    labelNodes.forEach(function (el) {
      var value = dict['lb.' + el.getAttribute('data-i18n-label')];
      if (value == null) value = EN['lb.' + el.getAttribute('data-i18n-label')];
      if (value != null) el.setAttribute('label', value);
    });
    root.setAttribute('lang', lang);
    document.querySelectorAll('.lang-current').forEach(function (el) {
      el.textContent = lang.toUpperCase();
    });
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    try { localStorage.setItem('lang', lang); } catch (e) { }
  }

  function initialLang() {
    try {
      var saved = localStorage.getItem('lang');
      if (LANGS.indexOf(saved) > -1) return saved;
    } catch (e) { }
    var nav = (navigator.language || '').toLowerCase();
    for (var i = 0; i < LANGS.length; i++) {
      if (nav.indexOf(LANGS[i]) === 0) return LANGS[i];
    }
    return 'en';
  }

  window.siteLang = function () {
    var lang = root.getAttribute('lang');
    return LANGS.indexOf(lang) > -1 ? lang : 'en';
  };
  window.siteText = function (key) {
    return DICTS[window.siteLang()][key] || EN[key] || '';
  };

  apply(initialLang());

  // Language menus: a trigger that opens a small list of options on desktop,
  // and the same options laid out inline inside the mobile nav.
  var menus = document.querySelectorAll('.lang-switch');

  function closeMenus(except) {
    menus.forEach(function (menu) {
      if (menu === except) return;
      var trigger = menu.querySelector('.lang-trigger');
      var list = menu.querySelector('.lang-menu');
      if (!trigger || !list) return;
      list.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    });
  }

  menus.forEach(function (menu) {
    var trigger = menu.querySelector('.lang-trigger');
    var list = menu.querySelector('.lang-menu');
    if (trigger && list) {
      trigger.addEventListener('click', function (event) {
        event.stopPropagation();
        var open = list.hidden;
        closeMenus(menu);
        list.hidden = !open;
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  });

  document.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      apply(btn.getAttribute('data-lang'));
      closeMenus();
    });
  });

  document.addEventListener('click', function () { closeMenus(); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenus();
  });
})();
