/* Project data — single source of truth for the home page cards and project.html.
 * Text fields are either plain strings or { en, fr, es, de, ar } objects.
 * Generated from the previous project.html data, then enriched with CV + GitHub details. */
window.PROJECT_ORDER = ["eyrag","eyocr","tujya","csis","vigorterra","laourine","progress","wizard","tunisco","mars","escape","hangman"];
window.PROJECT_FEATURED = ["eyrag","eyocr","tujya","csis"];
window.PROJECTS = {
  "eyrag": {
    "category": "ai",
    "image": "assets/img/ey-rag-1.webp",
    "featured": true,
    "org": "EY",
    "gallery": [
      "assets/img/ey-rag-1.webp",
      "assets/img/ey-rag-2.webp"
    ],
    "stack": [
      "Python",
      "FastAPI",
      "React",
      "MongoDB",
      "ChromaDB",
      "Groq (LLaMA 3.3 70B)",
      "BAAI/bge-m3",
      "PyMuPDF / pymupdf4llm",
      "RapidOCR / EasyOCR",
      "tiktoken",
      "JWT"
    ],
    "featureIcons": [
      "fa-quote-right",
      "fa-folder-tree",
      "fa-table-list",
      "fa-language",
      "fa-certificate"
    ],
    "highlights": [
      {
        "num": "54",
        "label": {
          "en": "Tender PDFs indexed",
          "fr": "PDF d'appels d'offres indexés",
          "es": "PDF de licitaciones indexados",
          "de": "Indexierte Ausschreibungs-PDFs",
          "ar": "ملف PDF لمناقصات مفهرس"
        }
      },
      {
        "num": "1024-d",
        "label": {
          "en": "BGE-M3 multilingual embeddings",
          "fr": "Embeddings multilingues BGE-M3",
          "es": "Embeddings multilingües BGE-M3",
          "de": "Mehrsprachige BGE-M3-Embeddings",
          "ar": "تمثيلات BGE-M3 متعددة اللغات"
        }
      },
      {
        "num": "70B",
        "label": {
          "en": "LLaMA 3.3 with 8B fallback",
          "fr": "LLaMA 3.3 avec repli 8B",
          "es": "LLaMA 3.3 con respaldo 8B",
          "de": "LLaMA 3.3 mit 8B-Fallback",
          "ar": "LLaMA 3.3 مع بديل 8B"
        }
      },
      {
        "num": "21",
        "label": {
          "en": "Regression tests",
          "fr": "Tests de non-régression",
          "es": "Pruebas de regresión",
          "de": "Regressionstests",
          "ar": "اختبار انحدار"
        }
      }
    ],
    "title": {
      "en": "EY Agentic RAG — Document Intelligence",
      "fr": "EY Agentic RAG — Intelligence documentaire",
      "es": "EY Agentic RAG — Inteligencia documental",
      "de": "EY Agentic RAG — Dokumentenintelligenz",
      "ar": "EY Agentic RAG — ذكاء المستندات"
    },
    "tagline": {
      "en": "Grounded answers with page-level citations across hundreds of documents",
      "fr": "Des réponses sourcées avec citations au niveau de la page sur des centaines de documents",
      "es": "Respuestas fundamentadas con citas a nivel de página en cientos de documentos",
      "de": "Belegte Antworten mit Zitaten auf Seitenebene über hunderte Dokumente",
      "ar": "إجابات موثَّقة باستشهادات على مستوى الصفحة عبر مئات المستندات"
    },
    "overview": {
      "en": "EY Agentic RAG is an Agentic RAG platform designed for querying hundreds of Tender Reference Documents (TdR) in French or English. Instead of a single retrieval pass, an agentic pipeline plans and refines its search across a ChromaDB vector store built on BAAI/bge-m3 embeddings, then answers with Groq LLaMA 3.3 70B. Every answer is AI-grounded and carries exact page-level citations back to the source, so nothing has to be taken on trust. The ingestion layer combines PyMuPDF/pymupdf4llm with RapidOCR/EasyOCR to handle scanned pages, classifies incoming documents, and reproduces tables and bullet lists structure-safe. The whole system runs on a FastAPI backend with JWT authentication, MongoDB persistence, tiktoken-based budgeting and a React interface.",
      "fr": "EY Agentic RAG est une plateforme RAG agentique conçue pour interroger des centaines de documents de référence d'appel d'offres (TdR) en français ou en anglais. Au lieu d'une simple passe de récupération, un pipeline agentique planifie et affine sa recherche dans un magasin vectoriel ChromaDB bâti sur des embeddings BAAI/bge-m3, puis répond avec Groq LLaMA 3.3 70B. Chaque réponse est ancrée dans les sources et accompagnée de citations exactes au niveau de la page, de sorte que rien n'a besoin d'être pris pour argent comptant. La couche d'ingestion combine PyMuPDF/pymupdf4llm avec RapidOCR/EasyOCR pour traiter les pages scannées, classifie les documents entrants et reproduit tableaux et listes à puces sans casser leur structure. L'ensemble repose sur un backend FastAPI avec authentification JWT, une persistance MongoDB, un budget de contexte géré via tiktoken et une interface React.",
      "es": "EY Agentic RAG es una plataforma RAG agéntica diseñada para consultar cientos de documentos de referencia de licitación (TdR) en francés o inglés. En lugar de una única pasada de recuperación, un pipeline agéntico planifica y refina su búsqueda sobre un almacén vectorial ChromaDB construido con embeddings BAAI/bge-m3, y responde con Groq LLaMA 3.3 70B. Cada respuesta está fundamentada en las fuentes e incluye citas exactas a nivel de página, de modo que nada hay que aceptarlo a ciegas. La capa de ingesta combina PyMuPDF/pymupdf4llm con RapidOCR/EasyOCR para procesar páginas escaneadas, clasifica los documentos entrantes y reproduce tablas y listas sin romper su estructura. Todo el sistema se apoya en un backend FastAPI con autenticación JWT, persistencia en MongoDB, control de presupuesto de contexto con tiktoken y una interfaz React.",
      "de": "EY Agentic RAG ist eine agentische RAG-Plattform für die Abfrage hunderter Ausschreibungs-Referenzdokumente (TdR) auf Französisch oder Englisch. Statt eines einzelnen Retrieval-Durchlaufs plant und verfeinert eine agentische Pipeline ihre Suche über einen ChromaDB-Vektorspeicher auf Basis von BAAI/bge-m3-Embeddings und antwortet dann mit Groq LLaMA 3.3 70B. Jede Antwort ist quellenbasiert und trägt exakte Zitate auf Seitenebene zurück zur Quelle, sodass nichts auf Vertrauen beruhen muss. Die Ingestion-Schicht kombiniert PyMuPDF/pymupdf4llm mit RapidOCR/EasyOCR für gescannte Seiten, klassifiziert eingehende Dokumente und gibt Tabellen und Aufzählungen strukturerhaltend wieder. Das Gesamtsystem läuft auf einem FastAPI-Backend mit JWT-Authentifizierung, MongoDB-Persistenz, tiktoken-basiertem Kontextbudget und einer React-Oberfläche.",
      "ar": "‏EY Agentic RAG منصة RAG وكيلية مصمَّمة للاستعلام عن مئات مستندات الشروط المرجعية (TdR) بالفرنسية أو الإنجليزية. فبدلاً من جولة استرجاع واحدة، يخطّط خط معالجة وكيلي لبحثه ويحسّنه عبر مخزن متجهات ChromaDB مبني على تمثيلات BAAI/bge-m3، ثم يجيب باستخدام Groq LLaMA 3.3 70B. وكل إجابة مستندة إلى المصادر ومصحوبة باستشهادات دقيقة على مستوى الصفحة، فلا شيء يُؤخذ على عِلّاته. وتجمع طبقة الاستيعاب بين PyMuPDF/pymupdf4llm وRapidOCR/EasyOCR لمعالجة الصفحات الممسوحة، وتصنّف المستندات الواردة، وتعيد إنتاج الجداول والقوائم النقطية دون الإخلال ببنيتها. ويعمل النظام بأكمله على واجهة خلفية FastAPI مع مصادقة JWT وتخزين في MongoDB وإدارة لميزانية السياق عبر tiktoken وواجهة أمامية React."
    },
    "features": {
      "en": [
        "Returns AI-grounded answers with exact page-level citations back to the source document",
        "TdR classification that routes and organizes hundreds of Tender Reference Documents",
        "Structure-safe reproduction of tables and bullet lists in the generated answers",
        "Bilingual querying in French or English over the same document corpus",
        "Aligned with ISO 42001 AI management standards"
      ],
      "fr": [
        "Fournit des réponses ancrées dans les sources avec des citations exactes au niveau de la page",
        "Classification des TdR pour organiser et orienter des centaines de documents de référence",
        "Reproduction des tableaux et listes à puces sans casser leur structure dans les réponses générées",
        "Interrogation bilingue en français ou en anglais sur le même corpus documentaire",
        "Aligné sur la norme ISO 42001 de management de l'IA"
      ],
      "es": [
        "Devuelve respuestas fundamentadas con citas exactas a nivel de página hacia el documento fuente",
        "Clasificación de TdR que organiza y enruta cientos de documentos de referencia",
        "Reproducción de tablas y listas sin romper su estructura en las respuestas generadas",
        "Consulta bilingüe en francés o inglés sobre el mismo corpus documental",
        "Alineado con la norma ISO 42001 de gestión de la IA"
      ],
      "de": [
        "Liefert quellenbasierte Antworten mit exakten Zitaten auf Seitenebene zurück zum Ursprungsdokument",
        "TdR-Klassifizierung, die hunderte Referenzdokumente organisiert und weiterleitet",
        "Strukturerhaltende Wiedergabe von Tabellen und Aufzählungen in den generierten Antworten",
        "Zweisprachige Abfrage auf Französisch oder Englisch über denselben Dokumentbestand",
        "Ausgerichtet an den ISO-42001-Standards für KI-Management"
      ],
      "ar": [
        "إرجاع إجابات مستندة إلى المصادر مع استشهادات دقيقة على مستوى الصفحة تعود إلى المستند الأصلي",
        "تصنيف مستندات TdR لتنظيم مئات المستندات المرجعية وتوجيهها",
        "إعادة إنتاج الجداول والقوائم النقطية في الإجابات دون الإخلال ببنيتها",
        "استعلام ثنائي اللغة بالفرنسية أو الإنجليزية على المجموعة الوثائقية نفسها",
        "متوافق مع معيار ISO 42001 لإدارة الذكاء الاصطناعي"
      ]
    },
    "year": "2026",
    "accent": "#facc15",
    "github": "https://github.com/mohamedraedbouhali/EY-Agentic-RAG",
    "pipeline": [
      {
        "icon": "fa-file-pdf",
        "t": {
          "en": "Extract",
          "fr": "Extraire",
          "es": "Extraer",
          "de": "Extrahieren",
          "ar": "الاستخراج"
        },
        "d": {
          "en": "pymupdf4llm turns each PDF into Markdown with [Page N] markers; RapidOCR handles scans and a dictionary de-gluer splits OCR-joined words.",
          "fr": "pymupdf4llm convertit chaque PDF en Markdown avec des marqueurs [Page N] ; RapidOCR traite les scans et un séparateur à dictionnaire découpe les mots soudés par l'OCR.",
          "es": "pymupdf4llm convierte cada PDF en Markdown con marcadores [Page N]; RapidOCR procesa los escaneos y un separador por diccionario divide las palabras pegadas por el OCR.",
          "de": "pymupdf4llm wandelt jedes PDF in Markdown mit [Page N]-Markern um; RapidOCR verarbeitet Scans, ein wörterbuchbasierter Splitter trennt vom OCR verklebte Wörter.",
          "ar": "يحوّل pymupdf4llm كل ملف PDF إلى Markdown مع علامات [Page N]؛ ويعالج RapidOCR الصفحات الممسوحة، بينما يفصل مُقسِّم قائم على القاموس الكلمات الملتصقة."
        }
      },
      {
        "icon": "fa-tags",
        "t": {
          "en": "Classify",
          "fr": "Classer",
          "es": "Clasificar",
          "de": "Klassifizieren",
          "ar": "التصنيف"
        },
        "d": {
          "en": "Rule-based metadata (country, region, donor, domain, year) plus a multi-tier TdR classifier — accent-folded so OCR text still matches.",
          "fr": "Métadonnées par règles (pays, région, bailleur, domaine, année) et classifieur TdR multi-niveaux — insensible aux accents pour résister à l'OCR.",
          "es": "Metadatos por reglas (país, región, donante, dominio, año) y un clasificador TdR multinivel, insensible a los acentos para resistir al OCR.",
          "de": "Regelbasierte Metadaten (Land, Region, Geldgeber, Bereich, Jahr) plus mehrstufiger TdR-Klassifikator — akzentunabhängig und damit OCR-fest.",
          "ar": "بيانات وصفية قائمة على القواعد (البلد، المنطقة، الجهة المانحة، المجال، السنة) مع مصنِّف TdR متعدد المستويات لا يتأثر بعلامات التشكيل."
        }
      },
      {
        "icon": "fa-scissors",
        "t": {
          "en": "Chunk",
          "fr": "Découper",
          "es": "Fragmentar",
          "de": "Chunking",
          "ar": "التقطيع"
        },
        "d": {
          "en": "512-token structure-aware chunks with ~50-token overlap — tables and bullet lists stay atomic.",
          "fr": "Fragments de 512 tokens respectant la structure, avec ~50 tokens de chevauchement — tableaux et listes restent intacts.",
          "es": "Fragmentos de 512 tokens que respetan la estructura, con ~50 tokens de solapamiento: tablas y listas quedan intactas.",
          "de": "Strukturbewusste 512-Token-Chunks mit ~50 Token Überlappung — Tabellen und Listen bleiben unzerteilt.",
          "ar": "مقاطع من 512 رمزاً تحترم البنية مع تداخل ~50 رمزاً — تبقى الجداول والقوائم سليمة."
        }
      },
      {
        "icon": "fa-cubes",
        "t": {
          "en": "Embed",
          "fr": "Vectoriser",
          "es": "Vectorizar",
          "de": "Einbetten",
          "ar": "التضمين"
        },
        "d": {
          "en": "BAAI/bge-m3 1024-dim vectors stored in a local ChromaDB index (cosine · HNSW).",
          "fr": "Vecteurs BAAI/bge-m3 de 1024 dimensions stockés dans un index ChromaDB local (cosinus · HNSW).",
          "es": "Vectores BAAI/bge-m3 de 1024 dimensiones en un índice ChromaDB local (coseno · HNSW).",
          "de": "BAAI/bge-m3-Vektoren (1024 Dim.) in einem lokalen ChromaDB-Index (Kosinus · HNSW).",
          "ar": "متجهات BAAI/bge-m3 بـ1024 بُعداً مخزّنة في فهرس ChromaDB محلي (جيب التمام · HNSW)."
        }
      },
      {
        "icon": "fa-magnifying-glass",
        "t": {
          "en": "Retrieve",
          "fr": "Rechercher",
          "es": "Recuperar",
          "de": "Abrufen",
          "ar": "الاسترجاع"
        },
        "d": {
          "en": "Named-document targeting, vector top-k, accent-folded lexical re-ranking and neighbour expansion.",
          "fr": "Ciblage du document nommé, top-k vectoriel, re-classement lexical insensible aux accents et expansion aux voisins.",
          "es": "Enfoque en el documento nombrado, top-k vectorial, reordenación léxica sin acentos y expansión a fragmentos vecinos.",
          "de": "Gezielte Suche im genannten Dokument, Vektor-Top-k, akzentunabhängiges lexikalisches Re-Ranking und Nachbarerweiterung.",
          "ar": "استهداف المستند المذكور بالاسم، وأفضل k متجهياً، وإعادة ترتيب معجمية، وتوسيع بالمقاطع المجاورة."
        }
      },
      {
        "icon": "fa-quote-right",
        "t": {
          "en": "Answer & cite",
          "fr": "Répondre & citer",
          "es": "Responder y citar",
          "de": "Antworten & zitieren",
          "ar": "الإجابة والاستشهاد"
        },
        "d": {
          "en": "LLaMA 3.3 70B at temperature 0 with a reproduce-only prompt — every answer cites file and page.",
          "fr": "LLaMA 3.3 70B à température 0 avec un prompt de reproduction stricte — chaque réponse cite fichier et page.",
          "es": "LLaMA 3.3 70B a temperatura 0 con un prompt de reproducción estricta: cada respuesta cita archivo y página.",
          "de": "LLaMA 3.3 70B bei Temperatur 0 mit striktem Reproduktions-Prompt — jede Antwort nennt Datei und Seite.",
          "ar": "LLaMA 3.3 70B بدرجة حرارة 0 مع موجّه يلتزم بالنقل الحرفي — كل إجابة تذكر الملف والصفحة."
        }
      }
    ],
    "status": "done"
  },
  "eyocr": {
    "category": "ai",
    "image": "assets/img/ey-ocr-1.webp",
    "featured": true,
    "org": "EY",
    "gallery": [
      "assets/img/ey-ocr-1.webp",
      "assets/img/ey-ocr-2.webp"
    ],
    "stack": [
      "Python",
      "FastAPI",
      "React (Vite)",
      "MongoDB",
      "Ollama (Qwen3-VL)",
      "Groq (Llama 4 Vision)",
      "OpenCV",
      "Pillow",
      "PyMuPDF",
      "Streamlit",
      "JWT"
    ],
    "featureIcons": [
      "fa-language",
      "fa-lock",
      "fa-wand-magic-sparkles",
      "fa-table-columns",
      "fa-clock-rotate-left",
      "fa-ruler-combined"
    ],
    "highlights": [
      {
        "num": "3",
        "label": {
          "en": "Languages (FR / EN / AR)",
          "fr": "Langues (FR / EN / AR)",
          "es": "Idiomas (FR / EN / AR)",
          "de": "Sprachen (FR / EN / AR)",
          "ar": "لغات (فرنسية/إنجليزية/عربية)"
        }
      },
      {
        "num": "100%",
        "label": {
          "en": "Offline on local GPU",
          "fr": "Hors ligne sur GPU local",
          "es": "Sin conexión en GPU local",
          "de": "Offline auf lokaler GPU",
          "ar": "يعمل دون إنترنت على GPU محلي"
        }
      },
      {
        "num": "CER/WER",
        "label": {
          "en": "Benchmarked vs. classical OCR",
          "fr": "Évalué face à l'OCR classique",
          "es": "Comparado con OCR clásico",
          "de": "Gegen klassisches OCR gemessen",
          "ar": "مقارنة مع OCR التقليدي"
        }
      },
      {
        "num": "~30 s",
        "label": {
          "en": "Per page on a 6 GB RTX 4050",
          "fr": "Par page sur une RTX 4050 de 6 Go",
          "es": "Por página en una RTX 4050 de 6 GB",
          "de": "Pro Seite auf einer RTX 4050 (6 GB)",
          "ar": "لكل صفحة على RTX 4050 بذاكرة 6 GB"
        }
      },
      {
        "num": "4B·8B",
        "label": {
          "en": "Local VLMs cross-checked",
          "fr": "VLM locaux comparés",
          "es": "VLM locales contrastados",
          "de": "Lokale VLMs im Abgleich",
          "ar": "نموذجان محليان للمقارنة"
        }
      }
    ],
    "title": {
      "en": "EY Intelligent OCR — Multilingual Document Intelligence",
      "fr": "EY Intelligent OCR — Intelligence documentaire multilingue",
      "es": "EY Intelligent OCR — Inteligencia documental multilingüe",
      "de": "EY Intelligent OCR — Mehrsprachige Dokumentenintelligenz",
      "ar": "EY Intelligent OCR — ذكاء المستندات متعدد اللغات"
    },
    "tagline": {
      "en": "Vision-language OCR for low-quality scans in French, English & Arabic",
      "fr": "OCR vision-langage pour scans de mauvaise qualité en français, anglais et arabe",
      "es": "OCR visión-lenguaje para escaneos de baja calidad en francés, inglés y árabe",
      "de": "Vision-Language-OCR für Scans geringer Qualität auf Französisch, Englisch und Arabisch",
      "ar": "تعرّف ضوئي بنماذج الرؤية واللغة للمسوحات منخفضة الجودة بالفرنسية والإنجليزية والعربية"
    },
    "overview": {
      "en": "EY Intelligent OCR is an OCR platform that leverages vision-language models to extract text from low-quality scanned documents in French, English, or Arabic — including mixed-language and right-to-left content that trips up classical engines. It runs 100% offline on a local GPU for confidential documents, pairing adaptive image preprocessing (deskew, denoise, thresholding) with VLM post-correction and layout-preserving extraction. Users get per-document history saved to MongoDB, and every run can be benchmarked with CER/WER against a classical OCR baseline to prove the quality gain. A FastAPI backend with JWT authentication serves a React (Vite) interface, with Ollama running Qwen3-VL locally and Groq (Llama 4 Vision) available as a cloud engine.",
      "fr": "EY Intelligent OCR est une plateforme d'OCR qui s'appuie sur des modèles vision-langage pour extraire le texte de documents scannés de mauvaise qualité en français, anglais ou arabe — y compris les contenus multilingues et de droite à gauche qui mettent en échec les moteurs classiques. Elle fonctionne 100 % hors ligne sur un GPU local pour les documents confidentiels, associant un prétraitement d'image adaptatif (redressement, débruitage, seuillage) à une post-correction par VLM et à une extraction préservant la mise en page. Chaque utilisateur dispose d'un historique de documents enregistré dans MongoDB, et chaque exécution peut être évaluée en CER/WER face à une référence OCR classique pour démontrer le gain de qualité. Un backend FastAPI avec authentification JWT alimente une interface React (Vite), avec Ollama exécutant Qwen3-VL en local et Groq (Llama 4 Vision) disponible comme moteur cloud.",
      "es": "EY Intelligent OCR es una plataforma de OCR que aprovecha modelos de visión-lenguaje para extraer texto de documentos escaneados de baja calidad en francés, inglés o árabe, incluido el contenido multilingüe y de derecha a izquierda que hace fallar a los motores clásicos. Funciona 100 % sin conexión en una GPU local para documentos confidenciales, combinando un preprocesamiento de imagen adaptativo (enderezado, reducción de ruido, umbralización) con post-corrección mediante VLM y extracción que preserva el diseño. Cada usuario dispone de un historial de documentos guardado en MongoDB, y cada ejecución puede evaluarse con CER/WER frente a una línea base de OCR clásico para demostrar la mejora. Un backend FastAPI con autenticación JWT sirve una interfaz React (Vite), con Ollama ejecutando Qwen3-VL en local y Groq (Llama 4 Vision) disponible como motor en la nube.",
      "de": "EY Intelligent OCR ist eine OCR-Plattform, die Vision-Language-Modelle nutzt, um Text aus gescannten Dokumenten geringer Qualität auf Französisch, Englisch oder Arabisch zu extrahieren — einschließlich mehrsprachiger und rechtsläufiger Inhalte, an denen klassische Engines scheitern. Für vertrauliche Dokumente läuft sie zu 100 % offline auf einer lokalen GPU und kombiniert adaptive Bildvorverarbeitung (Entzerrung, Rauschminderung, Schwellenwertbildung) mit VLM-Nachkorrektur und layouterhaltender Extraktion. Nutzer erhalten eine in MongoDB gespeicherte Dokumentenhistorie, und jeder Lauf lässt sich per CER/WER gegen eine klassische OCR-Baseline messen, um den Qualitätsgewinn zu belegen. Ein FastAPI-Backend mit JWT-Authentifizierung bedient eine React-(Vite-)Oberfläche, wobei Ollama Qwen3-VL lokal ausführt und Groq (Llama 4 Vision) als Cloud-Engine bereitsteht.",
      "ar": "‏EY Intelligent OCR منصة للتعرّف الضوئي على النصوص تستفيد من نماذج الرؤية واللغة لاستخراج النص من المستندات الممسوحة منخفضة الجودة بالفرنسية أو الإنجليزية أو العربية — بما في ذلك المحتوى متعدد اللغات والمكتوب من اليمين إلى اليسار الذي تعجز عنه المحركات التقليدية. تعمل المنصة دون اتصال بالإنترنت بنسبة 100% على وحدة معالجة رسومية محلية للمستندات السرية، وتجمع بين معالجة أولية تكيّفية للصور (تعديل الميل، إزالة الضوضاء، العتبة الثنائية) وتصحيح لاحق بواسطة نماذج الرؤية واللغة واستخراج يحافظ على تنسيق الصفحة. ويحصل كل مستخدم على سجلّ مستندات محفوظ في MongoDB، ويمكن تقييم كل عملية بمقياسي CER/WER مقارنةً بمرجع OCR تقليدي لإثبات تحسّن الجودة. وتُقدَّم الخدمة عبر واجهة خلفية FastAPI مع مصادقة JWT تخدم واجهة React (Vite)، حيث يشغّل Ollama نموذج Qwen3-VL محلياً ويتوفر Groq (Llama 4 Vision) كمحرك سحابي."
    },
    "features": {
      "en": [
        "Extracts text from French, English and Arabic scans — including mixed-language and right-to-left documents",
        "Runs 100% offline on a local GPU, so confidential documents never leave the machine",
        "Adaptive image preprocessing (deskew, denoise, thresholding) with VLM post-correction",
        "Layout-preserving extraction that keeps the original document structure intact",
        "Per-user document history persisted in MongoDB",
        "CER/WER benchmarking against a classical OCR baseline"
      ],
      "fr": [
        "Extrait le texte de scans en français, anglais et arabe — y compris les documents multilingues et de droite à gauche",
        "Fonctionne 100 % hors ligne sur un GPU local : les documents confidentiels ne quittent jamais la machine",
        "Prétraitement d'image adaptatif (redressement, débruitage, seuillage) avec post-correction par VLM",
        "Extraction préservant la mise en page et la structure du document d'origine",
        "Historique des documents par utilisateur, persisté dans MongoDB",
        "Évaluation CER/WER face à une référence OCR classique"
      ],
      "es": [
        "Extrae texto de escaneos en francés, inglés y árabe, incluidos documentos multilingües y de derecha a izquierda",
        "Funciona 100 % sin conexión en una GPU local: los documentos confidenciales nunca salen de la máquina",
        "Preprocesamiento de imagen adaptativo (enderezado, reducción de ruido, umbralización) con post-corrección por VLM",
        "Extracción que preserva el diseño y mantiene intacta la estructura original del documento",
        "Historial de documentos por usuario almacenado en MongoDB",
        "Evaluación CER/WER frente a una línea base de OCR clásico"
      ],
      "de": [
        "Extrahiert Text aus französischen, englischen und arabischen Scans — inklusive mehrsprachiger und rechtsläufiger Dokumente",
        "Läuft zu 100 % offline auf einer lokalen GPU, sodass vertrauliche Dokumente das Gerät nie verlassen",
        "Adaptive Bildvorverarbeitung (Entzerrung, Rauschminderung, Schwellenwertbildung) mit VLM-Nachkorrektur",
        "Layouterhaltende Extraktion, die die ursprüngliche Dokumentstruktur bewahrt",
        "Nutzerbezogene Dokumentenhistorie, persistiert in MongoDB",
        "CER/WER-Benchmarking gegen eine klassische OCR-Baseline"
      ],
      "ar": [
        "استخراج النص من المسوحات بالفرنسية والإنجليزية والعربية — بما في ذلك المستندات متعددة اللغات والمكتوبة من اليمين إلى اليسار",
        "يعمل دون اتصال بالإنترنت بنسبة 100% على وحدة معالجة رسومية محلية، فلا تغادر المستندات السرية الجهاز أبداً",
        "معالجة أولية تكيّفية للصور (تعديل الميل، إزالة الضوضاء، العتبة الثنائية) مع تصحيح لاحق بنماذج الرؤية واللغة",
        "استخراج يحافظ على التنسيق ويُبقي بنية المستند الأصلية سليمة",
        "سجلّ مستندات لكل مستخدم محفوظ في MongoDB",
        "قياس CER/WER مقارنةً بمرجع OCR تقليدي"
      ]
    },
    "year": "2026",
    "accent": "#facc15",
    "github": "https://github.com/mohamedraedbouhali/OCR-EY-PLATFORM",
    "pipeline": [
      {
        "icon": "fa-sliders",
        "t": {
          "en": "Preprocess",
          "fr": "Prétraiter",
          "es": "Preprocesar",
          "de": "Vorverarbeiten",
          "ar": "المعالجة الأولية"
        },
        "d": {
          "en": "Resize, grayscale, NL-means denoising, deskew and CLAHE contrast; PDFs rasterised at 300 DPI.",
          "fr": "Redimensionnement, niveaux de gris, débruitage NL-means, redressement et contraste CLAHE ; PDF rastérisés à 300 DPI.",
          "es": "Redimensionado, escala de grises, eliminación de ruido NL-means, enderezado y contraste CLAHE; PDF rasterizados a 300 DPI.",
          "de": "Skalierung, Graustufen, NL-Means-Entrauschung, Entzerrung und CLAHE-Kontrast; PDFs mit 300 DPI gerastert.",
          "ar": "تغيير الحجم، التدرّج الرمادي، إزالة الضوضاء NL-means، تصحيح الميل وتباين CLAHE؛ مع تحويل ملفات PDF إلى صور بدقة 300 DPI."
        }
      },
      {
        "icon": "fa-eye",
        "t": {
          "en": "Read with a VLM",
          "fr": "Lire avec un VLM",
          "es": "Leer con un VLM",
          "de": "Mit VLM lesen",
          "ar": "القراءة بنموذج رؤية"
        },
        "d": {
          "en": "Qwen3-VL via Ollama on the local GPU reads each page directly — Groq Llama 4 Vision as an optional cloud engine.",
          "fr": "Qwen3-VL via Ollama sur le GPU local lit chaque page directement — Groq Llama 4 Vision en moteur cloud optionnel.",
          "es": "Qwen3-VL vía Ollama en la GPU local lee cada página directamente; Groq Llama 4 Vision como motor en la nube opcional.",
          "de": "Qwen3-VL über Ollama auf der lokalen GPU liest jede Seite direkt — Groq Llama 4 Vision als optionale Cloud-Engine.",
          "ar": "يقرأ Qwen3-VL عبر Ollama على وحدة GPU المحلية كل صفحة مباشرة، مع Groq Llama 4 Vision كمحرك سحابي اختياري."
        }
      },
      {
        "icon": "fa-wand-magic-sparkles",
        "t": {
          "en": "Correct",
          "fr": "Corriger",
          "es": "Corregir",
          "de": "Korrigieren",
          "ar": "التصحيح"
        },
        "d": {
          "en": "Hybrid mode: Tesseract drafts, the VLM fixes character confusions and diacritics without paraphrasing.",
          "fr": "Mode hybride : Tesseract produit un brouillon, le VLM corrige confusions et diacritiques sans paraphraser.",
          "es": "Modo híbrido: Tesseract genera un borrador y el VLM corrige confusiones y diacríticos sin parafrasear.",
          "de": "Hybridmodus: Tesseract liefert einen Entwurf, das VLM korrigiert Verwechslungen und Diakritika ohne Umformulierung.",
          "ar": "الوضع الهجين: ينتج Tesseract مسودة ويصحّح النموذج الالتباسات والتشكيل دون إعادة صياغة."
        }
      },
      {
        "icon": "fa-language",
        "t": {
          "en": "Post-process",
          "fr": "Post-traiter",
          "es": "Postprocesar",
          "de": "Nachbearbeiten",
          "ar": "المعالجة اللاحقة"
        },
        "d": {
          "en": "Language detection, right-to-left handling and Markdown output that keeps tables and checkboxes.",
          "fr": "Détection de langue, gestion de la droite-à-gauche et sortie Markdown qui conserve tableaux et cases à cocher.",
          "es": "Detección de idioma, gestión de derecha a izquierda y salida Markdown que conserva tablas y casillas.",
          "de": "Spracherkennung, Rechts-nach-links-Behandlung und Markdown-Ausgabe, die Tabellen und Kontrollkästchen bewahrt.",
          "ar": "اكتشاف اللغة، ومعالجة الكتابة من اليمين إلى اليسار، ومخرجات Markdown تحافظ على الجداول وخانات الاختيار."
        }
      },
      {
        "icon": "fa-ruler-combined",
        "t": {
          "en": "Measure",
          "fr": "Mesurer",
          "es": "Medir",
          "de": "Messen",
          "ar": "القياس"
        },
        "d": {
          "en": "CER/WER with Unicode NFC normalisation, plus a two-model diff that flags words one model missed.",
          "fr": "CER/WER avec normalisation Unicode NFC, et un diff à deux modèles qui signale les mots manqués par l'un d'eux.",
          "es": "CER/WER con normalización Unicode NFC y una comparación entre dos modelos que señala las palabras omitidas.",
          "de": "CER/WER mit Unicode-NFC-Normalisierung plus Zwei-Modell-Diff, der übersehene Wörter markiert.",
          "ar": "مقياسا CER/WER مع توحيد Unicode NFC، ومقارنة بين نموذجين تكشف الكلمات التي أغفلها أحدهما."
        }
      }
    ],
    "status": "done"
  },
  "tujya": {
    "category": "ai",
    "image": "assets/img/tujya-1.webp",
    "featured": true,
    "status": "wip",
    "gallery": [
      "assets/img/tujya-1.webp",
      "assets/img/tujya-2.webp"
    ],
    "stack": [
      "Data Integration",
      "Bioinformatics",
      "DrugComb",
      "TDC",
      "O'Neil",
      "DepMap",
      "PubMed",
      "Machine Learning",
      "Secure Auth"
    ],
    "featureIcons": [
      "fa-database",
      "fa-code-merge",
      "fa-fingerprint",
      "fa-user-shield",
      "fa-brain"
    ],
    "title": {
      "en": "Tujya — Drug Synergy Intelligence",
      "fr": "Tujya — Intelligence de la synergie médicamenteuse",
      "es": "Tujya — Inteligencia de sinergia farmacológica",
      "de": "Tujya — Wirkstoff-Synergie-Intelligenz",
      "ar": "Tujya — ذكاء التآزر الدوائي"
    },
    "tagline": {
      "en": "Unifying public cancer drug-combination data to find pairs that work better together",
      "fr": "Unifier les données publiques de combinaisons anticancéreuses pour trouver les paires plus efficaces ensemble",
      "es": "Unificar los datos públicos de combinaciones contra el cáncer para encontrar los pares que funcionan mejor juntos",
      "de": "Öffentliche Krebs-Kombinationsdaten vereinen, um Paare zu finden, die gemeinsam besser wirken",
      "ar": "توحيد البيانات العامة لتركيبات أدوية السرطان لإيجاد الأزواج الأكثر فعالية معاً"
    },
    "overview": {
      "en": "When two drugs are combined, they can act more strongly together than either does alone — this is drug synergy. In oncology, many public experiments have measured this effect on cancer cell lines, but the results are scattered across several databases (DrugComb, TDC, O'Neil, DepMap…) whose drug and cell-line names don't match. Tujya brings these measurements together into a single, cleaned and fully traceable database, where every data point keeps its source, version and licence. The data is explored through a secure web application with user accounts and an administration space. The next milestone is predicting the synergy of drug pairs that have never been tested, drawing on evidence from the PubMed literature.",
      "fr": "Associer deux médicaments peut produire un effet plus fort que chacun pris séparément : c'est la synergie. En cancérologie, de nombreuses expériences publiques ont mesuré cet effet sur des lignées de cellules cancéreuses, mais leurs résultats sont dispersés entre plusieurs bases (DrugComb, TDC, O'Neil, DepMap…) dont les noms de médicaments et de lignées ne concordent pas. Tujya rassemble ces mesures dans une base unique, nettoyée et entièrement traçable, où chaque donnée conserve sa source, sa version et sa licence. Ces données sont consultables via une application web sécurisée, avec comptes utilisateurs et espace d'administration. Prochaine étape : prédire la synergie de paires jamais testées en s'appuyant sur la littérature PubMed.",
      "es": "Combinar dos fármacos puede producir un efecto mayor que el de cada uno por separado: es la sinergia. En oncología, numerosos experimentos públicos han medido este efecto en líneas celulares cancerosas, pero sus resultados están dispersos en varias bases (DrugComb, TDC, O'Neil, DepMap…) cuyos nombres de fármacos y líneas celulares no coinciden. Tujya reúne estas mediciones en una base única, depurada y totalmente trazable, en la que cada dato conserva su fuente, versión y licencia. Los datos se consultan mediante una aplicación web segura, con cuentas de usuario y un espacio de administración. El siguiente paso: predecir la sinergia de pares nunca probados apoyándose en la literatura de PubMed.",
      "de": "Zwei kombinierte Wirkstoffe können stärker wirken als jeder für sich allein — das nennt man Synergie. In der Onkologie haben zahlreiche öffentliche Experimente diesen Effekt an Krebszelllinien gemessen, doch die Ergebnisse sind über mehrere Datenbanken verstreut (DrugComb, TDC, O'Neil, DepMap…), deren Wirkstoff- und Zelllinien-Bezeichnungen nicht übereinstimmen. Tujya führt diese Messungen in einer einzigen, bereinigten und vollständig nachvollziehbaren Datenbank zusammen, in der jeder Datenpunkt Quelle, Version und Lizenz behält. Abrufbar sind die Daten über eine sichere Webanwendung mit Benutzerkonten und Administrationsbereich. Nächster Schritt: die Synergie nie getesteter Paare auf Grundlage der PubMed-Literatur vorherzusagen.",
      "ar": "قد يُحدث الجمع بين دواءين تأثيراً أقوى من تأثير كلّ منهما منفرداً: هذا ما يُسمّى بالتآزر. وفي مجال علاج الأورام، قاست تجارب عامة كثيرة هذا التأثير على خطوط من الخلايا السرطانية، لكن نتائجها مبعثرة بين عدة قواعد بيانات (DrugComb وTDC وO'Neil وDepMap…) لا تتطابق فيها أسماء الأدوية وخطوط الخلايا. يجمع Tujya هذه القياسات في قاعدة بيانات واحدة، نظيفة وقابلة للتتبّع بالكامل، يحتفظ فيها كل معطى بمصدره وإصداره وترخيصه. ويمكن الاطلاع على هذه البيانات عبر تطبيق ويب آمن يضم حسابات للمستخدمين وفضاءً للإدارة. أما الخطوة التالية فهي التنبؤ بتآزر أزواج لم تُختبر قط، بالاستناد إلى أدبيات PubMed."
    },
    "features": {
      "en": [
        "One cleaned database merging synergy measurements from DrugComb, TDC, O'Neil and DepMap",
        "Harmonises drug and cell-line names that differ from one source to another",
        "Full traceability — every data point keeps its source, version and licence",
        "Secure web application with user accounts and an administration space",
        "Next step: predicting the synergy of never-tested pairs from PubMed literature"
      ],
      "fr": [
        "Base unique et nettoyée réunissant les mesures de synergie de DrugComb, TDC, O'Neil et DepMap",
        "Harmonisation des noms de médicaments et de lignées cellulaires qui diffèrent d'une source à l'autre",
        "Traçabilité complète : chaque donnée conserve sa source, sa version et sa licence",
        "Application web sécurisée avec comptes utilisateurs et espace d'administration",
        "Prochaine étape : prédire la synergie de paires jamais testées grâce à la littérature PubMed"
      ],
      "es": [
        "Base única y depurada que reúne las mediciones de sinergia de DrugComb, TDC, O'Neil y DepMap",
        "Armonización de nombres de fármacos y líneas celulares que difieren de una fuente a otra",
        "Trazabilidad completa: cada dato conserva su fuente, versión y licencia",
        "Aplicación web segura con cuentas de usuario y espacio de administración",
        "Próximo paso: predecir la sinergia de pares nunca probados a partir de la literatura de PubMed"
      ],
      "de": [
        "Eine bereinigte Datenbank mit Synergie-Messungen aus DrugComb, TDC, O'Neil und DepMap",
        "Abgleich von Wirkstoff- und Zelllinien-Namen, die sich von Quelle zu Quelle unterscheiden",
        "Vollständige Nachvollziehbarkeit: Jeder Datenpunkt behält Quelle, Version und Lizenz",
        "Sichere Webanwendung mit Benutzerkonten und Administrationsbereich",
        "Nächster Schritt: Synergie-Vorhersage für nie getestete Paare anhand der PubMed-Literatur"
      ],
      "ar": [
        "قاعدة بيانات موحّدة ونظيفة تجمع قياسات التآزر من DrugComb وTDC وO'Neil وDepMap",
        "توحيد أسماء الأدوية وخطوط الخلايا التي تختلف من مصدر إلى آخر",
        "تتبّع كامل: يحتفظ كل معطى بمصدره وإصداره وترخيصه",
        "تطبيق ويب آمن بحسابات للمستخدمين وفضاء للإدارة",
        "الخطوة التالية: التنبؤ بتآزر أزواج لم تُختبر قط اعتماداً على أدبيات PubMed"
      ]
    },
    "year": "2026",
    "org": "TEK-UP",
    "team": "Mohamed Raed Bouhali · Ilef Ben Hassen · Melek Bouabid",
    "accent": "#f472b6",
    "github": "https://github.com/mohamedraedbouhali/Tujya",
    "highlights": [
      {
        "num": "9",
        "label": {
          "en": "Public data sources",
          "fr": "Sources de données publiques",
          "es": "Fuentes de datos públicas",
          "de": "Öffentliche Datenquellen",
          "ar": "مصادر بيانات عامة"
        }
      },
      {
        "num": "5",
        "label": {
          "en": "Pipeline stages",
          "fr": "Étapes du pipeline",
          "es": "Etapas del pipeline",
          "de": "Pipeline-Stufen",
          "ar": "مراحل خط المعالجة"
        }
      },
      {
        "num": "SHA-256",
        "label": {
          "en": "Fingerprint on every raw file",
          "fr": "Empreinte de chaque fichier brut",
          "es": "Huella de cada archivo bruto",
          "de": "Fingerabdruck jeder Rohdatei",
          "ar": "بصمة لكل ملف خام"
        }
      },
      {
        "num": "4",
        "label": {
          "en": "Models planned (LightGBM → GNN fusion)",
          "fr": "Modèles prévus (LightGBM → fusion GNN)",
          "es": "Modelos previstos (LightGBM → fusión GNN)",
          "de": "Geplante Modelle (LightGBM → GNN-Fusion)",
          "ar": "نماذج مخطط لها (من LightGBM إلى دمج GNN)"
        }
      }
    ],
    "pipeline": [
      {
        "icon": "fa-cloud-arrow-down",
        "t": {
          "en": "Fetch",
          "fr": "Collecter",
          "es": "Recolectar",
          "de": "Abrufen",
          "ar": "الجلب"
        },
        "d": {
          "en": "Official APIs first, official files second, never HTML scraping — rate-limited, cached and robots.txt-aware.",
          "fr": "API officielles d'abord, fichiers officiels ensuite, jamais de scraping HTML — débit limité, cache et respect de robots.txt.",
          "es": "Primero API oficiales, luego archivos oficiales, nunca scraping HTML: con límite de tasa, caché y respeto a robots.txt.",
          "de": "Zuerst offizielle APIs, dann offizielle Dateien, nie HTML-Scraping — mit Ratenlimit, Cache und robots.txt-Beachtung.",
          "ar": "واجهات API الرسمية أولاً ثم الملفات الرسمية، دون أي كشط لصفحات HTML — مع تحديد المعدّل والتخزين المؤقت واحترام robots.txt."
        }
      },
      {
        "icon": "fa-atom",
        "t": {
          "en": "Resolve",
          "fr": "Résoudre",
          "es": "Resolver",
          "de": "Auflösen",
          "ar": "التوحيد"
        },
        "d": {
          "en": "PubChem resolves drug names and ChEMBL adds InChIKeys, so the same molecule matches across every source.",
          "fr": "PubChem résout les noms de médicaments et ChEMBL ajoute les InChIKey, pour qu'une molécule corresponde d'une source à l'autre.",
          "es": "PubChem resuelve los nombres de fármacos y ChEMBL añade InChIKey, para que una molécula coincida entre fuentes.",
          "de": "PubChem löst Wirkstoffnamen auf und ChEMBL ergänzt InChIKeys, damit dasselbe Molekül quellenübergreifend übereinstimmt.",
          "ar": "يوحّد PubChem أسماء الأدوية ويضيف ChEMBL معرّفات InChIKey كي تتطابق الجزيئة نفسها عبر جميع المصادر."
        }
      },
      {
        "icon": "fa-broom",
        "t": {
          "en": "Clean",
          "fr": "Nettoyer",
          "es": "Limpiar",
          "de": "Bereinigen",
          "ar": "التنظيف"
        },
        "d": {
          "en": "SMILES, drugs, cell lines, pairs and scores validated into Parquet tables ready for modelling.",
          "fr": "SMILES, médicaments, lignées, paires et scores validés dans des tables Parquet prêtes pour la modélisation.",
          "es": "SMILES, fármacos, líneas celulares, pares y puntuaciones validados en tablas Parquet listas para modelar.",
          "de": "SMILES, Wirkstoffe, Zelllinien, Paare und Scores validiert in modellierungsfertigen Parquet-Tabellen.",
          "ar": "التحقق من صيغ SMILES والأدوية وخطوط الخلايا والأزواج والدرجات في جداول Parquet جاهزة للنمذجة."
        }
      },
      {
        "icon": "fa-book-medical",
        "t": {
          "en": "Literature",
          "fr": "Littérature",
          "es": "Literatura",
          "de": "Literatur",
          "ar": "الأدبيات"
        },
        "d": {
          "en": "PubMed queries built from the drug table, enriched with Europe PMC and PubTator mentions.",
          "fr": "Requêtes PubMed construites depuis la table des médicaments, enrichies par Europe PMC et PubTator.",
          "es": "Consultas a PubMed construidas desde la tabla de fármacos, enriquecidas con Europe PMC y PubTator.",
          "de": "PubMed-Abfragen aus der Wirkstofftabelle, angereichert mit Europe-PMC- und PubTator-Erwähnungen.",
          "ar": "استعلامات PubMed مبنية من جدول الأدوية ومُثراة بإشارات Europe PMC وPubTator."
        }
      },
      {
        "icon": "fa-brain",
        "t": {
          "en": "Predict · next",
          "fr": "Prédire · à venir",
          "es": "Predecir · próximo",
          "de": "Vorhersagen · geplant",
          "ar": "التنبؤ · قادم"
        },
        "d": {
          "en": "LightGBM, a DeepSynergy-style MLP, a DeepDDS-style GNN and a literature-fusion model, compared on unseen pairs, drugs and cell lines.",
          "fr": "LightGBM, MLP type DeepSynergy, GNN type DeepDDS et un modèle de fusion avec la littérature, comparés sur des paires, médicaments et lignées inédits.",
          "es": "LightGBM, un MLP tipo DeepSynergy, una GNN tipo DeepDDS y un modelo de fusión con literatura, comparados en pares, fármacos y líneas no vistos.",
          "de": "LightGBM, ein MLP à la DeepSynergy, ein GNN à la DeepDDS und ein Literatur-Fusionsmodell, verglichen auf ungesehenen Paaren, Wirkstoffen und Zelllinien.",
          "ar": "LightGBM وMLP على غرار DeepSynergy وGNN على غرار DeepDDS ونموذج دمج مع الأدبيات، تُقارن على أزواج وأدوية وخطوط خلايا جديدة."
        }
      }
    ]
  },
  "csis": {
    "category": "ai",
    "image": "assets/img/csis.webp",
    "featured": true,
    "stack": [
      "Python",
      "Scikit-Learn",
      "XGBoost",
      "FastAPI",
      "React",
      "TF-IDF (RAG)",
      "Groq LLaMA 3.3",
      "JWT / bcrypt"
    ],
    "featureIcons": [
      "fa-brain",
      "fa-scale-balanced",
      "fa-shield-halved",
      "fa-chart-line"
    ],
    "highlights": [
      {
        "num": "~85%",
        "label": {
          "en": "Risk-classifier accuracy",
          "fr": "Accuracy du classifieur de risque",
          "es": "Exactitud del clasificador de riesgo",
          "de": "Genauigkeit des Risikoklassifikators",
          "ar": "دقة مصنِّف المخاطر"
        }
      },
      {
        "num": "10K",
        "label": {
          "en": "Training records",
          "fr": "Enregistrements",
          "es": "Registros",
          "de": "Datensätze",
          "ar": "سجلات تدريب"
        }
      },
      {
        "num": "1,485+",
        "label": {
          "en": "Law articles",
          "fr": "Articles de loi",
          "es": "Artículos legales",
          "de": "Rechtsartikel",
          "ar": "فصول قانونية"
        }
      },
      {
        "num": "18",
        "label": {
          "en": "Behavioral features",
          "fr": "Caractéristiques",
          "es": "Características",
          "de": "Merkmale",
          "ar": "خصائص سلوكية"
        }
      },
      {
        "num": "21",
        "label": {
          "en": "Crime categories predicted",
          "fr": "Catégories de crimes prédites",
          "es": "Categorías de delito predichas",
          "de": "Vorhergesagte Deliktkategorien",
          "ar": "فئة جريمة متوقَّعة"
        }
      }
    ],
    "title": {
      "en": "CSIS — Criminal Study Intelligent System",
      "fr": "CSIS — Criminal Study Intelligent System",
      "es": "CSIS — Criminal Study Intelligent System",
      "de": "CSIS — Criminal Study Intelligent System",
      "ar": "CSIS — النظام الذكي لدراسة الجريمة"
    },
    "tagline": {
      "en": "AI risk assessment & legal intelligence for Tunisian justice",
      "fr": "Évaluation des risques par IA & intelligence juridique pour la justice tunisienne",
      "es": "Evaluación de riesgos con IA e inteligencia legal para la justicia tunecina",
      "de": "KI-Risikobewertung & juristische Intelligenz für die tunesische Justiz",
      "ar": "تقييم المخاطر بالذكاء الاصطناعي وذكاء قانوني لخدمة العدالة التونسية"
    },
    "overview": {
      "en": "CSIS is an AI-powered risk assessment and legal intelligence platform built for Tunisian law enforcement and legal researchers. At its core, an XGBoost engine predicts criminal behavior risk and the likely crime type by correlating socio-demographic, family, psychological, and economic profile data across 18 behavioral features, trained on a 10,000-record dataset. Alongside it, a Retrieval-Augmented Generation (RAG) pipeline — built with TF-IDF retrieval over 1,485+ Tunisian law articles and powered by Groq LLaMA 3.3 — answers natural-language legal questions with precise, cited references. The whole system is served through a secure FastAPI REST backend with JWT/bcrypt authentication and a React interactive dashboard, delivering real-time risk diagnostics and cited legal answers in one unified workspace.",
      "fr": "CSIS est une plateforme d'évaluation des risques et d'intelligence juridique dopée à l'IA, conçue pour les forces de l'ordre et les chercheurs juridiques tunisiens. En son cœur, un moteur XGBoost prédit le risque de comportement criminel et le type de crime probable en corrélant des données de profil socio-démographiques, familiales, psychologiques et économiques réparties sur 18 caractéristiques comportementales, entraîné sur un jeu de données de 10 000 enregistrements. À ses côtés, un pipeline de génération augmentée par récupération (RAG) — bâti sur une recherche TF-IDF parcourant plus de 1 485 articles du droit tunisien et propulsé par Groq LLaMA 3.3 — répond en langage naturel aux questions juridiques avec des références précises et citées. L'ensemble est servi via un backend REST FastAPI sécurisé (authentification JWT/bcrypt) et un tableau de bord interactif React, offrant des diagnostics de risque en temps réel et des réponses juridiques sourcées dans un espace de travail unifié.",
      "es": "CSIS es una plataforma de evaluación de riesgos e inteligencia legal impulsada por IA, creada para las fuerzas del orden y los investigadores jurídicos de Túnez. En su núcleo, un motor XGBoost predice el riesgo de comportamiento criminal y el tipo de delito probable correlacionando datos de perfil sociodemográficos, familiares, psicológicos y económicos a lo largo de 18 características conductuales, entrenado sobre un conjunto de datos de 10 000 registros. Junto a él, un pipeline de generación aumentada por recuperación (RAG) —construido con recuperación TF-IDF sobre más de 1.485 artículos del derecho tunecino y potenciado por Groq LLaMA 3.3— responde preguntas jurídicas en lenguaje natural con referencias precisas y citadas. Todo el sistema se sirve a través de un backend REST FastAPI seguro (autenticación JWT/bcrypt) y un panel interactivo en React, ofreciendo diagnósticos de riesgo en tiempo real y respuestas legales con fuentes en un único espacio de trabajo.",
      "de": "CSIS ist eine KI-gestützte Plattform für Risikobewertung und juristische Intelligenz, entwickelt für tunesische Strafverfolgungsbehörden und Rechtsforscher. Im Kern sagt eine XGBoost-Engine das Risiko kriminellen Verhaltens und den wahrscheinlichen Deliktstyp voraus, indem sie sozio-demografische, familiäre, psychologische und wirtschaftliche Profildaten über 18 Verhaltensmerkmale korreliert — trainiert auf einem Datensatz mit 10.000 Einträgen. Ergänzend beantwortet eine Retrieval-Augmented-Generation-Pipeline (RAG) — aufgebaut auf TF-IDF-Retrieval über mehr als 1.485 tunesische Rechtsartikel und angetrieben von Groq LLaMA 3.3 — natürlichsprachliche Rechtsfragen mit präzisen, zitierten Quellen. Das gesamte System wird über ein sicheres FastAPI-REST-Backend (JWT/bcrypt-Authentifizierung) und ein interaktives React-Dashboard bereitgestellt und liefert Risikodiagnosen in Echtzeit sowie belegte juristische Antworten in einem einheitlichen Arbeitsbereich.",
      "ar": "CSIS منصة لتقييم المخاطر والذكاء القانوني مدعومة بالذكاء الاصطناعي، مصمَّمة لأجهزة إنفاذ القانون والباحثين القانونيين في تونس. في جوهرها، يتنبأ محرك XGBoost بمخاطر السلوك الإجرامي ونوع الجريمة المحتمل من خلال ربط بيانات الملف الاجتماعي والديموغرافي والعائلي والنفسي والاقتصادي عبر 18 خاصية سلوكية، مُدرَّبًا على مجموعة بيانات من 10٬000 سجل. وإلى جانبه، يجيب خط معالجة قائم على التوليد المعزَّز بالاسترجاع (RAG) — مبني على استرجاع TF-IDF عبر أكثر من 1٬485 فصلاً من القانون التونسي ومدعوم بـ Groq LLaMA 3.3 — عن الأسئلة القانونية باللغة الطبيعية بمراجع دقيقة وموثَّقة. ويُقدَّم النظام بأكمله عبر واجهة خلفية REST من FastAPI آمنة (مصادقة JWT/bcrypt) ولوحة تحكم تفاعلية بتقنية React، ليوفّر تشخيصات مخاطر لحظية وإجابات قانونية موثَّقة في مساحة عمل موحّدة."
    },
    "features": {
      "en": [
        "Predicts criminal-behavior risk and likely crime type with an XGBoost model trained on 18 socio-behavioral features",
        "RAG legal chatbot answers natural-language questions over 1,485+ Tunisian law articles with cited sources",
        "Secure FastAPI REST backend with JWT and bcrypt authentication",
        "Interactive React dashboard to run diagnostics and review past predictions"
      ],
      "fr": [
        "Prédit le risque de comportement criminel et le type de crime probable via un modèle XGBoost entraîné sur 18 caractéristiques socio-comportementales",
        "Un chatbot juridique RAG répond en langage naturel à partir de plus de 1 485 articles du droit tunisien avec sources citées",
        "Backend REST FastAPI sécurisé avec authentification JWT et bcrypt",
        "Tableau de bord React interactif pour lancer des diagnostics et consulter les prédictions passées"
      ],
      "es": [
        "Predice el riesgo de comportamiento criminal y el tipo de delito probable con un modelo XGBoost entrenado en 18 características socioconductuales",
        "Un chatbot legal RAG responde en lenguaje natural sobre más de 1.485 artículos del derecho tunecino con fuentes citadas",
        "Backend REST FastAPI seguro con autenticación JWT y bcrypt",
        "Panel React interactivo para ejecutar diagnósticos y revisar predicciones anteriores"
      ],
      "de": [
        "Prognostiziert das Risiko kriminellen Verhaltens und den wahrscheinlichen Deliktstyp mit einem XGBoost-Modell, trainiert auf 18 sozio-behavioralen Merkmalen",
        "Ein RAG-Rechts-Chatbot beantwortet natürlichsprachliche Fragen über mehr als 1.485 tunesische Rechtsartikel mit zitierten Quellen",
        "Sicheres FastAPI-REST-Backend mit JWT- und bcrypt-Authentifizierung",
        "Interaktives React-Dashboard für Diagnosen und die Durchsicht früherer Vorhersagen"
      ],
      "ar": [
        "يتنبأ بمخاطر السلوك الإجرامي ونوع الجريمة المحتمل عبر نموذج XGBoost مُدرَّب على 18 خاصية اجتماعية وسلوكية",
        "روبوت محادثة قانوني بتقنية RAG يجيب باللغة الطبيعية استناداً إلى أكثر من 1٬485 فصلاً من القانون التونسي مع ذكر المصادر",
        "واجهة خلفية REST من FastAPI آمنة مع مصادقة JWT وbcrypt",
        "لوحة تحكم تفاعلية بتقنية React لإجراء التشخيصات ومراجعة التنبؤات السابقة"
      ]
    },
    "accent": "#60a5fa",
    "github": "https://github.com/mohamedraedbouhali/CSIS-VERSION-FINALE",
    "video": "https://video-seven-self.vercel.app",
    "pipeline": [
      {
        "icon": "fa-id-card",
        "t": {
          "en": "Profile",
          "fr": "Profil",
          "es": "Perfil",
          "de": "Profil",
          "ar": "الملف"
        },
        "d": {
          "en": "An 18-field socio-behavioural profile, validated with Pydantic at the API boundary.",
          "fr": "Un profil socio-comportemental de 18 champs, validé par Pydantic à l'entrée de l'API.",
          "es": "Un perfil socio-conductual de 18 campos, validado con Pydantic en la entrada de la API.",
          "de": "Ein sozio-behaviorales Profil mit 18 Feldern, an der API-Grenze mit Pydantic validiert.",
          "ar": "ملف اجتماعي سلوكي من 18 حقلاً يُتحقَّق منه عبر Pydantic عند مدخل الواجهة البرمجية."
        }
      },
      {
        "icon": "fa-gauge-high",
        "t": {
          "en": "Score risk",
          "fr": "Évaluer le risque",
          "es": "Puntuar el riesgo",
          "de": "Risiko bewerten",
          "ar": "تقييم الخطر"
        },
        "d": {
          "en": "A binary XGBoost risk model (~85% accuracy) and a 21-class crime-type model, served in real time.",
          "fr": "Un modèle XGBoost binaire de risque (~85 % d'accuracy) et un modèle de type de crime à 21 classes, servis en temps réel.",
          "es": "Un modelo XGBoost binario de riesgo (~85 % de exactitud) y un modelo de tipo de delito de 21 clases, servidos en tiempo real.",
          "de": "Ein binäres XGBoost-Risikomodell (~85 % Genauigkeit) und ein 21-Klassen-Deliktmodell, in Echtzeit bereitgestellt.",
          "ar": "نموذج XGBoost ثنائي للخطر (دقة ~85%) ونموذج لنوع الجريمة بـ21 فئة، يعملان في الوقت الفعلي."
        }
      },
      {
        "icon": "fa-scale-balanced",
        "t": {
          "en": "Retrieve the law",
          "fr": "Rechercher la loi",
          "es": "Buscar la ley",
          "de": "Recht abrufen",
          "ar": "استرجاع النصوص"
        },
        "d": {
          "en": "TF-IDF bigram retrieval over 1,485+ Tunisian law-article chunks, top-k by cosine similarity.",
          "fr": "Recherche TF-IDF à bigrammes sur plus de 1 485 fragments d'articles de loi tunisiens, top-k par similarité cosinus.",
          "es": "Recuperación TF-IDF con bigramas sobre más de 1.485 fragmentos de artículos de ley tunecinos, top-k por similitud coseno.",
          "de": "TF-IDF-Bigramm-Retrieval über 1.485+ Abschnitte tunesischer Gesetzesartikel, Top-k per Kosinus-Ähnlichkeit.",
          "ar": "استرجاع TF-IDF بالثنائيات عبر أكثر من 1485 مقطعاً من مواد القانون التونسي، واختيار الأقرب بتشابه جيب التمام."
        }
      },
      {
        "icon": "fa-comments",
        "t": {
          "en": "Answer",
          "fr": "Répondre",
          "es": "Responder",
          "de": "Antworten",
          "ar": "الإجابة"
        },
        "d": {
          "en": "Groq LLaMA 3.3 writes a cited answer, with Gemini Flash and Claude Haiku as fallbacks.",
          "fr": "Groq LLaMA 3.3 rédige une réponse sourcée, avec Gemini Flash et Claude Haiku en secours.",
          "es": "Groq LLaMA 3.3 redacta una respuesta citada, con Gemini Flash y Claude Haiku como respaldo.",
          "de": "Groq LLaMA 3.3 schreibt eine belegte Antwort, mit Gemini Flash und Claude Haiku als Fallback.",
          "ar": "يكتب Groq LLaMA 3.3 إجابة موثّقة، مع Gemini Flash وClaude Haiku كبدائل احتياطية."
        }
      }
    ],
    "status": "done"
  },
  "vigorterra": {
    "category": "ai",
    "image": "assets/img/vigorterra.webp",
    "featured": false,
    "stack": [
      "Python",
      "Scikit-Learn",
      "XGBoost",
      "FastAPI",
      "React",
      "MLflow",
      "Docker",
      "Pandas"
    ],
    "featureIcons": [
      "fa-seedling",
      "fa-bug-slash",
      "fa-chart-simple",
      "fa-boxes-stacked"
    ],
    "highlights": [
      {
        "num": "R² 0.952",
        "label": {
          "en": "Yield model (stacking ensemble)",
          "fr": "Modèle de rendement (stacking)",
          "es": "Modelo de rendimiento (stacking)",
          "de": "Ertragsmodell (Stacking-Ensemble)",
          "ar": "نموذج المردود (تجميع مكدّس)"
        }
      },
      {
        "num": "0.30",
        "label": {
          "en": "RMSE in tonnes per hectare",
          "fr": "RMSE en tonnes par hectare",
          "es": "RMSE en toneladas por hectárea",
          "de": "RMSE in Tonnen pro Hektar",
          "ar": "RMSE بالطن لكل هكتار"
        }
      },
      {
        "num": "3",
        "label": {
          "en": "Prediction services",
          "fr": "Services de prédiction",
          "es": "Servicios de predicción",
          "de": "Prognosedienste",
          "ar": "خدمات تنبؤية"
        }
      },
      {
        "num": "4",
        "label": {
          "en": "Data sources (INM, FAOSTAT, Agridata, Open-Meteo)",
          "fr": "Sources de données (INM, FAOSTAT, Agridata, Open-Meteo)",
          "es": "Fuentes de datos (INM, FAOSTAT, Agridata, Open-Meteo)",
          "de": "Datenquellen (INM, FAOSTAT, Agridata, Open-Meteo)",
          "ar": "مصادر بيانات (INM وFAOSTAT وAgridata وOpen-Meteo)"
        }
      }
    ],
    "title": "VigorTerra",
    "tagline": {
      "en": "Precision-agriculture ML for yield, disease & productivity",
      "fr": "ML d'agriculture de précision pour rendement, maladies & productivité",
      "es": "ML de agricultura de precisión para rendimiento, enfermedades y productividad",
      "de": "Precision-Agriculture-ML für Ertrag, Krankheiten & Produktivität",
      "ar": "تعلّم آلي للزراعة الدقيقة: الإنتاج والأمراض والإنتاجية"
    },
    "overview": {
      "en": "VigorTerra is an end-to-end precision-agriculture platform that helps Tunisian farmers predict crop yield, disease risk, and land productivity before committing a season's work. Its Machine Learning engine — built with Scikit-Learn and XGBoost — correlates soil, climate, and historical agricultural data drawn from authoritative sources such as INM, FAOSTAT, and Open-Meteo to deliver three intelligent services: yield forecasting, disease-risk assessment, and land-productivity classification. Models are tracked and versioned with MLflow, containerized with Docker, and exposed through a FastAPI REST backend, while a React dashboard turns raw agronomic data into real-time, actionable diagnostics for every plot of land.",
      "fr": "VigorTerra est une plateforme d'agriculture de précision de bout en bout qui aide les agriculteurs tunisiens à prédire le rendement des cultures, le risque de maladies et la productivité des terres avant d'engager le travail d'une saison. Son moteur de Machine Learning — bâti avec Scikit-Learn et XGBoost — corrèle des données de sol, de climat et des données agricoles historiques issues de sources de référence telles que l'INM, la FAOSTAT et Open-Meteo pour offrir trois services intelligents : prévision du rendement, évaluation du risque de maladies et classification de la productivité des terres. Les modèles sont suivis et versionnés avec MLflow, conteneurisés avec Docker et exposés via un backend REST FastAPI, tandis qu'un tableau de bord React transforme les données agronomiques brutes en diagnostics exploitables en temps réel pour chaque parcelle.",
      "es": "VigorTerra es una plataforma de agricultura de precisión de extremo a extremo que ayuda a los agricultores tunecinos a predecir el rendimiento de los cultivos, el riesgo de enfermedades y la productividad de la tierra antes de comprometer el trabajo de toda una temporada. Su motor de Machine Learning —construido con Scikit-Learn y XGBoost— correlaciona datos de suelo, clima e información agrícola histórica procedente de fuentes de referencia como INM, FAOSTAT y Open-Meteo para ofrecer tres servicios inteligentes: predicción de rendimiento, evaluación de riesgo de enfermedades y clasificación de productividad de la tierra. Los modelos se rastrean y versionan con MLflow, se contenedorizan con Docker y se exponen mediante un backend REST FastAPI, mientras que un panel en React convierte los datos agronómicos en bruto en diagnósticos accionables en tiempo real para cada parcela.",
      "de": "VigorTerra ist eine durchgängige Precision-Agriculture-Plattform, die tunesischen Landwirten hilft, Ernteertrag, Krankheitsrisiko und Bodenproduktivität vorherzusagen, bevor sie die Arbeit einer ganzen Saison investieren. Ihre Machine-Learning-Engine — entwickelt mit Scikit-Learn und XGBoost — korreliert Boden-, Klima- und historische Agrardaten aus maßgeblichen Quellen wie INM, FAOSTAT und Open-Meteo und liefert drei intelligente Dienste: Ertragsprognose, Krankheitsrisikobewertung und Klassifizierung der Bodenproduktivität. Die Modelle werden mit MLflow nachverfolgt und versioniert, mit Docker containerisiert und über ein FastAPI-REST-Backend bereitgestellt, während ein React-Dashboard rohe Agrardaten in umsetzbare Echtzeit-Diagnosen für jede einzelne Parzelle verwandelt.",
      "ar": "VigorTerra منصة متكاملة للزراعة الدقيقة تساعد المزارعين التونسيين على التنبؤ بإنتاجية المحاصيل ومخاطر الأمراض وإنتاجية الأرض قبل استثمار عمل موسم كامل. يقوم محرك التعلم الآلي فيها — المبني على Scikit-Learn وXGBoost — بربط بيانات التربة والمناخ والبيانات الزراعية التاريخية المستمدة من مصادر موثوقة مثل INM وFAOSTAT وOpen-Meteo لتقديم ثلاث خدمات ذكية: توقع الإنتاج، وتقييم مخاطر الأمراض، وتصنيف إنتاجية الأرض. تُتابَع النماذج وتُدار إصداراتها عبر MLflow، وتُحزَّم بواسطة Docker، وتُتاح عبر واجهة خلفية REST من FastAPI، بينما تحوّل لوحة تحكم بتقنية React البيانات الزراعية الخام إلى تشخيصات لحظية قابلة للتنفيذ لكل قطعة أرض."
    },
    "features": {
      "en": [
        "🌾 Crop-yield forecasting from soil, climate and historical agricultural data",
        "🦠 Disease-risk assessment to protect harvests early",
        "📊 Land-productivity classification for smarter planning",
        "MLflow tracking, Docker packaging and a FastAPI + React delivery layer"
      ],
      "fr": [
        "🌾 Prévision du rendement à partir des données de sol, de climat et agricoles historiques",
        "🦠 Évaluation du risque de maladies pour protéger les récoltes en amont",
        "📊 Classification de la productivité des terres pour une planification plus intelligente",
        "Suivi MLflow, conteneurisation Docker et couche de diffusion FastAPI + React"
      ],
      "es": [
        "🌾 Predicción del rendimiento a partir de datos de suelo, clima e históricos agrícolas",
        "🦠 Evaluación del riesgo de enfermedades para proteger las cosechas a tiempo",
        "📊 Clasificación de la productividad de la tierra para una planificación más inteligente",
        "Seguimiento con MLflow, empaquetado con Docker y capa de entrega FastAPI + React"
      ],
      "de": [
        "🌾 Ertragsprognose aus Boden-, Klima- und historischen Agrardaten",
        "🦠 Krankheitsrisikobewertung zum frühzeitigen Schutz der Ernte",
        "📊 Klassifizierung der Bodenproduktivität für klügere Planung",
        "MLflow-Tracking, Docker-Packaging und eine FastAPI-+-React-Bereitstellungsschicht"
      ],
      "ar": [
        "🌾 توقع الإنتاج من بيانات التربة والمناخ والبيانات الزراعية التاريخية",
        "🦠 تقييم مخاطر الأمراض لحماية المحاصيل مبكراً",
        "📊 تصنيف إنتاجية الأرض لتخطيط أذكى",
        "تتبع عبر MLflow وتحزيم بواسطة Docker وطبقة تقديم FastAPI + React"
      ]
    },
    "accent": "#4ade80",
    "github": "https://github.com/mohamedraedbouhali/VigorTerra",
    "demo": "https://vigor-terra-mu.vercel.app/login",
    "pipeline": [
      {
        "icon": "fa-cloud-sun-rain",
        "t": {
          "en": "Ingest",
          "fr": "Ingérer",
          "es": "Ingerir",
          "de": "Erfassen",
          "ar": "الاستيعاب"
        },
        "d": {
          "en": "Climate logs (INM 1990–2024), FAOSTAT benchmarks, Agridata statistics and live Open-Meteo telemetry.",
          "fr": "Relevés climatiques (INM 1990–2024), références FAOSTAT, statistiques Agridata et télémétrie Open-Meteo en direct.",
          "es": "Registros climáticos (INM 1990–2024), referencias FAOSTAT, estadísticas de Agridata y telemetría en vivo de Open-Meteo.",
          "de": "Klimadaten (INM 1990–2024), FAOSTAT-Benchmarks, Agridata-Statistiken und Live-Telemetrie von Open-Meteo.",
          "ar": "سجلات مناخية (INM من 1990 إلى 2024) ومعايير FAOSTAT وإحصاءات Agridata وقياسات Open-Meteo الحية."
        }
      },
      {
        "icon": "fa-flask",
        "t": {
          "en": "Engineer features",
          "fr": "Construire les variables",
          "es": "Diseñar variables",
          "de": "Features entwickeln",
          "ar": "هندسة الخصائص"
        },
        "d": {
          "en": "KNN imputation, IQR outlier removal, scaling and one-hot encoding over climate, soil (pH, NPK) and operational data.",
          "fr": "Imputation KNN, suppression des valeurs aberrantes (IQR), mise à l'échelle et encodage one-hot sur données climatiques, pédologiques (pH, NPK) et opérationnelles.",
          "es": "Imputación KNN, eliminación de atípicos (IQR), escalado y codificación one-hot sobre datos climáticos, de suelo (pH, NPK) y operativos.",
          "de": "KNN-Imputation, IQR-Ausreißerentfernung, Skalierung und One-Hot-Encoding für Klima-, Boden- (pH, NPK) und Betriebsdaten.",
          "ar": "تعويض القيم بـKNN، وإزالة القيم الشاذة بـIQR، والتقييس والترميز الأحادي لبيانات المناخ والتربة (pH وNPK) والتشغيل."
        }
      },
      {
        "icon": "fa-layer-group",
        "t": {
          "en": "Train & compare",
          "fr": "Entraîner & comparer",
          "es": "Entrenar y comparar",
          "de": "Trainieren & vergleichen",
          "ar": "التدريب والمقارنة"
        },
        "d": {
          "en": "Random Forest (R² 0.42, overfit) vs Gradient Boosting (0.951) vs a Ridge-stacked ensemble (0.952), with 5-fold CV.",
          "fr": "Random Forest (R² 0,42, surapprentissage) vs Gradient Boosting (0,951) vs ensemble empilé Ridge (0,952), validation croisée à 5 plis.",
          "es": "Random Forest (R² 0,42, sobreajuste) vs Gradient Boosting (0,951) vs ensamble apilado con Ridge (0,952), con validación cruzada de 5 pliegues.",
          "de": "Random Forest (R² 0,42, überangepasst) vs. Gradient Boosting (0,951) vs. Ridge-Stacking-Ensemble (0,952), 5-fache Kreuzvalidierung.",
          "ar": "Random Forest (R² 0.42، فرط تكيّف) مقابل Gradient Boosting (0.951) مقابل تجميع مكدّس بـRidge (0.952)، مع تحقق متقاطع خماسي."
        }
      },
      {
        "icon": "fa-rocket",
        "t": {
          "en": "Serve",
          "fr": "Servir",
          "es": "Servir",
          "de": "Bereitstellen",
          "ar": "النشر"
        },
        "d": {
          "en": "MLflow-versioned models in Docker, exposed through FastAPI to a React dashboard.",
          "fr": "Modèles versionnés avec MLflow dans Docker, exposés via FastAPI à un tableau de bord React.",
          "es": "Modelos versionados con MLflow en Docker, expuestos mediante FastAPI a un panel React.",
          "de": "Mit MLflow versionierte Modelle in Docker, über FastAPI an ein React-Dashboard angebunden.",
          "ar": "نماذج بإصدارات MLflow داخل Docker، تُتاح عبر FastAPI للوحة تحكم React."
        }
      }
    ],
    "status": "done"
  },
  "laourine": {
    "category": "web",
    "image": "assets/img/laourine.webp",
    "featured": false,
    "stack": [
      "Python",
      "Django",
      "PostgreSQL",
      "React"
    ],
    "featureIcons": [
      "fa-truck-fast",
      "fa-route",
      "fa-gauge-high"
    ],
    "title": {
      "en": "Laourine Logistique — Plateforme Digitale",
      "fr": "Laourine Logistique — Plateforme Digitale",
      "es": "Laourine Logistique — Plataforma Digital",
      "de": "Laourine Logistique — Digitale Plattform",
      "ar": "Laourine Logistique — منصة رقمية"
    },
    "tagline": {
      "en": "Digital logistics for shipment tracking & delivery operations",
      "fr": "Logistique digitale pour le suivi des expéditions et les livraisons",
      "es": "Logística digital para seguimiento de envíos y entregas",
      "de": "Digitale Logistik für Sendungsverfolgung & Lieferabläufe",
      "ar": "لوجستيات رقمية لتتبع الشحنات وعمليات التسليم"
    },
    "overview": {
      "en": "Laourine Logistique is a digital platform that brings shipment tracking, operations coordination, and delivery workflow management into one place. It gives logistics teams real-time visibility over the full delivery lifecycle, streamlining how orders move from dispatch to arrival.",
      "fr": "Laourine Logistique est une plateforme digitale qui réunit le suivi des expéditions, la coordination des opérations et la gestion des flux de livraison en un seul endroit. Elle offre aux équipes logistiques une visibilité en temps réel sur tout le cycle de livraison, du départ à l'arrivée.",
      "es": "Laourine Logistique es una plataforma digital que reúne el seguimiento de envíos, la coordinación de operaciones y la gestión del flujo de entregas en un solo lugar. Ofrece a los equipos de logística visibilidad en tiempo real sobre todo el ciclo de entrega, desde el despacho hasta la llegada.",
      "de": "Laourine Logistique ist eine digitale Plattform, die Sendungsverfolgung, operative Koordination und die Verwaltung von Lieferabläufen an einem Ort vereint. Sie gibt Logistikteams Echtzeit-Einblick in den gesamten Lieferzyklus – vom Versand bis zur Ankunft.",
      "ar": "Laourine Logistique منصة رقمية تجمع تتبع الشحنات وتنسيق العمليات وإدارة سير عمليات التسليم في مكان واحد. توفّر لفِرق اللوجستيات رؤية لحظية على دورة التسليم الكاملة، من الإرسال حتى الوصول."
    },
    "features": {
      "en": [
        "Real-time shipment tracking across the full delivery lifecycle",
        "Operations coordination with streamlined delivery workflows",
        "Centralized dashboard for orders, drivers and status"
      ],
      "fr": [
        "Suivi des expéditions en temps réel sur tout le cycle de livraison",
        "Coordination des opérations avec des flux de livraison optimisés",
        "Tableau de bord centralisé pour les commandes, les livreurs et les statuts"
      ],
      "es": [
        "Seguimiento de envíos en tiempo real durante todo el ciclo de entrega",
        "Coordinación de operaciones con flujos de entrega optimizados",
        "Panel centralizado para pedidos, repartidores y estados"
      ],
      "de": [
        "Echtzeit-Sendungsverfolgung über den gesamten Lieferzyklus",
        "Operative Koordination mit optimierten Lieferabläufen",
        "Zentrales Dashboard für Bestellungen, Fahrer und Status"
      ],
      "ar": [
        "تتبع الشحنات لحظياً على مدار دورة التسليم الكاملة",
        "تنسيق العمليات مع سير عمل تسليم مُحسَّن",
        "لوحة تحكم مركزية للطلبات والسائقين والحالات"
      ]
    },
    "accent": "#fb923c",
    "github": "https://github.com/mohamedraedbouhali/Lourine-Logistics",
    "demo": "https://lourine-logistics.vercel.app",
    "status": "done"
  },
  "progress": {
    "category": "web",
    "image": "assets/img/progress.webp",
    "featured": false,
    "stack": [
      "Python",
      "Django",
      "React",
      "JavaScript"
    ],
    "featureIcons": [
      "fa-bullseye",
      "fa-users-gear",
      "fa-chart-pie"
    ],
    "title": "Progress Opportunities",
    "tagline": {
      "en": "Business management for opportunity tracking & workflows",
      "fr": "Gestion d'entreprise pour le suivi des opportunités et les workflows",
      "es": "Gestión empresarial para seguimiento de oportunidades y flujos",
      "de": "Business-Management für Opportunity-Tracking & Workflows",
      "ar": "إدارة أعمال لتتبع الفرص وسير العمل"
    },
    "overview": {
      "en": "Progress Opportunities is a business management platform built around opportunity tracking, structured workflows, and clear operational visibility. It centralizes user management and day-to-day operations so teams can follow every opportunity and act on it with confidence.",
      "fr": "Progress Opportunities est une plateforme de gestion d'entreprise conçue autour du suivi des opportunités, de workflows structurés et d'une visibilité opérationnelle claire. Elle centralise la gestion des utilisateurs et les opérations quotidiennes pour suivre chaque opportunité et agir en toute confiance.",
      "es": "Progress Opportunities es una plataforma de gestión empresarial construida en torno al seguimiento de oportunidades, flujos de trabajo estructurados y una visibilidad operativa clara. Centraliza la gestión de usuarios y las operaciones diarias para que los equipos sigan cada oportunidad y actúen con confianza.",
      "de": "Progress Opportunities ist eine Business-Management-Plattform rund um Opportunity-Tracking, strukturierte Workflows und klare operative Transparenz. Sie bündelt Benutzerverwaltung und Tagesgeschäft, damit Teams jede Chance verfolgen und sicher handeln können.",
      "ar": "Progress Opportunities منصة لإدارة الأعمال مبنية حول تتبع الفرص وسير العمل المنظّم ووضوح العمليات. تجمع إدارة المستخدمين والعمليات اليومية في مكان واحد لتتمكّن الفِرق من متابعة كل فرصة والتصرّف بثقة."
    },
    "features": {
      "en": [
        "Opportunity tracking with structured, repeatable workflows",
        "User management with role-based operational visibility",
        "Dashboards that surface business performance at a glance"
      ],
      "fr": [
        "Suivi des opportunités avec des workflows structurés et reproductibles",
        "Gestion des utilisateurs avec une visibilité opérationnelle par rôle",
        "Des tableaux de bord qui révèlent la performance en un coup d'œil"
      ],
      "es": [
        "Seguimiento de oportunidades con flujos estructurados y repetibles",
        "Gestión de usuarios con visibilidad operativa basada en roles",
        "Paneles que muestran el rendimiento del negocio de un vistazo"
      ],
      "de": [
        "Opportunity-Tracking mit strukturierten, wiederholbaren Workflows",
        "Benutzerverwaltung mit rollenbasierter operativer Transparenz",
        "Dashboards, die die Geschäftsleistung auf einen Blick zeigen"
      ],
      "ar": [
        "تتبع الفرص عبر سير عمل منظّم وقابل للتكرار",
        "إدارة المستخدمين مع وضوح تشغيلي حسب الدور",
        "لوحات تحكم تُظهر أداء العمل بلمحة واحدة"
      ]
    },
    "year": "2025",
    "org": "Progress Engineering",
    "accent": "#38bdf8",
    "github": "https://github.com/mohamedraedbouhali/-Opportunity-Management-Platform",
    "highlights": [
      {
        "num": "4",
        "label": {
          "en": "Roles: HR, Admin, Tech, Finance",
          "fr": "Rôles : RH, Admin, Tech, Finance",
          "es": "Roles: RR. HH., Admin, Técnico, Finanzas",
          "de": "Rollen: HR, Admin, Tech, Finanzen",
          "ar": "أدوار: الموارد البشرية، المسؤول، التقني، المالي"
        }
      },
      {
        "num": "3",
        "label": {
          "en": "Approval stages",
          "fr": "Étapes d'approbation",
          "es": "Etapas de aprobación",
          "de": "Genehmigungsstufen",
          "ar": "مراحل موافقة"
        }
      },
      {
        "num": "100%",
        "label": {
          "en": "Actions visible to the admin",
          "fr": "Actions visibles par l'admin",
          "es": "Acciones visibles para el admin",
          "de": "Aktionen für den Admin sichtbar",
          "ar": "من العمليات مرئية للمسؤول"
        }
      }
    ],
    "pipeline": [
      {
        "icon": "fa-user-tie",
        "t": {
          "en": "Propose",
          "fr": "Proposer",
          "es": "Proponer",
          "de": "Vorschlagen",
          "ar": "الاقتراح"
        },
        "d": {
          "en": "HR picks an opportunity and submits a structured project proposal.",
          "fr": "Les RH choisissent une opportunité et soumettent une proposition de projet structurée.",
          "es": "RR. HH. elige una oportunidad y envía una propuesta de proyecto estructurada.",
          "de": "HR wählt eine Opportunity und reicht einen strukturierten Projektvorschlag ein.",
          "ar": "يختار فريق الموارد البشرية فرصة ويقدّم مقترح مشروع منظّماً."
        }
      },
      {
        "icon": "fa-user-shield",
        "t": {
          "en": "Review",
          "fr": "Valider",
          "es": "Revisar",
          "de": "Prüfen",
          "ar": "المراجعة"
        },
        "d": {
          "en": "The admin approves or denies — HR is notified either way.",
          "fr": "L'administrateur approuve ou refuse — les RH sont notifiées dans les deux cas.",
          "es": "El administrador aprueba o rechaza; RR. HH. recibe la notificación en ambos casos.",
          "de": "Der Admin genehmigt oder lehnt ab — HR wird in jedem Fall benachrichtigt.",
          "ar": "يوافق المسؤول أو يرفض، ويُبلَّغ فريق الموارد البشرية في الحالتين."
        }
      },
      {
        "icon": "fa-people-arrows",
        "t": {
          "en": "Evaluate",
          "fr": "Évaluer",
          "es": "Evaluar",
          "de": "Bewerten",
          "ar": "التقييم"
        },
        "d": {
          "en": "Approved proposals go to the Tech and Finance teams for independent decisions.",
          "fr": "Les propositions validées partent vers les équipes Tech et Finance pour des décisions indépendantes.",
          "es": "Las propuestas aprobadas pasan a los equipos Técnico y Financiero para decisiones independientes.",
          "de": "Genehmigte Vorschläge gehen zur unabhängigen Entscheidung an Tech- und Finanzteam.",
          "ar": "تنتقل المقترحات المعتمدة إلى الفريقين التقني والمالي لاتخاذ قرارات مستقلة."
        }
      },
      {
        "icon": "fa-chart-line",
        "t": {
          "en": "Track",
          "fr": "Suivre",
          "es": "Seguir",
          "de": "Verfolgen",
          "ar": "المتابعة"
        },
        "d": {
          "en": "Every action and status change stays visible on the admin dashboard.",
          "fr": "Chaque action et changement de statut reste visible sur le tableau de bord admin.",
          "es": "Cada acción y cambio de estado queda visible en el panel de administración.",
          "de": "Jede Aktion und Statusänderung bleibt im Admin-Dashboard sichtbar.",
          "ar": "تبقى كل عملية وكل تغيير في الحالة مرئية على لوحة تحكم المسؤول."
        }
      }
    ],
    "status": "done"
  },
  "wizard": {
    "category": "web",
    "image": "assets/img/wizard.webp",
    "featured": false,
    "stack": [
      "Python",
      "Django REST Framework",
      "React.js",
      "PostgreSQL",
      "Grok API"
    ],
    "featureIcons": [
      "fa-cart-shopping",
      "fa-wand-magic-sparkles",
      "fa-user-shield",
      "fa-layer-group"
    ],
    "highlights": [
      {
        "num": "4",
        "label": {
          "en": "Site pillars: shop, articles, accounts, games",
          "fr": "Piliers du site : boutique, articles, comptes, jeux",
          "es": "Pilares del sitio: tienda, artículos, cuentas, juegos",
          "de": "Site-Säulen: Shop, Artikel, Konten, Spiele",
          "ar": "ركائز الموقع: متجر، مقالات، حسابات، ألعاب"
        }
      },
      {
        "num": "Grok",
        "label": {
          "en": "AI agent engine",
          "fr": "Moteur de l'agent IA",
          "es": "Motor del agente de IA",
          "de": "KI-Agenten-Engine",
          "ar": "محرك الوكيل الذكي"
        }
      },
      {
        "num": "3",
        "label": {
          "en": "Stack layers (DRF · React · PostgreSQL)",
          "fr": "Couches du stack (DRF · React · PostgreSQL)",
          "es": "Capas del stack (DRF · React · PostgreSQL)",
          "de": "Stack-Ebenen (DRF · React · PostgreSQL)",
          "ar": "طبقات البنية (DRF · React · PostgreSQL)"
        }
      }
    ],
    "title": "Wizard World",
    "tagline": {
      "en": "A full-stack Harry Potter companion with an AI wizard agent",
      "fr": "Un compagnon Harry Potter full-stack avec un agent IA sorcier",
      "es": "Un compañero full-stack de Harry Potter con un agente de IA mago",
      "de": "Ein Full-Stack-Harry-Potter-Begleiter mit KI-Zaubereragent",
      "ar": "رفيق متكامل لعالم هاري بوتر مع وكيل ذكاء اصطناعي ساحر"
    },
    "overview": {
      "en": "Wizard World is a full-stack digital companion and e-commerce platform crafted for Harry Potter fans, blending a magical, custom Hogwarts-themed design with a genuinely rich feature set. The experience brings together a themed online shop, curated articles, secure user sign-in and account creation, and playable in-site games — all wrapped in a polished, immersive interface. At its heart is an AI companion agent powered by the Grok API that lets fans explore the wizarding world through natural conversation. Built on a Django REST Framework backend with a React.js frontend and PostgreSQL storage, the platform pairs a scalable architecture with hardened security and a carefully refined user experience.",
      "fr": "Wizard World est une plateforme full-stack de compagnon numérique et d'e-commerce conçue pour les fans de Harry Potter, mêlant un design magique personnalisé aux couleurs de Poudlard à un ensemble de fonctionnalités véritablement riche. L'expérience réunit une boutique en ligne thématique, des articles éditoriaux, une inscription et une création de compte sécurisées, ainsi que des jeux jouables directement sur le site — le tout dans une interface soignée et immersive. En son cœur, un agent compagnon IA propulsé par l'API Grok permet aux fans d'explorer le monde des sorciers par la conversation naturelle. Bâtie sur un backend Django REST Framework avec un frontend React.js et un stockage PostgreSQL, la plateforme allie une architecture évolutive à une sécurité renforcée et une expérience utilisateur minutieusement peaufinée.",
      "es": "Wizard World es una plataforma full-stack de compañía digital y comercio electrónico creada para los fans de Harry Potter, que combina un diseño mágico personalizado con temática de Hogwarts y un conjunto de funciones realmente rico. La experiencia reúne una tienda online temática, artículos editoriales, inicio de sesión y creación de cuentas seguros, y juegos jugables dentro del sitio, todo ello en una interfaz pulida e inmersiva. En su corazón hay un agente compañero de IA impulsado por la API de Grok que permite a los fans explorar el mundo mágico mediante conversación natural. Construida sobre un backend en Django REST Framework con un frontend en React.js y almacenamiento PostgreSQL, la plataforma combina una arquitectura escalable con seguridad reforzada y una experiencia de usuario cuidadosamente pulida.",
      "de": "Wizard World ist eine Full-Stack-Plattform als digitaler Begleiter und E-Commerce-Angebot für Harry-Potter-Fans, die ein magisches, individuell gestaltetes Hogwarts-Design mit einem wirklich umfangreichen Funktionsumfang verbindet. Die Erfahrung vereint einen thematischen Onlineshop, kuratierte Artikel, sichere Anmeldung und Kontoerstellung sowie spielbare In-Site-Games — alles in einer edlen, immersiven Oberfläche. Im Zentrum steht ein KI-Begleitagent auf Basis der Grok-API, der Fans die Zauberwelt im natürlichen Gespräch erkunden lässt. Aufgebaut auf einem Django-REST-Framework-Backend mit React.js-Frontend und PostgreSQL-Speicher, verbindet die Plattform eine skalierbare Architektur mit gehärteter Sicherheit und einer sorgfältig verfeinerten Benutzererfahrung.",
      "ar": "Wizard World منصة متكاملة (full-stack) للرفقة الرقمية والتجارة الإلكترونية مصمَّمة لعشاق هاري بوتر، تمزج تصميمًا سحريًا مخصصًا مستوحى من هوغوورتس مع مجموعة ثرية حقًا من الميزات. تجمع التجربة بين متجر إلكتروني بطابع خاص، ومقالات منسَّقة، وتسجيل دخول وإنشاء حسابات بشكل آمن، وألعاب قابلة للعب داخل الموقع — وكل ذلك ضمن واجهة أنيقة وغامرة. وفي قلبها وكيل مرافق ذكي مدعوم بواجهة Grok API يتيح للمعجبين استكشاف عالم السحرة عبر محادثة طبيعية. وقد بُنيت المنصة على واجهة خلفية Django REST Framework مع واجهة أمامية React.js وتخزين PostgreSQL، لتجمع بين بنية قابلة للتوسّع وأمان معزَّز وتجربة مستخدم مصقولة بعناية."
    },
    "features": {
      "en": [
        "Themed e-commerce shop with a custom Hogwarts design",
        "AI companion agent powered by the Grok API",
        "Secure sign-in, accounts, articles and in-site games",
        "Django REST Framework + React.js + PostgreSQL architecture"
      ],
      "fr": [
        "Boutique e-commerce thématique au design personnalisé de Poudlard",
        "Agent compagnon IA propulsé par l'API Grok",
        "Connexion sécurisée, comptes, articles et jeux intégrés",
        "Architecture Django REST Framework + React.js + PostgreSQL"
      ],
      "es": [
        "Tienda de comercio electrónico temática con diseño personalizado de Hogwarts",
        "Agente compañero de IA impulsado por la API de Grok",
        "Inicio de sesión seguro, cuentas, artículos y juegos integrados",
        "Arquitectura Django REST Framework + React.js + PostgreSQL"
      ],
      "de": [
        "Thematischer E-Commerce-Shop mit individuellem Hogwarts-Design",
        "KI-Begleitagent auf Basis der Grok-API",
        "Sichere Anmeldung, Konten, Artikel und integrierte Spiele",
        "Architektur mit Django REST Framework + React.js + PostgreSQL"
      ],
      "ar": [
        "متجر إلكتروني بطابع خاص وتصميم مخصص مستوحى من هوغوورتس",
        "وكيل مرافق ذكي مدعوم بواجهة Grok API",
        "تسجيل دخول آمن وحسابات ومقالات وألعاب داخل الموقع",
        "بنية Django REST Framework + React.js + PostgreSQL"
      ]
    },
    "accent": "#c084fc",
    "status": "done"
  },
  "tunisco": {
    "category": "web",
    "image": "assets/img/tunisco.webp",
    "featured": false,
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "MySQL",
      "Fetch API"
    ],
    "featureIcons": [
      "fa-map-location-dot",
      "fa-filter",
      "fa-mobile-screen"
    ],
    "title": "TUNISCO",
    "tagline": {
      "en": "Discover Tunisian establishments with advanced filtering",
      "fr": "Découvrez les établissements tunisiens avec un filtrage avancé",
      "es": "Descubre establecimientos tunecinos con filtrado avanzado",
      "de": "Tunesische Einrichtungen mit erweiterten Filtern entdecken",
      "ar": "اكتشف المؤسسات التونسية مع تصفية متقدمة"
    },
    "overview": {
      "en": "TUNISCO is a comprehensive tourism platform for discovering establishments across Tunisia. With advanced filtering and a clean, responsive interface, it helps travelers find exactly the right place — restaurants, hotels, and attractions — in just a few clicks.",
      "fr": "TUNISCO est une plateforme touristique complète pour découvrir les établissements à travers la Tunisie. Grâce à un filtrage avancé et à une interface épurée et responsive, elle aide les voyageurs à trouver le bon endroit — restaurants, hôtels et attractions — en quelques clics.",
      "es": "TUNISCO es una plataforma turística integral para descubrir establecimientos por toda Túnez. Con filtrado avanzado y una interfaz limpia y responsive, ayuda a los viajeros a encontrar el lugar ideal —restaurantes, hoteles y atracciones— en unos pocos clics.",
      "de": "TUNISCO ist eine umfassende Tourismusplattform zur Entdeckung von Einrichtungen in ganz Tunesien. Mit erweiterten Filtern und einer klaren, responsiven Oberfläche hilft sie Reisenden, in wenigen Klicks genau den richtigen Ort zu finden – Restaurants, Hotels und Attraktionen.",
      "ar": "TUNISCO منصة سياحية متكاملة لاكتشاف المؤسسات في مختلف أنحاء تونس. بفضل التصفية المتقدمة والواجهة الأنيقة والمتجاوبة، تساعد المسافرين على العثور على المكان المناسب — مطاعم وفنادق ومعالم — بنقرات قليلة."
    },
    "features": {
      "en": [
        "Browse and discover establishments across Tunisia",
        "Advanced filtering to find the right place fast",
        "Clean, responsive interface for travelers"
      ],
      "fr": [
        "Parcourez et découvrez les établissements à travers la Tunisie",
        "Filtrage avancé pour trouver le bon endroit rapidement",
        "Interface épurée et responsive pour les voyageurs"
      ],
      "es": [
        "Explora y descubre establecimientos por toda Túnez",
        "Filtrado avanzado para encontrar el lugar ideal rápidamente",
        "Interfaz limpia y responsive para viajeros"
      ],
      "de": [
        "Einrichtungen in ganz Tunesien durchsuchen und entdecken",
        "Erweiterte Filter, um schnell den richtigen Ort zu finden",
        "Klare, responsive Oberfläche für Reisende"
      ],
      "ar": [
        "تصفّح واكتشف المؤسسات في مختلف أنحاء تونس",
        "تصفية متقدمة للعثور على المكان المناسب بسرعة",
        "واجهة أنيقة ومتجاوبة للمسافرين"
      ]
    },
    "accent": "#f87171",
    "github": "https://github.com/mohamedraedbouhali/Tunisco-",
    "highlights": [
      {
        "num": "5",
        "label": {
          "en": "City hubs: Tunis, Sousse, Djerba, Tozeur, Bizerte",
          "fr": "Villes : Tunis, Sousse, Djerba, Tozeur, Bizerte",
          "es": "Ciudades: Túnez, Susa, Yerba, Tozeur, Bizerta",
          "de": "Städte: Tunis, Sousse, Djerba, Tozeur, Bizerte",
          "ar": "مدن: تونس، سوسة، جربة، توزر، بنزرت"
        }
      },
      {
        "num": "0",
        "label": {
          "en": "Overbookings — real-time availability checks",
          "fr": "Surréservation — disponibilités vérifiées en temps réel",
          "es": "Sobreventas: disponibilidad comprobada en tiempo real",
          "de": "Überbuchungen — Verfügbarkeit in Echtzeit geprüft",
          "ar": "حجز زائد — التحقق من التوفر في الوقت الفعلي"
        }
      }
    ],
    "status": "done"
  },
  "mars": {
    "category": "ai",
    "image": "assets/img/mars.webp",
    "featured": false,
    "stack": [
      "Python",
      "NLP",
      "AI"
    ],
    "featureIcons": [
      "fa-comments",
      "fa-lightbulb",
      "fa-gears"
    ],
    "title": {
      "en": "Mars Chatbot",
      "fr": "Chatbot Mars",
      "es": "Chatbot Mars",
      "de": "Mars Chatbot",
      "ar": "روبوت Mars للمحادثة"
    },
    "tagline": {
      "en": "A conversational AI assistant with natural language understanding",
      "fr": "Un assistant IA conversationnel doté de compréhension du langage naturel",
      "es": "Un asistente de IA conversacional con comprensión del lenguaje natural",
      "de": "Ein KI-Chat-Assistent mit Verständnis natürlicher Sprache",
      "ar": "مساعد محادثة ذكي بفهم للّغة الطبيعية"
    },
    "overview": {
      "en": "Mars is an intelligent conversational assistant built on natural language processing. It understands user intent, keeps track of context, and responds naturally — delivering a smooth, human-like chat experience through an extensible NLP pipeline.",
      "fr": "Mars est un assistant conversationnel intelligent basé sur le traitement du langage naturel. Il comprend l'intention de l'utilisateur, garde le fil du contexte et répond naturellement — offrant une expérience de chat fluide et proche de l'humain grâce à un pipeline NLP extensible.",
      "es": "Mars es un asistente conversacional inteligente basado en el procesamiento de lenguaje natural. Comprende la intención del usuario, mantiene el contexto y responde con naturalidad, ofreciendo una experiencia de chat fluida y cercana mediante un pipeline de NLP extensible.",
      "de": "Mars ist ein intelligenter Konversationsassistent auf Basis von Natural Language Processing. Er versteht die Absicht der Nutzer, behält den Kontext im Blick und antwortet natürlich – für ein flüssiges, menschenähnliches Chat-Erlebnis über eine erweiterbare NLP-Pipeline.",
      "ar": "Mars مساعد محادثة ذكي مبني على معالجة اللغة الطبيعية. يفهم نية المستخدم ويحافظ على سياق الحديث ويردّ بشكل طبيعي — ليقدّم تجربة محادثة سلِسة وقريبة من الإنسان عبر خط معالجة لغوية قابل للتوسيع."
    },
    "features": {
      "en": [
        "Natural-language conversation and intent understanding",
        "Context-aware responses for a smooth chat experience",
        "Extensible NLP pipeline"
      ],
      "fr": [
        "Conversation en langage naturel et compréhension de l'intention",
        "Réponses contextuelles pour une expérience de chat fluide",
        "Pipeline NLP extensible"
      ],
      "es": [
        "Conversación en lenguaje natural y comprensión de la intención",
        "Respuestas contextuales para una experiencia de chat fluida",
        "Pipeline de NLP extensible"
      ],
      "de": [
        "Natürlichsprachliche Konversation und Absichtserkennung",
        "Kontextbewusste Antworten für ein flüssiges Chat-Erlebnis",
        "Erweiterbare NLP-Pipeline"
      ],
      "ar": [
        "محادثة باللغة الطبيعية وفهم لنية المستخدم",
        "ردود واعية بالسياق لتجربة محادثة سلِسة",
        "خط معالجة لغوية قابل للتوسيع"
      ]
    },
    "accent": "#fb7185",
    "github": "https://github.com/mohamedraedbouhali/Chat-bot",
    "status": "done"
  },
  "escape": {
    "category": "game",
    "image": "assets/img/escape.webp",
    "featured": false,
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP"
    ],
    "featureIcons": [
      "fa-calendar-check",
      "fa-user-gear",
      "fa-window-restore"
    ],
    "title": "The Room Escape Games",
    "tagline": {
      "en": "Website & booking system for an escape-game business in Tunis",
      "fr": "Site web & système de réservation pour un escape game à Tunis",
      "es": "Sitio web y sistema de reservas para un escape game en Túnez",
      "de": "Website & Buchungssystem für ein Escape-Game in Tunis",
      "ar": "موقع ونظام حجز لنشاط ألعاب الهروب في تونس"
    },
    "overview": {
      "en": "The Room Escape Games is a modern, multi-page website for an escape-game business in Tunis. It pairs a player-facing booking experience with an admin dashboard, making it easy for visitors to reserve a session and for the team to manage the schedule behind the scenes.",
      "fr": "The Room Escape Games est un site web moderne multi-pages pour une entreprise d'escape game à Tunis. Il associe une expérience de réservation côté joueur à un tableau de bord administrateur, permettant aux visiteurs de réserver une session et à l'équipe de gérer le planning en coulisses.",
      "es": "The Room Escape Games es un sitio web moderno de varias páginas para un negocio de escape game en Túnez. Combina una experiencia de reserva para el jugador con un panel de administración, facilitando que los visitantes reserven una sesión y que el equipo gestione la agenda entre bastidores.",
      "de": "The Room Escape Games ist eine moderne, mehrseitige Website für ein Escape-Game-Unternehmen in Tunis. Sie verbindet ein Buchungserlebnis für Spieler mit einem Admin-Dashboard, sodass Besucher einfach eine Session reservieren und das Team den Zeitplan im Hintergrund verwalten kann.",
      "ar": "The Room Escape Games موقع ويب حديث متعدّد الصفحات لنشاط ألعاب الهروب في تونس. يجمع بين تجربة حجز موجّهة للّاعب ولوحة تحكم إدارية، مما يسهّل على الزوّار حجز جلسة وعلى الفريق إدارة الجدول خلف الكواليس."
    },
    "features": {
      "en": [
        "Player-facing booking experience",
        "Admin dashboard to manage sessions and reservations",
        "Modern multi-page design"
      ],
      "fr": [
        "Expérience de réservation côté joueur",
        "Tableau de bord admin pour gérer les sessions et les réservations",
        "Design moderne multi-pages"
      ],
      "es": [
        "Experiencia de reserva para el jugador",
        "Panel de administración para gestionar sesiones y reservas",
        "Diseño moderno de varias páginas"
      ],
      "de": [
        "Buchungserlebnis für Spieler",
        "Admin-Dashboard zur Verwaltung von Sessions und Reservierungen",
        "Modernes mehrseitiges Design"
      ],
      "ar": [
        "تجربة حجز موجّهة للّاعب",
        "لوحة تحكم إدارية لإدارة الجلسات والحجوزات",
        "تصميم حديث متعدّد الصفحات"
      ]
    },
    "accent": "#fbbf24",
    "status": "done"
  },
  "hangman": {
    "category": "game",
    "image": "assets/img/hangman.webp",
    "featured": false,
    "stack": [
      "Java",
      "OOP",
      "CLI"
    ],
    "featureIcons": [
      "fa-gamepad",
      "fa-keyboard",
      "fa-code"
    ],
    "highlights": [
      {
        "num": "1P",
        "label": {
          "en": "Single-player console game",
          "fr": "Jeu solo en console",
          "es": "Juego en consola para un jugador",
          "de": "Einzelspieler-Konsolenspiel",
          "ar": "لعبة طرفية للاعب واحد"
        }
      },
      {
        "num": "OOP",
        "label": {
          "en": "Modular object-oriented design",
          "fr": "Conception POO modulaire",
          "es": "Diseño POO modular",
          "de": "Modulares OOP-Design",
          "ar": "تصميم كائني التوجّه معياري"
        }
      },
      {
        "num": "100%",
        "label": {
          "en": "Runs in the command line",
          "fr": "Fonctionne en ligne de commande",
          "es": "Se ejecuta en la línea de comandos",
          "de": "Läuft in der Kommandozeile",
          "ar": "يعمل بالكامل في سطر الأوامر"
        }
      }
    ],
    "title": {
      "en": "Hangman Game",
      "fr": "Jeu du pendu",
      "es": "Juego del Ahorcado",
      "de": "Galgenmännchen-Spiel",
      "ar": "لعبة الرجل المشنوق"
    },
    "tagline": {
      "en": "Console-based Hangman built in clean object-oriented Java",
      "fr": "Jeu du pendu en console conçu en Java orienté objet",
      "es": "Ahorcado en consola construido en Java orientado a objetos",
      "de": "Konsolen-Galgenmännchen in sauberem objektorientiertem Java",
      "ar": "لعبة الرجل المشنوق عبر الطرفية بلغة Java كائنية التوجّه"
    },
    "overview": {
      "en": "A single-player, console-based implementation of the classic Hangman word-guessing game, written in Java with a clean object-oriented design. The game runs entirely in the command-line interface and implements the full gameplay loop — random word selection, letter-by-letter guessing, and a live view of the player's progress and remaining attempts. Robust input validation, careful game-state tracking, and thorough error handling keep the experience reliable and forgiving of invalid input, while the OOP structure keeps the logic modular and easy to extend.",
      "fr": "Une implémentation solo en mode console du jeu classique du pendu, écrite en Java avec une conception orientée objet soignée. Le jeu s'exécute entièrement dans l'interface en ligne de commande et met en œuvre la boucle de jeu complète — sélection aléatoire du mot, devinette lettre par lettre et affichage en direct de la progression du joueur et des tentatives restantes. Une validation robuste des entrées, un suivi rigoureux de l'état du jeu et une gestion complète des erreurs rendent l'expérience fiable et tolérante face aux saisies invalides, tandis que la structure POO garde la logique modulaire et facile à étendre.",
      "es": "Una implementación para un jugador, basada en consola, del clásico juego del ahorcado, escrita en Java con un diseño orientado a objetos limpio. El juego se ejecuta por completo en la interfaz de línea de comandos e implementa el ciclo de juego completo: selección aleatoria de palabra, adivinanza letra por letra y una vista en vivo del progreso del jugador y los intentos restantes. Una validación robusta de entradas, un seguimiento cuidadoso del estado del juego y un manejo exhaustivo de errores mantienen la experiencia fiable y tolerante ante entradas no válidas, mientras que la estructura POO mantiene la lógica modular y fácil de ampliar.",
      "de": "Eine konsolenbasierte Einzelspieler-Umsetzung des klassischen Galgenmännchen-Spiels, geschrieben in Java mit einem sauberen objektorientierten Design. Das Spiel läuft vollständig in der Kommandozeile und implementiert die gesamte Spielschleife — zufällige Wortauswahl, buchstabenweises Raten und eine Live-Anzeige des Spielfortschritts sowie der verbleibenden Versuche. Robuste Eingabevalidierung, sorgfältige Verfolgung des Spielzustands und gründliche Fehlerbehandlung machen das Spiel zuverlässig und nachsichtig gegenüber ungültigen Eingaben, während die OOP-Struktur die Logik modular und leicht erweiterbar hält.",
      "ar": "تنفيذ للاعب واحد يعمل عبر الطرفية (console) للعبة الرجل المشنوق الكلاسيكية لتخمين الكلمات، مكتوب بلغة Java بتصميم كائني التوجّه نظيف. تعمل اللعبة بالكامل ضمن واجهة سطر الأوامر وتنفّذ حلقة اللعب الكاملة — اختيار عشوائي للكلمة، والتخمين حرفًا حرفًا، وعرض حيّ لتقدّم اللاعب والمحاولات المتبقية. ويضمن التحقق القوي من المدخلات والتتبع الدقيق لحالة اللعبة والمعالجة الشاملة للأخطاء تجربةً موثوقة ومتسامحة مع المدخلات غير الصالحة، بينما يحافظ الهيكل الكائني التوجّه على منطق البرنامج معياريًا وسهل التوسيع."
    },
    "features": {
      "en": [
        "Full gameplay loop with random word selection",
        "Robust input validation and game-state tracking",
        "Thorough error handling in a modular OOP design"
      ],
      "fr": [
        "Boucle de jeu complète avec sélection aléatoire du mot",
        "Validation robuste des entrées et suivi de l'état du jeu",
        "Gestion complète des erreurs dans une conception POO modulaire"
      ],
      "es": [
        "Ciclo de juego completo con selección aleatoria de palabras",
        "Validación robusta de entradas y seguimiento del estado del juego",
        "Manejo exhaustivo de errores en un diseño POO modular"
      ],
      "de": [
        "Vollständige Spielschleife mit zufälliger Wortauswahl",
        "Robuste Eingabevalidierung und Verfolgung des Spielzustands",
        "Gründliche Fehlerbehandlung in modularem OOP-Design"
      ],
      "ar": [
        "حلقة لعب كاملة مع اختيار عشوائي للكلمة",
        "تحقق قوي من المدخلات وتتبع لحالة اللعبة",
        "معالجة شاملة للأخطاء ضمن تصميم كائني التوجّه معياري"
      ]
    },
    "accent": "#a3e635",
    "github": "https://github.com/mohamedraedbouhali/Hangman-Game",
    "status": "done"
  }
};
