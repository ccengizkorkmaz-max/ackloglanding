// /mcp sayfasının görünen SSS bölümü ve FAQPage şeması aynı veriden üretilir.
export const mcpFaqs: { q: string; a: string }[] = [
    {
        q: "MCP (Model Context Protocol) nedir?",
        a: "MCP, Claude, ChatGPT, Copilot ve Gemini gibi yapay zekâ asistanlarının dış sistemlere tek ve standart bir yoldan bağlanmasını sağlayan açık bir protokoldür. Anthropic tarafından 2024'te duyuruldu; bugün Linux Foundation bünyesindeki Agentic AI Foundation'da yönetiliyor.",
    },
    {
        q: "ACKLOG MCP sunucusu hangi araçları sunar?",
        a: "Log araması, sorgu doğrulama, alan ve log kaynağı listeleme; sunucu, servis, kullanıcı ve grup envanterini sorgulayan keşif araçları; ACKLOG'un sistem sağlığı; zamanlanmış yapay zekâ analizlerinin raporları ve yeni log kaynakları için ayrıştırma yapılandırması yazıp test eden araçlar.",
    },
    {
        q: "Yapay zekâ ACKLOG'da ayar değiştirebilir ya da log silebilir mi?",
        a: "Hayır. ACKLOG MCP araçları okuma yapar ve ACKLOG'da hiçbir şeyi değiştirmez. Hangi araçların ve hangi log kaynaklarının görülebileceğini API anahtarı belirler.",
    },
    {
        q: "ACKLOG MCP hangi yapay zekâ asistanlarıyla çalışır?",
        a: "HTTP üzerinden MCP destekleyen istemcilerle: Claude Code, Claude Desktop, VS Code ve Cursor gibi. Bağlantı için ACKLOG'un MCP adresi ve size verilen API anahtarı yeterlidir.",
    },
    {
        q: "Loglarım yapay zekâ sağlayıcısına gider mi?",
        a: "Loglar ACKLOG sunucunuzda kalır. Asistanın çalıştırdığı sorgunun sonucu ise modele bağlam olarak gönderilir; bu yüzden sayım ve özet sorguları önerilir ve kişisel veri içeren kaynaklar için KVKK değerlendirmesi yapılmalıdır.",
    },
    {
        q: "Sorgu dili bilmem gerekir mi?",
        a: "Hayır. Soruyu Türkçe sorarsınız; asistan ACKLOG sorgusunu yazar, çalıştırır ve sonucu özetler. Asistandan çalıştırdığı sorguyu göstermesini isteyerek sonucu doğrulayabilirsiniz.",
    },
];

export const mcpGuides: { href: string; title: string; desc: string }[] = [
    { href: "/wiki/mcp-nedir-model-context-protocol", title: "MCP Nedir?", desc: "Host, istemci ve sunucu; araçlar, stdio ve Streamable HTTP." },
    { href: "/wiki/claude-mcp-ekleme-siem-baglama", title: "Claude'a MCP Ekleme", desc: "Claude Code, Claude Desktop ve claude.ai için adım adım kurulum." },
    { href: "/wiki/dogal-dille-log-sorgulama-mcp-ornekleri", title: "SIEM'e Sorulacak 20 Soru", desc: "Kimlik, yetki, sistem ve envanter için örnek sorular ve sorgular." },
    { href: "/wiki/siem-mcp-sunuculari-karsilastirma", title: "SIEM MCP Sunucuları", desc: "Splunk, Sentinel, Elastic, Google SecOps, Wazuh ve ACKLOG." },
    { href: "/wiki/mcp-guvenligi-siem-yapay-zeka", title: "MCP Güvenliği: 8 Kontrol", desc: "Salt okunur araç, en az yetki, prompt injection ve KVKK." },
];
