export type LanguageId = 'english' | 'french' | 'spanish' | 'german' | 'italian' | 'portuguese'

export type VocabularyWord = {
  word: string
  translation: string
  pronunciation: string
  example: string
  exampleTranslation: string
  category: 'Greetings' | 'Family' | 'Food' | 'Travel'
}

export type Language = {
  id: LanguageId
  name: string
  flag: string
  nativeName: string
  level: string
  accent: string
  words: VocabularyWord[]
}

const languageData: Language[] = [
  {
    id: 'english',
    name: 'English',
    flag: '🇬🇧',
    nativeName: 'English',
    level: 'Beginner · A1',
    accent: '#2563eb',
    words: [
      ['hello', 'bonjour', 'heh-LOH', 'Hello, how are you?', 'Bonjour, comment allez-vous ?', 'Greetings'],
      ['good morning', 'bonjour (matin)', 'good MOR-n-ing', 'Good morning, Maria.', 'Bonjour, Maria.', 'Greetings'],
      ['goodbye', 'au revoir', 'good-BYE', 'Goodbye, see you tomorrow.', 'Au revoir, à demain.', 'Greetings'],
      ['please', 's’il vous plaît', 'pleez', 'Please sit down.', 'Asseyez-vous, s’il vous plaît.', 'Greetings'],
      ['family', 'famille', 'FAM-uh-lee', 'My family is small.', 'Ma famille est petite.', 'Family'],
      ['mother', 'mère', 'MUTH-er', 'My mother cooks well.', 'Ma mère cuisine bien.', 'Family'],
      ['father', 'père', 'FAH-ther', 'My father works in a hospital.', 'Mon père travaille dans un hôpital.', 'Family'],
      ['sister', 'sœur', 'SIS-ter', 'My sister likes music.', 'Ma sœur aime la musique.', 'Family'],
      ['bread', 'pain', 'bred', 'I eat bread for breakfast.', 'Je mange du pain au petit-déjeuner.', 'Food'],
      ['water', 'eau', 'WAW-ter', 'Can I have some water?', 'Puis-je avoir de l’eau ?', 'Food'],
      ['coffee', 'café', 'KAW-fee', 'I drink coffee in the morning.', 'Je bois du café le matin.', 'Food'],
      ['apple', 'pomme', 'AP-ul', 'The apple is sweet.', 'La pomme est douce.', 'Food'],
      ['train', 'train', 'train', 'The train leaves at nine.', 'Le train part à neuf heures.', 'Travel'],
      ['airport', 'aéroport', 'AIR-port', 'The airport is busy.', 'L’aéroport est animé.', 'Travel'],
      ['ticket', 'billet', 'TIK-et', 'Where is my ticket?', 'Où est mon billet ?', 'Travel'],
      ['hotel', 'hôtel', 'ho-TEL', 'The hotel is near the station.', 'L’hôtel est près de la gare.', 'Travel'],
      ['thank you', 'merci', 'THANK-yoo', 'Thank you very much.', 'Merci beaucoup.', 'Greetings'],
      ['friend', 'ami', 'frend', 'She is my friend.', 'Elle est mon amie.', 'Family'],
      ['restaurant', 'restaurant', 'RES-tuh-ront', 'The restaurant is open.', 'Le restaurant est ouvert.', 'Food'],
      ['where', 'où', 'wair', 'Where is the station?', 'Où est la gare ?', 'Travel'],
    ].map(([word, translation, pronunciation, example, exampleTranslation, category]) => ({
      word, translation, pronunciation, example, exampleTranslation, category: category as VocabularyWord['category'],
    })),
  },
  {
    id: 'french',
    name: 'French',
    flag: '🇫🇷',
    nativeName: 'Français',
    level: 'Beginner · A1',
    accent: '#2563eb',
    words: [
      ['bonjour', 'hello', 'bohn-ZHOOR', 'Bonjour, comment allez-vous ?', 'Hello, how are you?', 'Greetings'],
      ['bonsoir', 'good evening', 'bohn-SWAHR', 'Bonsoir, madame.', 'Good evening, ma’am.', 'Greetings'],
      ['au revoir', 'goodbye', 'oh ruh-VWAHR', 'Au revoir, à demain.', 'Goodbye, see you tomorrow.', 'Greetings'],
      ['s’il vous plaît', 'please', 'seel voo PLEH', 'S’il vous plaît, asseyez-vous.', 'Please, sit down.', 'Greetings'],
      ['famille', 'family', 'fah-MEE', 'Ma famille est petite.', 'My family is small.', 'Family'],
      ['mère', 'mother', 'MAIR', 'Ma mère cuisine bien.', 'My mother cooks well.', 'Family'],
      ['père', 'father', 'PAIR', 'Mon père travaille ici.', 'My father works here.', 'Family'],
      ['sœur', 'sister', 'SUR', 'Ma sœur aime la musique.', 'My sister likes music.', 'Family'],
      ['pain', 'bread', 'PAN', 'Je mange du pain.', 'I eat bread.', 'Food'],
      ['eau', 'water', 'OH', 'Puis-je avoir de l’eau ?', 'Can I have some water?', 'Food'],
      ['café', 'coffee', 'kah-FAY', 'Je bois du café.', 'I drink coffee.', 'Food'],
      ['pomme', 'apple', 'POM', 'La pomme est douce.', 'The apple is sweet.', 'Food'],
      ['train', 'train', 'TRAN', 'Le train part à neuf heures.', 'The train leaves at nine.', 'Travel'],
      ['aéroport', 'airport', 'ay-roh-POHR', 'L’aéroport est animé.', 'The airport is busy.', 'Travel'],
      ['billet', 'ticket', 'bee-YAY', 'Où est mon billet ?', 'Where is my ticket?', 'Travel'],
      ['hôtel', 'hotel', 'oh-TEL', 'L’hôtel est près de la gare.', 'The hotel is near the station.', 'Travel'],
      ['merci', 'thank you', 'mair-SEE', 'Merci beaucoup.', 'Thank you very much.', 'Greetings'],
      ['ami', 'friend', 'ah-MEE', 'Elle est mon amie.', 'She is my friend.', 'Family'],
      ['restaurant', 'restaurant', 'res-toh-RAHN', 'Le restaurant est ouvert.', 'The restaurant is open.', 'Food'],
      ['où', 'where', 'OO', 'Où est la gare ?', 'Where is the station?', 'Travel'],
    ].map(([word, translation, pronunciation, example, exampleTranslation, category]) => ({
      word, translation, pronunciation, example, exampleTranslation, category: category as VocabularyWord['category'],
    })),
  },
  {
    id: 'spanish',
    name: 'Spanish',
    flag: '🇪🇸',
    nativeName: 'Español',
    level: 'Beginner · A1',
    accent: '#f97316',
    words: [
      ['hola', 'hello', 'OH-lah', 'Hola, ¿cómo estás?', 'Hello, how are you?', 'Greetings'],
      ['buenos días', 'good morning', 'BWEH-nos DEE-ahs', 'Buenos días, María.', 'Good morning, Maria.', 'Greetings'],
      ['adiós', 'goodbye', 'ah-DYOHS', 'Adiós, hasta mañana.', 'Goodbye, see you tomorrow.', 'Greetings'],
      ['por favor', 'please', 'por fah-VOR', 'Por favor, siéntate.', 'Please, sit down.', 'Greetings'],
      ['familia', 'family', 'fah-MEE-lee-ah', 'Mi familia es pequeña.', 'My family is small.', 'Family'],
      ['madre', 'mother', 'MAH-dreh', 'Mi madre cocina bien.', 'My mother cooks well.', 'Family'],
      ['padre', 'father', 'PAH-dreh', 'Mi padre trabaja aquí.', 'My father works here.', 'Family'],
      ['hermana', 'sister', 'er-MAH-nah', 'Mi hermana ama la música.', 'My sister loves music.', 'Family'],
      ['pan', 'bread', 'PAHN', 'Como pan por la mañana.', 'I eat bread in the morning.', 'Food'],
      ['agua', 'water', 'AH-gwah', '¿Puedo tomar agua?', 'Can I have some water?', 'Food'],
      ['café', 'coffee', 'kah-FEH', 'Bebo café por la mañana.', 'I drink coffee in the morning.', 'Food'],
      ['manzana', 'apple', 'mahn-SA-na', 'La manzana está dulce.', 'The apple is sweet.', 'Food'],
      ['tren', 'train', 'TREN', 'El tren sale a las nueve.', 'The train leaves at nine.', 'Travel'],
      ['aeropuerto', 'airport', 'ah-er-roh-PWER-toh', 'El aeropuerto está lleno.', 'The airport is busy.', 'Travel'],
      ['billete', 'ticket', 'bee-YEH-teh', '¿Dónde está mi billete?', 'Where is my ticket?', 'Travel'],
      ['hotel', 'hotel', 'oh-TEL', 'El hotel está cerca de la estación.', 'The hotel is near the station.', 'Travel'],
      ['gracias', 'thank you', 'GRAH-see-ahs', 'Muchas gracias.', 'Thank you very much.', 'Greetings'],
      ['amigo', 'friend', 'ah-MEE-go', 'Él es mi amigo.', 'He is my friend.', 'Family'],
      ['restaurante', 'restaurant', 'res-tow-RAHN-teh', 'El restaurante está abierto.', 'The restaurant is open.', 'Food'],
      ['dónde', 'where', 'DON-deh', '¿Dónde está la estación?', 'Where is the station?', 'Travel'],
    ].map(([word, translation, pronunciation, example, exampleTranslation, category]) => ({
      word, translation, pronunciation, example, exampleTranslation, category: category as VocabularyWord['category'],
    })),
  },
  {
    id: 'german',
    name: 'German',
    flag: '🇩🇪',
    nativeName: 'Deutsch',
    level: 'Beginner · A1',
    accent: '#eab308',
    words: [
      ['hallo', 'hello', 'HAH-loh', 'Hallo, wie geht es dir?', 'Hello, how are you?', 'Greetings'],
      ['guten Morgen', 'good morning', 'GOO-ten MOR-gen', 'Guten Morgen, Maria.', 'Good morning, Maria.', 'Greetings'],
      ['auf Wiedersehen', 'goodbye', 'owf VEE-der-zayn', 'Auf Wiedersehen, bis morgen.', 'Goodbye, see you tomorrow.', 'Greetings'],
      ['bitte', 'please', 'BIT-tuh', 'Bitte setz dich.', 'Please, sit down.', 'Greetings'],
      ['Familie', 'family', 'fah-MEE-lee-uh', 'Meine Familie ist klein.', 'My family is small.', 'Family'],
      ['Mutter', 'mother', 'MOOT-ter', 'Meine Mutter kocht gut.', 'My mother cooks well.', 'Family'],
      ['Vater', 'father', 'FAH-ter', 'Mein Vater arbeitet hier.', 'My father works here.', 'Family'],
      ['Schwester', 'sister', 'SHVES-ter', 'Meine Schwester liebt Musik.', 'My sister loves music.', 'Family'],
      ['Brot', 'bread', 'BROHT', 'Ich esse Brot zum Frühstück.', 'I eat bread for breakfast.', 'Food'],
      ['Wasser', 'water', 'VAH-ser', 'Kann ich Wasser haben?', 'Can I have some water?', 'Food'],
      ['Kaffee', 'coffee', 'KAF-fay', 'Ich trinke morgens Kaffee.', 'I drink coffee in the morning.', 'Food'],
      ['Apfel', 'apple', 'AP-fel', 'Der Apfel ist süß.', 'The apple is sweet.', 'Food'],
      ['Zug', 'train', 'TSOOK', 'Der Zug fährt um neun.', 'The train leaves at nine.', 'Travel'],
      ['Flughafen', 'airport', 'FLOOK-hah-fen', 'Der Flughafen ist voll.', 'The airport is busy.', 'Travel'],
      ['Fahrkarte', 'ticket', 'FAR-kar-tuh', 'Wo ist meine Fahrkarte?', 'Where is my ticket?', 'Travel'],
      ['Hotel', 'hotel', 'ho-TEL', 'Das Hotel ist beim Bahnhof.', 'The hotel is near the station.', 'Travel'],
      ['danke', 'thank you', 'DAHN-kuh', 'Vielen Dank.', 'Thank you very much.', 'Greetings'],
      ['Freund', 'friend', 'FROYNT', 'Er ist mein Freund.', 'He is my friend.', 'Family'],
      ['Restaurant', 'restaurant', 'res-toh-RAHNT', 'Das Restaurant ist offen.', 'The restaurant is open.', 'Food'],
      ['wo', 'where', 'VOH', 'Wo ist der Bahnhof?', 'Where is the station?', 'Travel'],
    ].map(([word, translation, pronunciation, example, exampleTranslation, category]) => ({
      word, translation, pronunciation, example, exampleTranslation, category: category as VocabularyWord['category'],
    })),
  },
  {
    id: 'italian',
    name: 'Italian',
    flag: '🇮🇹',
    nativeName: 'Italiano',
    level: 'Beginner · A1',
    accent: '#10b981',
    words: [
      ['ciao', 'hello', 'CHOW', 'Ciao, come stai?', 'Hello, how are you?', 'Greetings'],
      ['buongiorno', 'good morning', 'bwon-JOR-noh', 'Buongiorno, Maria.', 'Good morning, Maria.', 'Greetings'],
      ['arrivederci', 'goodbye', 'ah-ree-ve-DER-chee', 'Arrivederci, a domani.', 'Goodbye, see you tomorrow.', 'Greetings'],
      ['per favore', 'please', 'per fah-VOR-ay', 'Per favore, siediti.', 'Please, sit down.', 'Greetings'],
      ['famiglia', 'family', 'fah-MEE-lyah', 'La mia famiglia è piccola.', 'My family is small.', 'Family'],
      ['madre', 'mother', 'MAH-dreh', 'Mia madre cucina bene.', 'My mother cooks well.', 'Family'],
      ['padre', 'father', 'PAH-dreh', 'Mio padre lavora qui.', 'My father works here.', 'Family'],
      ['sorella', 'sister', 'so-REL-lah', 'Mia sorella ama la musica.', 'My sister loves music.', 'Family'],
      ['pane', 'bread', 'PAH-nay', 'Mangio pane a colazione.', 'I eat bread for breakfast.', 'Food'],
      ['acqua', 'water', 'AH-kwah', 'Posso avere dell’acqua?', 'Can I have some water?', 'Food'],
      ['caffè', 'coffee', 'kah-FEH', 'Bevo caffè al mattino.', 'I drink coffee in the morning.', 'Food'],
      ['mela', 'apple', 'MEH-lah', 'La mela è dolce.', 'The apple is sweet.', 'Food'],
      ['treno', 'train', 'TREH-noh', 'Il treno parte alle nove.', 'The train leaves at nine.', 'Travel'],
      ['aeroporto', 'airport', 'ah-er-roh-POR-toh', 'L’aeroporto è pieno.', 'The airport is busy.', 'Travel'],
      ['biglietto', 'ticket', 'bee-LYET-toh', 'Dov’è il mio biglietto?', 'Where is my ticket?', 'Travel'],
      ['hotel', 'hotel', 'oh-TEL', 'L’hotel è vicino alla stazione.', 'The hotel is near the station.', 'Travel'],
      ['grazie', 'thank you', 'GRAH-tsee-ay', 'Grazie mille.', 'Thank you very much.', 'Greetings'],
      ['amico', 'friend', 'ah-MEE-koh', 'Lui è mio amico.', 'He is my friend.', 'Family'],
      ['ristorante', 'restaurant', 'ree-sto-RAHN-teh', 'Il ristorante è aperto.', 'The restaurant is open.', 'Food'],
      ['dove', 'where', 'DOH-veh', 'Dov’è la stazione?', 'Where is the station?', 'Travel'],
    ].map(([word, translation, pronunciation, example, exampleTranslation, category]) => ({
      word, translation, pronunciation, example, exampleTranslation, category: category as VocabularyWord['category'],
    })),
  },
  {
    id: 'portuguese',
    name: 'Portuguese',
    flag: '🇧🇷',
    nativeName: 'Português',
    level: 'Beginner · A1',
    accent: '#22c55e',
    words: [
      ['olá', 'hello', 'oh-LAH', 'Olá, como você está?', 'Hello, how are you?', 'Greetings'],
      ['bom dia', 'good morning', 'bohm DEE-ah', 'Bom dia, Maria.', 'Good morning, Maria.', 'Greetings'],
      ['tchau', 'goodbye', 'CHOW', 'Tchau, até amanhã.', 'Goodbye, see you tomorrow.', 'Greetings'],
      ['por favor', 'please', 'por fah-VOR', 'Por favor, sente-se.', 'Please, sit down.', 'Greetings'],
      ['família', 'family', 'fah-MEE-lee-ah', 'Minha família é pequena.', 'My family is small.', 'Family'],
      ['mãe', 'mother', 'MAH-ee', 'Minha mãe cozinha bem.', 'My mother cooks well.', 'Family'],
      ['pai', 'father', 'PAH-ee', 'Meu pai trabalha aqui.', 'My father works here.', 'Family'],
      ['irmã', 'sister', 'eer-MAHN', 'Minha irmã ama música.', 'My sister loves music.', 'Family'],
      ['pão', 'bread', 'PAHN', 'Eu como pão no café da manhã.', 'I eat bread for breakfast.', 'Food'],
      ['água', 'water', 'AH-gwah', 'Posso tomar água?', 'Can I have some water?', 'Food'],
      ['café', 'coffee', 'kah-FEH', 'Bebo café pela manhã.', 'I drink coffee in the morning.', 'Food'],
      ['maçã', 'apple', 'mah-SAHN', 'A maçã está doce.', 'The apple is sweet.', 'Food'],
      ['trem', 'train', 'TREHM', 'O trem sai às nove.', 'The train leaves at nine.', 'Travel'],
      ['aeroporto', 'airport', 'ah-er-roh-POR-too', 'O aeroporto está movimentado.', 'The airport is busy.', 'Travel'],
      ['bilhete', 'ticket', 'bee-LYEH-chee', 'Onde está meu bilhete?', 'Where is my ticket?', 'Travel'],
      ['hotel', 'hotel', 'oh-TEL', 'O hotel fica perto da estação.', 'The hotel is near the station.', 'Travel'],
      ['obrigado', 'thank you', 'oh-bree-GAH-doo', 'Muito obrigado.', 'Thank you very much.', 'Greetings'],
      ['amigo', 'friend', 'ah-MEE-goo', 'Ele é meu amigo.', 'He is my friend.', 'Family'],
      ['restaurante', 'restaurant', 'res-tow-RAHN-chee', 'O restaurante está aberto.', 'The restaurant is open.', 'Food'],
      ['onde', 'where', 'OHN-dee', 'Onde fica a estação?', 'Where is the station?', 'Travel'],
    ].map(([word, translation, pronunciation, example, exampleTranslation, category]) => ({
      word, translation, pronunciation, example, exampleTranslation, category: category as VocabularyWord['category'],
    })),
  },
]

export const languages = languageData

export const getLanguage = (id: LanguageId) =>
  languageData.find((language) => language.id === id) ?? languageData[2]
