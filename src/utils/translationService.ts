
// Mock translation service - in a real app, you'd integrate with Google Translate API
export interface TranslationOption {
  code: string;
  name: string;
  nativeName: string;
}

export const availableLanguages: TranslationOption[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
];

// Enhanced mock translation function with full article translations
export const translateText = async (text: string, targetLanguage: string): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (targetLanguage === 'en') {
    return text;
  }

  // Mock full translations for demo purposes
  // In a real app, you would send the entire text to Google Translate API
  const mockFullTranslations: Record<string, string> = {
    hi: `यह एक डेमो अनुवाद है। वास्तविक एप्लिकेशन में, यह पूरा लेख ${targetLanguage.toUpperCase()} में अनुवादित होगा। यह सेवा Google Translate API या समान सेवा का उपयोग करके पूर्ण पाठ अनुवाद प्रदान करेगी। लेख की सामग्री यहाँ पूरी तरह से अनुवादित रूप में दिखाई जाएगी, न कि केवल कुछ शब्दों का अनुवाद।

यह एक लंबा लेख का उदाहरण है जो पूरी तरह से हिंदी में अनुवादित है। वास्तविक कार्यान्वयन में, आप इसे Google Translate API या अन्य अनुवाद सेवाओं के साथ एकीकृत करेंगे।

प्रौद्योगिकी के क्षेत्र में नवीनतम विकास और रुझानों के बारे में जानना महत्वपूर्ण है। यह लेख विभिन्न विषयों को कवर करता है और उपयोगकर्ताओं को व्यापक जानकारी प्रदान करता है।`,
    
    es: `Esta es una traducción de demostración. En una aplicación real, todo este artículo sería traducido al ${targetLanguage.toUpperCase()}. Este servicio proporcionaría traducción completa del texto utilizando Google Translate API o un servicio similar. El contenido del artículo aparecería aquí completamente traducido, no solo algunas palabras traducidas.

Este es un ejemplo de un artículo largo que está completamente traducido al español. En la implementación real, lo integrarías con Google Translate API u otros servicios de traducción.

Es importante mantenerse actualizado sobre los últimos desarrollos y tendencias en el campo de la tecnología. Este artículo cubre varios temas y proporciona información integral a los usuarios.`,
    
    fr: `Ceci est une traduction de démonstration. Dans une vraie application, tout cet article serait traduit en ${targetLanguage.toUpperCase()}. Ce service fournirait une traduction complète du texte en utilisant l'API Google Translate ou un service similaire. Le contenu de l'article apparaîtrait ici entièrement traduit, pas seulement quelques mots traduits.

Ceci est un exemple d'un long article qui est entièrement traduit en français. Dans l'implémentation réelle, vous l'intégreriez avec l'API Google Translate ou d'autres services de traduction.

Il est important de rester à jour sur les derniers développements et tendances dans le domaine de la technologie. Cet article couvre divers sujets et fournit des informations complètes aux utilisateurs.`,
    
    de: `Dies ist eine Demo-Übersetzung. In einer echten Anwendung würde dieser gesamte Artikel ins ${targetLanguage.toUpperCase()} übersetzt werden. Dieser Service würde eine vollständige Textübersetzung mit der Google Translate API oder einem ähnlichen Service bereitstellen. Der Artikelinhalt würde hier vollständig übersetzt erscheinen, nicht nur einige übersetzte Wörter.

Dies ist ein Beispiel für einen langen Artikel, der vollständig ins Deutsche übersetzt ist. In der echten Implementierung würden Sie ihn mit der Google Translate API oder anderen Übersetzungsdiensten integrieren.

Es ist wichtig, über die neuesten Entwicklungen und Trends im Bereich der Technologie auf dem Laufenden zu bleiben. Dieser Artikel behandelt verschiedene Themen und bietet den Benutzern umfassende Informationen.`,
    
    ja: `これはデモ翻訳です。実際のアプリケーションでは、この記事全体が${targetLanguage.toUpperCase()}に翻訳されます。このサービスは、Google Translate APIまたは類似のサービスを使用して完全なテキスト翻訳を提供します。記事の内容は、いくつかの単語だけでなく、ここに完全に翻訳されて表示されます。

これは日本語に完全に翻訳された長い記事の例です。実際の実装では、Google Translate APIまたは他の翻訳サービスと統合します。

テクノロジー分野の最新の開発とトレンドについて最新情報を把握することが重要です。この記事はさまざまなトピックをカバーし、ユーザーに包括的な情報を提供します。`
  };

  // Return full translated content
  if (mockFullTranslations[targetLanguage]) {
    return mockFullTranslations[targetLanguage];
  }

  // Fallback: add language prefix for demo
  return `[${targetLanguage.toUpperCase()}] ${text}`;
};

export const translateTitle = async (title: string, targetLanguage: string): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (targetLanguage === 'en') {
    return title;
  }

  // Mock title translations
  const mockTitleTranslations: Record<string, string> = {
    hi: `समाचार लेख - हिंदी में अनुवादित`,
    es: `Artículo de Noticias - Traducido al Español`,
    fr: `Article de Presse - Traduit en Français`,
    de: `Nachrichtenartikel - Ins Deutsche Übersetzt`,
    ja: `ニュース記事 - 日本語に翻訳`
  };

  return mockTitleTranslations[targetLanguage] || `[${targetLanguage.toUpperCase()}] ${title}`;
};
