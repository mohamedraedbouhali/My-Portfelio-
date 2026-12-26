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
    "image": "assets/img/tujya-scan.webp",
    "featured": true,
    "status": "done",
    "gallery": [
      "assets/img/tujya-scan.webp",
      "assets/img/tujya-chat.webp",
      "assets/img/tujya-tox.webp",
      "assets/img/tujya-monitoring.webp"
    ],
    "stack": [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Qdrant",
      "LangGraph",
      "MCP",
      "Ollama (qwen2.5:3b, bge-m3)",
      "YOLO11s",
      "EfficientNetV2-S",
      "ONNX Runtime",
      "RapidOCR",
      "LightGBM / RDKit",
      "MLflow",
      "DVC",
      "Prefect",
      "PySpark",
      "Docker Compose",
      "Prometheus / Grafana",
      "GitHub Actions"
    ],
    "featureIcons": [
      "fa-camera",
      "fa-code-compare",
      "fa-comments",
      "fa-shield-halved",
      "fa-chart-line"
    ],
    "title": {
      "en": "Tujya — Pill Vision & Cited Drug Intelligence",
      "fr": "Tujya — Vision des comprimés & intelligence médicamenteuse sourcée",
      "es": "Tujya — Visión de comprimidos e inteligencia farmacológica citada",
      "de": "Tujya — Tabletten-Vision & belegte Wirkstoff-Intelligenz",
      "ar": "Tujya — رؤية حاسوبية للأقراص وذكاء دوائي موثَّق"
    },
    "tagline": {
      "en": "Scan a pill, check its interactions, ask an assistant that always cites its sources",
      "fr": "Scanner un comprimé, vérifier ses interactions, interroger un assistant qui cite toujours ses sources",
      "es": "Escanear un comprimido, comprobar sus interacciones y preguntar a un asistente que siempre cita sus fuentes",
      "de": "Eine Tablette scannen, ihre Wechselwirkungen prüfen, einen Assistenten fragen, der stets seine Quellen nennt",
      "ar": "امسح قرصاً دوائياً، وتحقّق من تفاعلاته، واسأل مساعداً يستشهد دائماً بمصادره"
    },
    "overview": {
      "en": "Before producing a new medicine or supplement, a lab has to check how its active ingredients interact, how toxic its molecules are, and whether its pill could be confused with a product already on the market. That information is scattered across interaction databases, official drug labels, the scientific literature and pill image catalogues. Tujya brings it together in one decision-support tool for the R&D and quality teams of manufacturing sites. A photo of a pill is passed through a YOLO11s detector and an EfficientNetV2-S classifier served in ONNX, which return the five closest products among 380 with their confidence; a photo of a box is read by OCR instead. The ingredients found are checked against DDInter 2.0, predicted on twelve Tox21 in vitro assays, and discussed by a LangGraph agent — six tools, also exposed over MCP — that answers from openFDA labels, PubMed abstracts and DDInter with numbered citations. Safety rules live in code: the assistant never gives a dose, never calls a combination safe, and every sentence it keeps is backed by a source. The whole lifecycle is automated, with DVC data, an MLflow model registry, Prefect schedules, drift alerts in Prometheus and Grafana, and Docker Compose and GitHub Actions to ship it.",
      "fr": "Avant de produire un nouveau médicament ou complément, un laboratoire doit vérifier comment ses principes actifs interagissent, quelle est la toxicité de ses molécules, et si son comprimé risque d'être confondu avec un produit déjà commercialisé. Ces informations sont dispersées entre bases d'interactions, notices officielles, littérature scientifique et catalogues de photos de comprimés. Tujya les réunit dans un outil d'aide à la décision destiné aux équipes R&D et qualité des sites de production. Une photo de comprimé passe par un détecteur YOLO11s puis un classifieur EfficientNetV2-S servis en ONNX, qui renvoient les cinq produits les plus proches parmi 380 avec leur confiance ; une photo de boîte est lue par OCR. Les principes actifs identifiés sont confrontés à DDInter 2.0, prédits sur douze tests in vitro Tox21, et commentés par un agent LangGraph — six outils, également exposés via MCP — qui répond à partir des notices openFDA, des résumés PubMed et de DDInter avec des citations numérotées. Les règles de sûreté sont dans le code : l'assistant ne donne jamais de dose, ne dit jamais qu'une association est sûre, et chaque phrase conservée s'appuie sur une source. Tout le cycle de vie est automatisé : données versionnées avec DVC, registre de modèles MLflow, ordonnancement Prefect, alertes de dérive dans Prometheus et Grafana, livraison par Docker Compose et GitHub Actions.",
      "es": "Antes de producir un nuevo medicamento o complemento, un laboratorio debe comprobar cómo interactúan sus principios activos, cuán tóxicas son sus moléculas y si su comprimido podría confundirse con un producto ya comercializado. Esa información está dispersa entre bases de interacciones, prospectos oficiales, literatura científica y catálogos de fotos de comprimidos. Tujya la reúne en una herramienta de apoyo a la decisión para los equipos de I+D y calidad de las plantas de fabricación. Una foto de un comprimido pasa por un detector YOLO11s y un clasificador EfficientNetV2-S servidos en ONNX, que devuelven los cinco productos más próximos entre 380 con su confianza; una foto de una caja se lee por OCR. Los principios activos encontrados se contrastan con DDInter 2.0, se predicen en doce ensayos in vitro Tox21 y los comenta un agente LangGraph —seis herramientas, también expuestas por MCP— que responde a partir de prospectos openFDA, resúmenes de PubMed y DDInter con citas numeradas. Las reglas de seguridad están en el código: el asistente nunca da una dosis, nunca dice que una combinación sea segura y cada frase que conserva se apoya en una fuente. Todo el ciclo de vida está automatizado: datos versionados con DVC, registro de modelos en MLflow, planificación con Prefect, alertas de deriva en Prometheus y Grafana, y entrega con Docker Compose y GitHub Actions.",
      "de": "Bevor ein Labor ein neues Medikament oder Nahrungsergänzungsmittel produziert, muss es prüfen, wie seine Wirkstoffe zusammenwirken, wie toxisch seine Moleküle sind und ob seine Tablette mit einem bereits vermarkteten Produkt verwechselt werden könnte. Diese Informationen liegen verstreut in Interaktionsdatenbanken, amtlichen Beipackzetteln, der Fachliteratur und Bildkatalogen von Tabletten. Tujya führt sie in einem Entscheidungshilfe-Werkzeug für die F&E- und Qualitätsteams von Produktionsstandorten zusammen. Das Foto einer Tablette durchläuft einen YOLO11s-Detektor und einen EfficientNetV2-S-Klassifikator, beide in ONNX bereitgestellt, die die fünf ähnlichsten Produkte aus 380 samt Konfidenz zurückgeben; das Foto einer Schachtel wird stattdessen per OCR gelesen. Die gefundenen Wirkstoffe werden mit DDInter 2.0 abgeglichen, auf zwölf Tox21-In-vitro-Assays vorhergesagt und von einem LangGraph-Agenten kommentiert — sechs Werkzeuge, auch über MCP bereitgestellt —, der aus openFDA-Beipackzetteln, PubMed-Abstracts und DDInter mit nummerierten Zitaten antwortet. Die Sicherheitsregeln stehen im Code: Der Assistent nennt nie eine Dosis, erklärt nie eine Kombination für sicher, und jeder Satz, der bleibt, stützt sich auf eine Quelle. Der gesamte Lebenszyklus ist automatisiert: Daten mit DVC versioniert, Modellregistry in MLflow, Zeitpläne mit Prefect, Drift-Alarme in Prometheus und Grafana, Auslieferung über Docker Compose und GitHub Actions.",
      "ar": "قبل إنتاج دواء أو مكمّل غذائي جديد، على المختبر أن يتحقق من كيفية تفاعل موادّه الفعّالة، ومن سُمّية جزيئاته، ومما إذا كان قرصه قد يُخلط بمنتج موجود في السوق. وهذه المعلومات مبعثرة بين قواعد بيانات التفاعلات والنشرات الرسمية والأدبيات العلمية وفهارس صور الأقراص. يجمعها Tujya في أداة واحدة لدعم القرار موجَّهة لفرق البحث والتطوير والجودة في مواقع التصنيع. فصورة القرص تمرّ عبر كاشف YOLO11s ثم مصنِّف EfficientNetV2-S يعملان بصيغة ONNX، ليعيدا أقرب خمسة منتجات من أصل 380 مع درجة الثقة؛ أما صورة العلبة فتُقرأ بالتعرّف الضوئي على الحروف. وتُقارَن المواد الفعّالة المكتشفة بقاعدة DDInter 2.0، ويُتنبَّأ بسلوكها في اثني عشر اختباراً مخبرياً من Tox21، ويعلّق عليها وكيل مبني على LangGraph — ست أدوات متاحة أيضاً عبر MCP — يجيب اعتماداً على نشرات openFDA وملخّصات PubMed وDDInter مع استشهادات مرقَّمة. وقواعد السلامة مكتوبة في الشيفرة: فالمساعد لا يذكر جرعة أبداً، ولا يصف تركيبة بأنها آمنة، وكل جملة يُبقيها مستندة إلى مصدر. أما دورة الحياة فمؤتمتة بالكامل: بيانات موثّقة الإصدارات بـDVC، وسجل نماذج في MLflow، وجدولة بـPrefect، وتنبيهات انحراف في Prometheus وGrafana، وتسليم عبر Docker Compose وGitHub Actions."
    },
    "features": {
      "en": [
        "A pill photo matched against 380 marketed products — YOLO11s detection, then an EfficientNetV2-S top-5 with its confidence",
        "Interactions between active ingredients and their severity, read from DDInter 2.0, plus toxicity on twelve Tox21 in vitro assays",
        "A cited RAG assistant over openFDA labels, PubMed and DDInter: a LangGraph agent with six tools, also served over MCP",
        "Safety enforced in code — never a dose, never “safe”, every sentence checked against its source",
        "Full MLOps lifecycle: DVC data, MLflow registry, ONNX serving, Prefect flows, drift alerts in Prometheus and Grafana"
      ],
      "fr": [
        "Photo de comprimé confrontée à 380 produits commercialisés : détection YOLO11s, puis top-5 EfficientNetV2-S avec sa confiance",
        "Interactions entre principes actifs et leur gravité issues de DDInter 2.0, et toxicité sur douze tests in vitro Tox21",
        "Assistant RAG sourcé sur les notices openFDA, PubMed et DDInter : agent LangGraph à six outils, également exposé via MCP",
        "Sûreté imposée par le code : jamais de dose, jamais « sûr », chaque phrase vérifiée face à sa source",
        "Cycle MLOps complet : données DVC, registre MLflow, service ONNX, flux Prefect, alertes de dérive dans Prometheus et Grafana"
      ],
      "es": [
        "Foto de un comprimido contrastada con 380 productos comercializados: detección YOLO11s y top-5 de EfficientNetV2-S con su confianza",
        "Interacciones entre principios activos y su gravedad desde DDInter 2.0, y toxicidad en doce ensayos in vitro Tox21",
        "Asistente RAG con fuentes sobre prospectos openFDA, PubMed y DDInter: agente LangGraph de seis herramientas, también por MCP",
        "Seguridad impuesta en el código: nunca una dosis, nunca «seguro», cada frase verificada frente a su fuente",
        "Ciclo MLOps completo: datos con DVC, registro MLflow, servicio ONNX, flujos Prefect, alertas de deriva en Prometheus y Grafana"
      ],
      "de": [
        "Tablettenfoto gegen 380 vermarktete Produkte geprüft: YOLO11s-Erkennung, dann EfficientNetV2-S-Top-5 mit Konfidenz",
        "Wechselwirkungen der Wirkstoffe und ihre Schwere aus DDInter 2.0, dazu Toxizität in zwölf Tox21-In-vitro-Assays",
        "Belegter RAG-Assistent über openFDA-Beipackzettel, PubMed und DDInter: LangGraph-Agent mit sechs Werkzeugen, auch über MCP",
        "Sicherheit im Code erzwungen: nie eine Dosis, nie „sicher“, jeder Satz gegen seine Quelle geprüft",
        "Vollständiger MLOps-Zyklus: DVC-Daten, MLflow-Registry, ONNX-Serving, Prefect-Flows, Drift-Alarme in Prometheus und Grafana"
      ],
      "ar": [
        "صورة قرص تُقارَن بـ380 منتجاً مسوَّقاً: كشف بـYOLO11s ثم أفضل خمسة ترشيحات من EfficientNetV2-S مع درجة الثقة",
        "تفاعلات المواد الفعّالة ودرجة خطورتها من DDInter 2.0، إضافةً إلى السُّمّية في اثني عشر اختباراً مخبرياً من Tox21",
        "مساعد RAG موثَّق المصادر على نشرات openFDA وPubMed وDDInter: وكيل LangGraph بست أدوات متاحة أيضاً عبر MCP",
        "سلامة مفروضة في الشيفرة: لا جرعة أبداً، ولا وصف بأنه «آمن»، وكل جملة يُتحقَّق منها أمام مصدرها",
        "دورة MLOps كاملة: بيانات بـDVC وسجل MLflow وخدمة ONNX وتدفّقات Prefect وتنبيهات انحراف في Prometheus وGrafana"
      ]
    },
    "year": "2026",
    "org": "TEK-UP",
    "team": "Mohamed Raed Bouhali · Ilef Ben Hassen · Melek Bouabid",
    "accent": "#f472b6",
    "github": "https://github.com/mohamedraedbouhali/Tujiya-version-final-or",
    "highlights": [
      {
        "num": "380",
        "label": {
          "en": "Pill products recognised",
          "fr": "Produits de comprimés reconnus",
          "es": "Productos de comprimidos reconocidos",
          "de": "Erkannte Tablettenprodukte",
          "ar": "منتج دوائي يُتعرَّف عليه"
        }
      },
      {
        "num": "90.9%",
        "label": {
          "en": "Top-1 accuracy (98.4% top-5)",
          "fr": "Exactitude top-1 (98,4 % top-5)",
          "es": "Exactitud top-1 (98,4 % top-5)",
          "de": "Top-1-Genauigkeit (98,4 % Top-5)",
          "ar": "دقة الترشيح الأول (98.4% لأفضل خمسة)"
        }
      },
      {
        "num": "95%",
        "label": {
          "en": "Cited sentences backed by their source",
          "fr": "Phrases citées appuyées par leur source",
          "es": "Frases citadas respaldadas por su fuente",
          "de": "Zitierte Sätze durch ihre Quelle gedeckt",
          "ar": "جملة موثَّقة مدعومة بمصدرها"
        }
      },
      {
        "num": "4.9 s",
        "label": {
          "en": "Median cited answer, local 3B model",
          "fr": "Réponse sourcée médiane, modèle 3B local",
          "es": "Respuesta citada mediana, modelo 3B local",
          "de": "Mediane belegte Antwort, lokales 3B-Modell",
          "ar": "الزمن الوسيط لإجابة موثَّقة بنموذج محلي 3B"
        }
      }
    ],
    "pipeline": [
      {
        "icon": "fa-camera",
        "t": {
          "en": "Scan",
          "fr": "Scanner",
          "es": "Escanear",
          "de": "Scannen",
          "ar": "المسح"
        },
        "d": {
          "en": "A photo or webcam frame goes through YOLO11s, then EfficientNetV2-S names the pill among 380 products; a medicine box is read by RapidOCR instead.",
          "fr": "Une photo ou une image webcam passe par YOLO11s, puis EfficientNetV2-S nomme le comprimé parmi 380 produits ; une boîte de médicament est lue par RapidOCR.",
          "es": "Una foto o imagen de webcam pasa por YOLO11s y EfficientNetV2-S nombra el comprimido entre 380 productos; una caja de medicamento la lee RapidOCR.",
          "de": "Ein Foto oder Webcam-Bild läuft durch YOLO11s, dann benennt EfficientNetV2-S die Tablette unter 380 Produkten; eine Medikamentenschachtel liest RapidOCR.",
          "ar": "تمرّ الصورة أو لقطة الكاميرا عبر YOLO11s، ثم يسمّي EfficientNetV2-S القرص من بين 380 منتجاً؛ أما علبة الدواء فيقرؤها RapidOCR."
        }
      },
      {
        "icon": "fa-code-compare",
        "t": {
          "en": "Check",
          "fr": "Vérifier",
          "es": "Comprobar",
          "de": "Prüfen",
          "ar": "التحقّق"
        },
        "d": {
          "en": "The active ingredients found are matched against DDInter 2.0 for known interactions and their severity, and scored on twelve Tox21 assays.",
          "fr": "Les principes actifs trouvés sont confrontés à DDInter 2.0 pour les interactions connues et leur gravité, et évalués sur douze tests Tox21.",
          "es": "Los principios activos encontrados se contrastan con DDInter 2.0 para interacciones conocidas y su gravedad, y se puntúan en doce ensayos Tox21.",
          "de": "Die gefundenen Wirkstoffe werden mit DDInter 2.0 auf bekannte Wechselwirkungen und deren Schwere abgeglichen und auf zwölf Tox21-Assays bewertet.",
          "ar": "تُقارَن المواد الفعّالة المكتشفة بـDDInter 2.0 لمعرفة التفاعلات المعروفة ودرجة خطورتها، وتُقيَّم على اثني عشر اختباراً من Tox21."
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
          "en": "Hybrid BM25 + bge-m3 search with query rewriting over openFDA labels, PubMed and DDInter in Qdrant, filtered by ingredient; the five best passages are kept.",
          "fr": "Recherche hybride BM25 + bge-m3 avec réécriture de requête sur les notices openFDA, PubMed et DDInter dans Qdrant, filtrée par principe actif ; cinq passages retenus.",
          "es": "Búsqueda híbrida BM25 + bge-m3 con reescritura de consulta sobre prospectos openFDA, PubMed y DDInter en Qdrant, filtrada por principio activo; se quedan cinco pasajes.",
          "de": "Hybride BM25-+-bge-m3-Suche mit Query-Rewriting über openFDA-Beipackzettel, PubMed und DDInter in Qdrant, nach Wirkstoff gefiltert; fünf Passagen bleiben.",
          "ar": "بحث هجين بـBM25 وbge-m3 مع إعادة صياغة الاستعلام عبر نشرات openFDA وPubMed وDDInter في Qdrant، مُرشَّحاً بالمادة الفعّالة؛ ويُحتفظ بأفضل خمسة مقاطع."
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
          "en": "A LangGraph agent with six tools — the same six served over MCP — answers with a local qwen2.5:3b, citing numbered sources.",
          "fr": "Un agent LangGraph à six outils — les mêmes six exposés via MCP — répond avec un qwen2.5:3b local, en citant des sources numérotées.",
          "es": "Un agente LangGraph con seis herramientas —las mismas expuestas por MCP— responde con un qwen2.5:3b local, citando fuentes numeradas.",
          "de": "Ein LangGraph-Agent mit sechs Werkzeugen — dieselben sechs über MCP — antwortet mit einem lokalen qwen2.5:3b und nennt nummerierte Quellen.",
          "ar": "وكيل LangGraph بست أدوات — هي نفسها المتاحة عبر MCP — يجيب بنموذج qwen2.5:3b محلي، مستشهداً بمصادر مرقَّمة."
        }
      },
      {
        "icon": "fa-shield-halved",
        "t": {
          "en": "Guard & watch",
          "fr": "Protéger & surveiller",
          "es": "Proteger y vigilar",
          "de": "Schützen & überwachen",
          "ar": "الحماية والمراقبة"
        },
        "d": {
          "en": "A safety node strips doses and “safe” claims and checks every citation, while Prometheus, Grafana and Prefect watch latency, confidence and data drift.",
          "fr": "Un nœud de sûreté retire les doses et les mentions « sûr » et vérifie chaque citation, tandis que Prometheus, Grafana et Prefect surveillent latence, confiance et dérive des données.",
          "es": "Un nodo de seguridad elimina dosis y afirmaciones de «seguro» y verifica cada cita, mientras Prometheus, Grafana y Prefect vigilan latencia, confianza y deriva de datos.",
          "de": "Ein Sicherheitsknoten entfernt Dosen und „sicher“-Aussagen und prüft jede Quellenangabe, während Prometheus, Grafana und Prefect Latenz, Konfidenz und Daten-Drift überwachen.",
          "ar": "تحذف عقدة السلامة الجرعات وعبارات «آمن» وتتحقق من كل استشهاد، بينما تراقب Prometheus وGrafana وPrefect زمن الاستجابة والثقة وانحراف البيانات."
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
    "status": "done",
    "year": "2026"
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
    "demo": "https://vigor-terra-mu.vercel.app",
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
    "status": "done",
    "year": "2026"
  },
  "laourine": {
    "category": "web",
    "image": "assets/img/laourine.webp",
    "featured": false,
    "stack": [
      "PHP",
      "Symfony",
      "Doctrine ORM",
      "Twig",
      "MariaDB",
      "HTML / CSS / JS"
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
      "en": "Laourine Logistique is a transport and logistics agency operating across Tunisia. This platform is its digital front: a Symfony application where missions, clients and journeys are created, followed and kept in one place instead of being spread over phone calls and spreadsheets. Doctrine entities model the business — mission, client, journey — Twig templates render the screens, and everything is stored in MariaDB. Teams and clients can follow the state of a delivery as it moves, and the agency plans and coordinates its flows from a single, centralised view.",
      "fr": "Laourine Logistique est une agence de transport et de services logistiques opérant dans toute la Tunisie. Cette plateforme en est la vitrine numérique : une application Symfony où les missions, les clients et les trajets sont créés, suivis et réunis au même endroit plutôt que dispersés entre appels et tableurs. Des entités Doctrine modélisent le métier — mission, client, trajet —, des gabarits Twig rendent les écrans, et tout est stocké dans MariaDB. Les équipes et les clients suivent l'état d'une livraison au fil de son avancement, et l'agence planifie et coordonne ses flux depuis une vue centralisée.",
      "es": "Laourine Logistique es una agencia de transporte y servicios logísticos que opera en toda Túnez. Esta plataforma es su escaparate digital: una aplicación Symfony donde las misiones, los clientes y los trayectos se crean, se siguen y se reúnen en un solo lugar en vez de dispersarse entre llamadas y hojas de cálculo. Entidades Doctrine modelan el negocio —misión, cliente, trayecto—, plantillas Twig dibujan las pantallas y todo se guarda en MariaDB. Equipos y clientes siguen el estado de una entrega a medida que avanza, y la agencia planifica y coordina sus flujos desde una vista centralizada.",
      "de": "Laourine Logistique ist eine Transport- und Logistikagentur, die in ganz Tunesien tätig ist. Diese Plattform ist ihr digitales Gesicht: eine Symfony-Anwendung, in der Aufträge, Kunden und Fahrten angelegt, verfolgt und an einem Ort gebündelt werden, statt sich über Telefonate und Tabellen zu verteilen. Doctrine-Entitäten bilden das Geschäft ab — Auftrag, Kunde, Fahrt —, Twig-Templates rendern die Masken, und alles liegt in MariaDB. Teams und Kunden verfolgen den Stand einer Lieferung, während sie unterwegs ist, und die Agentur plant und koordiniert ihre Abläufe aus einer zentralen Ansicht.",
      "ar": "‏Laourine Logistique وكالة نقل وخدمات لوجستية تعمل في أنحاء تونس. وهذه المنصة واجهتها الرقمية: تطبيق Symfony تُنشأ فيه المهام والعملاء والرحلات وتُتابَع وتُجمع في مكان واحد بدل تشتّتها بين المكالمات وجداول البيانات. وتمثّل كياناتُ Doctrine نشاطَ الوكالة — المهمة والعميل والرحلة — وتعرض قوالب Twig الشاشات، ويُخزَّن كل شيء في MariaDB. وتتابع الفرق والعملاء حالة التسليم أثناء تقدّمه، وتخطّط الوكالة لتدفّقاتها وتنسّقها من عرض مركزي واحد."
    },
    "features": {
      "en": [
        "Missions, clients and journeys modelled as Doctrine entities and managed in one place",
        "Follow the state of a transport mission through its whole lifecycle",
        "Centralised view for planning and coordinating deliveries across the country",
        "Symfony and Twig application on MariaDB, with Doctrine migrations for the schema"
      ],
      "fr": [
        "Missions, clients et trajets modélisés en entités Doctrine et gérés au même endroit",
        "Suivi de l'état d'une mission de transport tout au long de son cycle de vie",
        "Vue centralisée pour planifier et coordonner les livraisons dans tout le pays",
        "Application Symfony et Twig sur MariaDB, avec migrations Doctrine pour le schéma"
      ],
      "es": [
        "Misiones, clientes y trayectos modelados como entidades Doctrine y gestionados en un solo lugar",
        "Seguimiento del estado de una misión de transporte durante todo su ciclo de vida",
        "Vista centralizada para planificar y coordinar las entregas en todo el país",
        "Aplicación Symfony y Twig sobre MariaDB, con migraciones Doctrine para el esquema"
      ],
      "de": [
        "Aufträge, Kunden und Fahrten als Doctrine-Entitäten modelliert und an einem Ort verwaltet",
        "Den Stand eines Transportauftrags über seinen gesamten Lebenszyklus verfolgen",
        "Zentrale Ansicht zur Planung und Koordination der Lieferungen im ganzen Land",
        "Symfony-und-Twig-Anwendung auf MariaDB, mit Doctrine-Migrationen für das Schema"
      ],
      "ar": [
        "المهام والعملاء والرحلات ممثَّلة ككيانات Doctrine وتُدار في مكان واحد",
        "متابعة حالة مهمة النقل على امتداد دورة حياتها",
        "عرض مركزي لتخطيط عمليات التسليم وتنسيقها في أنحاء البلاد",
        "تطبيق Symfony وTwig فوق MariaDB مع ترحيلات Doctrine لبنية قاعدة البيانات"
      ]
    },
    "accent": "#fb923c",
    "github": "https://github.com/mohamedraedbouhali/Lourine-Logistics",
    "demo": "https://lourine-logistics.vercel.app",
    "status": "done",
    "year": "2026"
  },
  "progress": {
    "category": "web",
    "image": "assets/img/progress.webp",
    "featured": false,
    "stack": [
      "PHP",
      "Symfony",
      "Doctrine ORM",
      "Twig",
      "MariaDB",
      "HTML / CSS / JS"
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
      "en": "The Opportunity Management Platform was built for web-development companies to move a project opportunity through a governed approval pipeline instead of scattered e-mails. It connects four roles: an HR manager browses the available opportunities, fills in a structured proposal form and submits it; the admin approves or denies it, and the HR manager is notified either way; once approved, the admin forwards the proposal to the technical and financial teams, which each return their own approval or denial. Throughout, the admin keeps full visibility over every action, response and status change. It is a Symfony application — Doctrine entities for users, opportunities, forms and decisions, Twig templates for each role's screens — on a MariaDB database.",
      "fr": "La plateforme de gestion des opportunités a été conçue pour les sociétés de développement web, afin de faire passer une opportunité de projet par un circuit d'approbation gouverné plutôt que par des e-mails dispersés. Elle relie quatre rôles : un responsable RH parcourt les opportunités disponibles, remplit un formulaire de proposition structuré et le soumet ; l'administrateur l'approuve ou la refuse, et le responsable RH est notifié dans les deux cas ; une fois approuvée, l'administrateur transmet la proposition aux équipes technique et financière, qui rendent chacune leur avis. Tout au long du parcours, l'administrateur garde une visibilité complète sur chaque action, réponse et changement de statut. C'est une application Symfony — entités Doctrine pour les utilisateurs, opportunités, formulaires et décisions, gabarits Twig pour les écrans de chaque rôle — sur une base MariaDB.",
      "es": "La plataforma de gestión de oportunidades se creó para empresas de desarrollo web, para que una oportunidad de proyecto recorra un circuito de aprobación gobernado en lugar de correos dispersos. Conecta cuatro roles: un responsable de RR. HH. explora las oportunidades disponibles, rellena un formulario de propuesta estructurado y lo envía; el administrador lo aprueba o lo deniega, y el responsable recibe aviso en ambos casos; una vez aprobado, el administrador reenvía la propuesta a los equipos técnico y financiero, que responden cada uno con su decisión. Durante todo el proceso, el administrador mantiene visibilidad total sobre cada acción, respuesta y cambio de estado. Es una aplicación Symfony —entidades Doctrine para usuarios, oportunidades, formularios y decisiones, plantillas Twig para las pantallas de cada rol— sobre una base MariaDB.",
      "de": "Die Opportunity-Management-Plattform entstand für Webentwicklungsfirmen, damit eine Projektchance einen geregelten Freigabeweg durchläuft statt verstreuter E-Mails. Sie verbindet vier Rollen: Eine HR-Verantwortliche sichtet die verfügbaren Chancen, füllt ein strukturiertes Vorschlagsformular aus und reicht es ein; der Admin genehmigt oder lehnt ab, und die HR-Seite wird in beiden Fällen benachrichtigt; nach Freigabe leitet der Admin den Vorschlag an Technik- und Finanzteam weiter, die jeweils eigenständig zustimmen oder ablehnen. Durchgehend behält der Admin volle Sicht auf jede Aktion, Antwort und Statusänderung. Es ist eine Symfony-Anwendung — Doctrine-Entitäten für Benutzer, Chancen, Formulare und Entscheidungen, Twig-Templates für die Masken jeder Rolle — auf einer MariaDB-Datenbank.",
      "ar": "أُنشئت منصة إدارة الفرص لشركات تطوير الويب كي تمرّ فرصة المشروع عبر مسار موافقات منظَّم بدل رسائل بريد متناثرة. وهي تربط أربعة أدوار: يتصفّح مسؤول الموارد البشرية الفرص المتاحة، ويملأ استمارة اقتراح منظَّمة ويقدّمها؛ ثم يوافق المشرف أو يرفض، ويُخطَر المسؤول في الحالتين؛ وبعد الموافقة يحيل المشرف الاقتراح إلى الفريقين التقني والمالي، ويردّ كلٌّ منهما بموافقته أو رفضه. وطوال المسار يحتفظ المشرف برؤية كاملة لكل إجراء وردّ وتغيّر في الحالة. وهي تطبيق Symfony — كيانات Doctrine للمستخدمين والفرص والاستمارات والقرارات، وقوالب Twig لشاشات كل دور — فوق قاعدة بيانات MariaDB."
    },
    "features": {
      "en": [
        "Role-based access for four actors: HR, admin, technical team and financial team",
        "Structured proposal form, submitted by HR and routed through the pipeline",
        "Multi-stage approval with status tracking and a notification at each decision",
        "Central admin dashboard with full visibility over every action and response",
        "Symfony and Doctrine on MariaDB, with Twig screens per role"
      ],
      "fr": [
        "Accès par rôle pour quatre acteurs : RH, administrateur, équipe technique et équipe financière",
        "Formulaire de proposition structuré, soumis par les RH et acheminé dans le circuit",
        "Approbation en plusieurs étapes avec suivi de statut et notification à chaque décision",
        "Tableau de bord administrateur avec visibilité complète sur chaque action et réponse",
        "Symfony et Doctrine sur MariaDB, avec des écrans Twig par rôle"
      ],
      "es": [
        "Acceso por rol para cuatro actores: RR. HH., administrador, equipo técnico y equipo financiero",
        "Formulario de propuesta estructurado, enviado por RR. HH. y encaminado por el circuito",
        "Aprobación en varias etapas con seguimiento de estado y notificación en cada decisión",
        "Panel de administración con visibilidad total sobre cada acción y respuesta",
        "Symfony y Doctrine sobre MariaDB, con pantallas Twig por rol"
      ],
      "de": [
        "Rollenbasierter Zugriff für vier Akteure: HR, Admin, Technikteam und Finanzteam",
        "Strukturiertes Vorschlagsformular, von HR eingereicht und durch den Freigabeweg geleitet",
        "Mehrstufige Freigabe mit Statusverfolgung und Benachrichtigung bei jeder Entscheidung",
        "Zentrales Admin-Dashboard mit voller Sicht auf jede Aktion und Antwort",
        "Symfony und Doctrine auf MariaDB, mit Twig-Masken je Rolle"
      ],
      "ar": [
        "وصول بحسب الدور لأربعة أطراف: الموارد البشرية والمشرف والفريق التقني والفريق المالي",
        "استمارة اقتراح منظَّمة تقدّمها الموارد البشرية وتسير في مسار الموافقات",
        "موافقة متعددة المراحل مع تتبّع الحالة وإشعار عند كل قرار",
        "لوحة إدارة مركزية برؤية كاملة لكل إجراء وردّ",
        "‏Symfony وDoctrine فوق MariaDB مع شاشات Twig لكل دور"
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
      "fa-calendar-check"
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
      "en": "Tunisco is a full-stack travel companion for Tunisia, built to fix the fragmentation of local travel information: many Tunisian restaurants and boutique hotels (dars) have no central, usable booking presence. The site opens on city hubs — Tunis, Sousse, Djerba, Tozeur and Bizerte — each with its own heritage notes and local listings, then lets travellers filter a directory by cuisine or star rating and reserve on the spot. The reservation engine is written in PHP: before a booking is accepted it checks live availability in MySQL, so a place cannot be overbooked. Pages update asynchronously through the JavaScript Fetch API, the layout is a responsive grid for travellers on the move, and the back end hashes passwords and uses prepared statements against SQL injection.",
      "fr": "Tunisco est un compagnon de voyage full-stack pour la Tunisie, conçu pour corriger l'éparpillement de l'information touristique locale : beaucoup de restaurants tunisiens et de dars d'hôtes n'ont aucune présence de réservation centralisée et utilisable. Le site s'ouvre sur des pôles par ville — Tunis, Sousse, Djerba, Tozeur et Bizerte —, chacun avec ses repères patrimoniaux et ses adresses, puis laisse filtrer un annuaire par cuisine ou par nombre d'étoiles et réserver dans la foulée. Le moteur de réservation est écrit en PHP : avant d'accepter, il vérifie la disponibilité en temps réel dans MySQL, de sorte qu'un établissement ne peut pas être surréservé. Les pages se mettent à jour de façon asynchrone via l'API Fetch, la grille est responsive pour les voyageurs en déplacement, et le back-end hache les mots de passe et utilise des requêtes préparées contre l'injection SQL.",
      "es": "Tunisco es un compañero de viaje full-stack para Túnez, creado para corregir la dispersión de la información turística local: muchos restaurantes tunecinos y dars con encanto no tienen una presencia de reservas centralizada y usable. El sitio abre con hubs por ciudad —Túnez, Susa, Yerba, Tozeur y Bizerta—, cada uno con sus apuntes patrimoniales y sus direcciones, y después permite filtrar un directorio por cocina o por estrellas y reservar al momento. El motor de reservas está escrito en PHP: antes de aceptar, comprueba la disponibilidad en tiempo real en MySQL, de modo que un establecimiento no pueda sobrerreservarse. Las páginas se actualizan de forma asíncrona con la API Fetch, la rejilla es responsive para viajeros en movimiento, y el backend cifra las contraseñas y usa sentencias preparadas contra la inyección SQL.",
      "de": "Tunisco ist ein Full-Stack-Reisebegleiter für Tunesien, gebaut gegen die Zersplitterung lokaler Reiseinformationen: Viele tunesische Restaurants und kleine Dar-Hotels haben keine zentrale, brauchbare Buchungspräsenz. Die Seite startet mit Stadt-Hubs — Tunis, Sousse, Djerba, Tozeur und Bizerte —, jeder mit eigenen Hinweisen zum Erbe und lokalen Adressen, und lässt Reisende dann ein Verzeichnis nach Küche oder Sternen filtern und direkt reservieren. Die Buchungslogik ist in PHP geschrieben: Vor der Annahme prüft sie die Verfügbarkeit live in MySQL, damit ein Haus nicht überbucht wird. Seiten aktualisieren sich asynchron über die Fetch-API, das Raster ist responsiv für Reisende unterwegs, und das Backend hasht Passwörter und nutzt Prepared Statements gegen SQL-Injection.",
      "ar": "‏Tunisco رفيق سفر متكامل لتونس، صُمِّم لمعالجة تشتّت معلومات السياحة المحلية: فكثير من المطاعم التونسية ودُور الضيافة لا حضور مركزي عملي لها للحجز. يبدأ الموقع بمحاور لكل مدينة — تونس وسوسة وجربة وتوزر وبنزرت — لكلٍّ منها لمحاتها التراثية وعناوينها، ثم يتيح للمسافر تصفية الدليل حسب نوع المطبخ أو عدد النجوم والحجز مباشرةً. ومحرّك الحجز مكتوب بـPHP: فهو يتحقق من التوافر لحظياً في MySQL قبل القبول، كي لا يُحجز مكان أكثر من طاقته. وتتحدّث الصفحات لا تزامنياً عبر واجهة Fetch، والتصميم شبكي متجاوب للمسافرين أثناء التنقل، وتُجزَّأ كلمات المرور في الواجهة الخلفية مع استعمال الاستعلامات المُعدّة مسبقاً ضد حقن SQL."
    },
    "features": {
      "en": [
        "City hubs for Tunis, Sousse, Djerba, Tozeur and Bizerte, each with its own heritage notes",
        "Directory of restaurants and hotels filtered by cuisine or star rating",
        "PHP booking engine that checks live availability in MySQL, so nothing is overbooked",
        "Asynchronous page updates through the JavaScript Fetch API, on a responsive grid",
        "Hashed passwords and prepared statements against SQL injection"
      ],
      "fr": [
        "Pôles par ville — Tunis, Sousse, Djerba, Tozeur et Bizerte — chacun avec ses repères patrimoniaux",
        "Annuaire de restaurants et d'hôtels filtrable par cuisine ou par nombre d'étoiles",
        "Moteur de réservation PHP qui vérifie la disponibilité en direct dans MySQL, sans surréservation",
        "Mises à jour de page asynchrones via l'API Fetch, sur une grille responsive",
        "Mots de passe hachés et requêtes préparées contre l'injection SQL"
      ],
      "es": [
        "Hubs por ciudad —Túnez, Susa, Yerba, Tozeur y Bizerta— cada uno con sus apuntes patrimoniales",
        "Directorio de restaurantes y hoteles filtrable por cocina o por estrellas",
        "Motor de reservas en PHP que comprueba la disponibilidad en vivo en MySQL, sin sobrerreservas",
        "Actualizaciones de página asíncronas con la API Fetch, sobre una rejilla responsive",
        "Contraseñas cifradas y sentencias preparadas contra la inyección SQL"
      ],
      "de": [
        "Stadt-Hubs für Tunis, Sousse, Djerba, Tozeur und Bizerte, je mit eigenen Hinweisen zum Erbe",
        "Verzeichnis von Restaurants und Hotels, filterbar nach Küche oder Sternen",
        "PHP-Buchungslogik, die die Verfügbarkeit live in MySQL prüft — keine Überbuchung",
        "Asynchrone Seitenaktualisierung über die Fetch-API, auf responsivem Raster",
        "Gehashte Passwörter und Prepared Statements gegen SQL-Injection"
      ],
      "ar": [
        "محاور لكل مدينة — تونس وسوسة وجربة وتوزر وبنزرت — لكلٍّ منها لمحاتها التراثية",
        "دليل مطاعم وفنادق يمكن تصفيته حسب نوع المطبخ أو عدد النجوم",
        "محرّك حجز بـPHP يتحقق من التوافر لحظياً في MySQL فلا يحدث حجز زائد",
        "تحديث لا تزامني للصفحات عبر واجهة Fetch، على شبكة تصميم متجاوبة",
        "كلمات مرور مجزَّأة واستعلامات مُعدّة مسبقاً ضد حقن SQL"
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
    "status": "done",
    "year": "2026"
  },
  "mars": {
    "category": "ai",
    "image": "assets/img/mars.webp",
    "featured": false,
    "stack": [
      "Python",
      "Streamlit",
      "Groq API",
      "Llama 3 70B / 8B",
      "Mixtral 8x7B",
      "Google Gemini",
      "SpeechRecognition",
      "pydub",
      "Pandas"
    ],
    "featureIcons": [
      "fa-comments",
      "fa-microphone",
      "fa-sliders"
    ],
    "title": {
      "en": "Mars Chatbot",
      "fr": "Chatbot Mars",
      "es": "Chatbot Mars",
      "de": "Mars Chatbot",
      "ar": "روبوت Mars للمحادثة"
    },
    "tagline": {
      "en": "A Streamlit chat assistant with switchable models and voice input",
      "fr": "Un assistant de chat Streamlit à modèles interchangeables et entrée vocale",
      "es": "Un asistente de chat en Streamlit con modelos intercambiables y entrada por voz",
      "de": "Ein Streamlit-Chatassistent mit wechselbaren Modellen und Spracheingabe",
      "ar": "مساعد محادثة بـStreamlit بنماذج قابلة للتبديل وإدخال صوتي"
    },
    "overview": {
      "en": "Mars is a chat assistant built as a Streamlit application. The conversation runs against hosted language models: one version calls the Groq API, where Llama 3 70B, Llama 3 8B and Mixtral 8x7B can be swapped from the sidebar, and a second answers with Google Gemini. A question does not have to be typed — the microphone recorder captures audio, pydub converts it and speech recognition turns it into the prompt. The sidebar also carries the sampling temperature and running statistics of the conversation, and the whole interface is themed with custom CSS over an animated background.",
      "fr": "Mars est un assistant de conversation construit comme une application Streamlit. L'échange s'appuie sur des modèles de langage hébergés : une version appelle l'API Groq, où Llama 3 70B, Llama 3 8B et Mixtral 8x7B se changent depuis la barre latérale, et une seconde répond avec Google Gemini. La question n'a pas à être tapée : l'enregistreur capte l'audio, pydub le convertit et la reconnaissance vocale en fait l'invite. La barre latérale porte aussi la température d'échantillonnage et des statistiques de la conversation, et toute l'interface est habillée en CSS sur un fond animé.",
      "es": "Mars es un asistente de conversación construido como una aplicación Streamlit. El intercambio se apoya en modelos de lenguaje alojados: una versión llama a la API de Groq, donde Llama 3 70B, Llama 3 8B y Mixtral 8x7B se cambian desde la barra lateral, y otra responde con Google Gemini. La pregunta no tiene que escribirse: el grabador capta el audio, pydub lo convierte y el reconocimiento de voz lo convierte en el prompt. La barra lateral lleva además la temperatura de muestreo y estadísticas de la conversación, y toda la interfaz está tematizada con CSS sobre un fondo animado.",
      "de": "Mars ist ein Chat-Assistent, gebaut als Streamlit-Anwendung. Das Gespräch läuft über gehostete Sprachmodelle: Eine Variante ruft die Groq-API auf, wo Llama 3 70B, Llama 3 8B und Mixtral 8x7B in der Seitenleiste gewechselt werden, eine zweite antwortet mit Google Gemini. Die Frage muss nicht getippt werden — der Mikrofonrekorder nimmt Audio auf, pydub wandelt es um, und die Spracherkennung macht daraus den Prompt. In der Seitenleiste liegen außerdem die Sampling-Temperatur und laufende Statistiken des Gesprächs; die gesamte Oberfläche ist mit eigenem CSS über einem animierten Hintergrund gestaltet.",
      "ar": "‏Mars مساعد محادثة مبني كتطبيق Streamlit. يعتمد الحوار على نماذج لغوية مستضافة: نسخة تستدعي واجهة Groq حيث يمكن تبديل Llama 3 70B وLlama 3 8B وMixtral 8x7B من الشريط الجانبي، ونسخة أخرى تجيب عبر Google Gemini. ولا يلزم كتابة السؤال: فمسجّل الميكروفون يلتقط الصوت، ويحوّله pydub، ويحوّله التعرّف على الكلام إلى نصّ الطلب. ويضم الشريط الجانبي كذلك درجة العشوائية وإحصاءات جارية عن المحادثة، والواجهة كلها منسَّقة بـCSS مخصّص فوق خلفية متحركة."
    },
    "features": {
      "en": [
        "Three models switchable from the sidebar: Llama 3 70B, Llama 3 8B and Mixtral 8x7B through Groq",
        "A second variant of the app that answers with Google Gemini",
        "Voice input: record a question, transcribe it and send it as the prompt",
        "Sampling temperature and live conversation statistics in the sidebar",
        "Custom-themed Streamlit interface over an animated background"
      ],
      "fr": [
        "Trois modèles interchangeables depuis la barre latérale : Llama 3 70B, Llama 3 8B et Mixtral 8x7B via Groq",
        "Une seconde variante de l'application qui répond avec Google Gemini",
        "Entrée vocale : enregistrer une question, la transcrire et l'envoyer comme invite",
        "Température d'échantillonnage et statistiques de conversation dans la barre latérale",
        "Interface Streamlit personnalisée sur un fond animé"
      ],
      "es": [
        "Tres modelos intercambiables desde la barra lateral: Llama 3 70B, Llama 3 8B y Mixtral 8x7B vía Groq",
        "Una segunda variante de la aplicación que responde con Google Gemini",
        "Entrada por voz: grabar una pregunta, transcribirla y enviarla como prompt",
        "Temperatura de muestreo y estadísticas de la conversación en la barra lateral",
        "Interfaz Streamlit personalizada sobre un fondo animado"
      ],
      "de": [
        "Drei Modelle in der Seitenleiste wechselbar: Llama 3 70B, Llama 3 8B und Mixtral 8x7B über Groq",
        "Eine zweite Variante der App, die mit Google Gemini antwortet",
        "Spracheingabe: Frage aufnehmen, transkribieren und als Prompt senden",
        "Sampling-Temperatur und laufende Gesprächsstatistiken in der Seitenleiste",
        "Eigens gestaltete Streamlit-Oberfläche über animiertem Hintergrund"
      ],
      "ar": [
        "ثلاثة نماذج قابلة للتبديل من الشريط الجانبي: Llama 3 70B وLlama 3 8B وMixtral 8x7B عبر Groq",
        "نسخة ثانية من التطبيق تجيب عبر Google Gemini",
        "إدخال صوتي: تسجيل السؤال ونسخه نصّاً وإرساله كطلب",
        "درجة العشوائية وإحصاءات المحادثة في الشريط الجانبي",
        "واجهة Streamlit منسَّقة خصيصاً فوق خلفية متحركة"
      ]
    },
    "accent": "#fb7185",
    "github": "https://github.com/mohamedraedbouhali/Chat-bot",
    "status": "done",
    "year": "2025",
    "highlights": [
      {
        "num": "3",
        "label": {
          "en": "Models to choose from",
          "fr": "Modèles au choix",
          "es": "Modelos a elegir",
          "de": "Modelle zur Auswahl",
          "ar": "نماذج للاختيار بينها"
        }
      },
      {
        "num": "2",
        "label": {
          "en": "Ways in: typing or voice",
          "fr": "Entrées : clavier ou voix",
          "es": "Entradas: teclado o voz",
          "de": "Eingaben: Tippen oder Sprache",
          "ar": "طريقتان للإدخال: الكتابة أو الصوت"
        }
      },
      {
        "num": "2048",
        "label": {
          "en": "Max tokens per answer",
          "fr": "Tokens maximum par réponse",
          "es": "Tokens máximos por respuesta",
          "de": "Maximale Tokens pro Antwort",
          "ar": "أقصى عدد رموز للإجابة"
        }
      }
    ]
  },
  "escape": {
    "category": "game",
    "image": "assets/img/escape.webp",
    "featured": false,
    "stack": [
      "React (Vite)",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "bcryptjs",
      "Helmet",
      "Nodemailer",
      "Server-Sent Events",
      "Docker Compose",
      "Nginx"
    ],
    "featureIcons": [
      "fa-ghost",
      "fa-calendar-check",
      "fa-user-shield",
      "fa-envelope-open-text",
      "fa-cubes"
    ],
    "title": "The Room Escape Games",
    "tagline": {
      "en": "Booking site and admin back-office for an escape-game venue in Tunis",
      "fr": "Site de réservation et back-office d'administration pour un escape game à Tunis",
      "es": "Sitio de reservas y back-office de administración para un escape room en Túnez",
      "de": "Buchungsseite und Admin-Backoffice für einen Escape-Room in Tunis",
      "ar": "موقع حجز ولوحة إدارة خلفية لقاعة ألعاب هروب في تونس"
    },
    "overview": {
      "en": "The Room is an escape-game venue in Tunis, and this project is its whole web presence in a single repository. A public React site lets visitors browse the six 60-minute scenarios — Saw chapters I and II, Pirates des Caraïbes, Le Cannibal, Guantánamo and Mafia — in French or English, then pick a date and a time slot and book online. A separate React dashboard is where the staff runs the business. Behind both sits an Express REST API on PostgreSQL, with JWT-protected admin routes, bcrypt password hashing, Helmet headers and booking confirmations sent by Nodemailer; new reservations reach the dashboard live over server-sent events. The admin side covers a reservation calendar, manual bookings, scenario and availability editing, revenue tracking, email templates, notifications, admin accounts and Excel or PDF exports of the booking history. Database, API, public site and dashboard each run in their own container — the two front ends behind Nginx — and the whole stack comes up with a single docker compose up; the API ships with its own test and load scripts.",
      "fr": "The Room est un escape game à Tunis, et ce projet rassemble toute sa présence web dans un seul dépôt. Un site public en React permet de parcourir les six scénarios de 60 minutes — Saw chapitres I et II, Pirates des Caraïbes, Le Cannibal, Guantánamo et Mafia — en français ou en anglais, puis de choisir une date et un créneau et de réserver en ligne. Un tableau de bord React distinct sert à l'équipe pour piloter l'activité. Derrière les deux, une API REST Express sur PostgreSQL, avec routes d'administration protégées par JWT, mots de passe hachés avec bcrypt, en-têtes Helmet et confirmations de réservation envoyées par Nodemailer ; les nouvelles réservations arrivent en direct sur le tableau de bord via des server-sent events. Côté administration : calendrier des réservations, réservations manuelles, édition des scénarios et des disponibilités, suivi du chiffre d'affaires, modèles d'e-mails, notifications, comptes administrateurs et exports Excel ou PDF de l'historique. Base de données, API, site public et tableau de bord tournent chacun dans leur conteneur — les deux front-ends derrière Nginx — et l'ensemble démarre avec un seul docker compose up ; l'API est livrée avec ses propres scripts de test et de charge.",
      "es": "The Room es un escape room en Túnez, y este proyecto reúne toda su presencia web en un solo repositorio. Un sitio público en React permite recorrer los seis escenarios de 60 minutos —Saw capítulos I y II, Piratas del Caribe, Le Cannibal, Guantánamo y Mafia— en francés o inglés, elegir fecha y franja horaria y reservar en línea. Un panel React aparte es el que usa el equipo para gestionar el negocio. Detrás de ambos hay una API REST Express sobre PostgreSQL, con rutas de administración protegidas por JWT, contraseñas cifradas con bcrypt, cabeceras Helmet y confirmaciones de reserva enviadas con Nodemailer; las nuevas reservas llegan al panel en directo mediante server-sent events. La administración cubre calendario de reservas, reservas manuales, edición de escenarios y disponibilidad, seguimiento de ingresos, plantillas de correo, notificaciones, cuentas de administrador y exportaciones a Excel o PDF del histórico. Base de datos, API, sitio público y panel corren cada uno en su contenedor —los dos front-ends tras Nginx— y todo arranca con un único docker compose up; la API incluye sus propios scripts de prueba y de carga.",
      "de": "The Room ist ein Escape-Room in Tunis, und dieses Projekt bündelt seinen gesamten Webauftritt in einem einzigen Repository. Eine öffentliche React-Seite zeigt die sechs 60-Minuten-Szenarien — Saw Kapitel I und II, Pirates des Caraïbes, Le Cannibal, Guantánamo und Mafia — auf Französisch oder Englisch; Datum und Zeitfenster werden gewählt und online gebucht. Ein eigenes React-Dashboard dient dem Team zur Steuerung des Betriebs. Dahinter liegt eine Express-REST-API auf PostgreSQL, mit JWT-geschützten Admin-Routen, bcrypt-gehashten Passwörtern, Helmet-Headern und Buchungsbestätigungen per Nodemailer; neue Reservierungen erreichen das Dashboard live über Server-Sent Events. Die Verwaltung umfasst Reservierungskalender, manuelle Buchungen, Bearbeitung von Szenarien und Verfügbarkeiten, Umsatzverfolgung, E-Mail-Vorlagen, Benachrichtigungen, Admin-Konten und Excel- oder PDF-Exporte der Buchungshistorie. Datenbank, API, öffentliche Seite und Dashboard laufen je in einem eigenen Container — die beiden Frontends hinter Nginx — und der ganze Stack startet mit einem einzigen docker compose up; die API bringt eigene Test- und Lastskripte mit.",
      "ar": "‏The Room قاعة ألعاب هروب في تونس، وهذا المشروع يجمع حضورها الرقمي كاملاً في مستودع واحد. موقع عام مبني بـReact يتيح تصفّح الستة سيناريوهات ومدّة كلٍّ منها 60 دقيقة — Saw بجزأيه الأول والثاني، وPirates des Caraïbes، وLe Cannibal، وGuantánamo، وMafia — بالفرنسية أو الإنجليزية، ثم اختيار التاريخ والموعد والحجز عبر الإنترنت. وهناك لوحة تحكم مستقلة بـReact يديرعبرها الفريق النشاط. وخلفهما واجهة REST برمجية بـExpress فوق PostgreSQL، بمسارات إدارة محمية بـJWT وكلمات مرور مجزّأة بـbcrypt وترويسات Helmet وتأكيدات حجز تُرسَل بـNodemailer؛ وتصل الحجوزات الجديدة إلى اللوحة مباشرةً عبر أحداث الخادم (SSE). وتشمل الإدارة تقويم الحجوزات والحجز اليدوي وتحرير السيناريوهات والأوقات المتاحة ومتابعة الإيرادات وقوالب البريد والإشعارات وحسابات المشرفين وتصدير السجل إلى Excel أو PDF. وتعمل قاعدة البيانات والواجهة البرمجية والموقع العام ولوحة التحكم كلٌّ في حاويته — والواجهتان خلف Nginx — وتنطلق المنظومة كلها بأمر docker compose up واحد؛ كما تأتي الواجهة البرمجية بسكربتات اختبار وحِمل خاصة بها."
    },
    "features": {
      "en": [
        "Public site in French and English: six scenarios with their duration and group size, booked by date and time slot",
        "Admin dashboard: reservation calendar, manual bookings, scenario and availability editing, revenue and notifications",
        "Express + PostgreSQL API with JWT-protected admin routes, bcrypt hashing and Helmet headers",
        "Confirmation e-mails through Nodemailer and live dashboard updates over server-sent events",
        "Four containers — database, API, public site and dashboard — brought up with one docker compose up"
      ],
      "fr": [
        "Site public en français et en anglais : six scénarios avec leur durée et leur nombre de joueurs, réservés par date et créneau",
        "Tableau de bord : calendrier des réservations, réservations manuelles, édition des scénarios et disponibilités, chiffre d'affaires et notifications",
        "API Express + PostgreSQL avec routes d'administration protégées par JWT, hachage bcrypt et en-têtes Helmet",
        "E-mails de confirmation via Nodemailer et mises à jour du tableau de bord en direct par server-sent events",
        "Quatre conteneurs — base, API, site public et tableau de bord — lancés avec un seul docker compose up"
      ],
      "es": [
        "Sitio público en francés e inglés: seis escenarios con su duración y número de jugadores, reservados por fecha y franja",
        "Panel de administración: calendario de reservas, reservas manuales, edición de escenarios y disponibilidad, ingresos y notificaciones",
        "API Express + PostgreSQL con rutas de administración protegidas por JWT, cifrado bcrypt y cabeceras Helmet",
        "Correos de confirmación con Nodemailer y actualizaciones del panel en directo mediante server-sent events",
        "Cuatro contenedores —base de datos, API, sitio público y panel— levantados con un solo docker compose up"
      ],
      "de": [
        "Öffentliche Seite auf Französisch und Englisch: sechs Szenarien mit Dauer und Gruppengröße, gebucht nach Datum und Zeitfenster",
        "Admin-Dashboard: Reservierungskalender, manuelle Buchungen, Bearbeitung von Szenarien und Verfügbarkeiten, Umsatz und Benachrichtigungen",
        "Express-+-PostgreSQL-API mit JWT-geschützten Admin-Routen, bcrypt-Hashing und Helmet-Headern",
        "Bestätigungs-E-Mails über Nodemailer und Live-Updates im Dashboard per Server-Sent Events",
        "Vier Container — Datenbank, API, öffentliche Seite und Dashboard — mit einem docker compose up gestartet"
      ],
      "ar": [
        "موقع عام بالفرنسية والإنجليزية: ستة سيناريوهات بمدّتها وعدد لاعبيها، تُحجز بالتاريخ والموعد",
        "لوحة إدارة: تقويم الحجوزات والحجز اليدوي وتحرير السيناريوهات والأوقات المتاحة والإيرادات والإشعارات",
        "واجهة برمجية بـExpress وPostgreSQL بمسارات إدارة محمية بـJWT وتجزئة bcrypt وترويسات Helmet",
        "رسائل تأكيد عبر Nodemailer وتحديثات مباشرة للوحة عبر أحداث الخادم (SSE)",
        "أربع حاويات — قاعدة البيانات والواجهة البرمجية والموقع العام ولوحة التحكم — تنطلق بأمر docker compose up واحد"
      ]
    },
    "accent": "#fbbf24",
    "status": "done",
    "github": "https://github.com/mohamedraedbouhali/escape-room-site",
    "year": "2026",
    "highlights": [
      {
        "num": "6",
        "label": {
          "en": "Escape scenarios on offer",
          "fr": "Scénarios proposés",
          "es": "Escenarios disponibles",
          "de": "Angebotene Szenarien",
          "ar": "سيناريو هروب متاح"
        }
      },
      {
        "num": "60 min",
        "label": {
          "en": "Per session, 2 to 9 players",
          "fr": "Par session, de 2 à 9 joueurs",
          "es": "Por sesión, de 2 a 9 jugadores",
          "de": "Pro Sitzung, 2 bis 9 Spieler",
          "ar": "لكل جلسة، من 2 إلى 9 لاعبين"
        }
      },
      {
        "num": "2",
        "label": {
          "en": "Interface languages (FR / EN)",
          "fr": "Langues de l'interface (FR / EN)",
          "es": "Idiomas de la interfaz (FR / EN)",
          "de": "Oberflächensprachen (FR / EN)",
          "ar": "لغتان للواجهة (الفرنسية والإنجليزية)"
        }
      },
      {
        "num": "4",
        "label": {
          "en": "Containers in one compose stack",
          "fr": "Conteneurs dans une seule stack compose",
          "es": "Contenedores en una sola stack compose",
          "de": "Container in einem Compose-Stack",
          "ar": "حاويات في منظومة compose واحدة"
        }
      }
    ],
    "pipeline": [
      {
        "icon": "fa-ghost",
        "t": {
          "en": "Browse",
          "fr": "Parcourir",
          "es": "Explorar",
          "de": "Stöbern",
          "ar": "التصفّح"
        },
        "d": {
          "en": "The public site lists the six scenarios with their duration, group size and atmosphere, in French or English.",
          "fr": "Le site public liste les six scénarios avec leur durée, leur nombre de joueurs et leur ambiance, en français ou en anglais.",
          "es": "El sitio público lista los seis escenarios con su duración, número de jugadores y ambiente, en francés o inglés.",
          "de": "Die öffentliche Seite listet die sechs Szenarien mit Dauer, Gruppengröße und Atmosphäre, auf Französisch oder Englisch.",
          "ar": "يعرض الموقع العام السيناريوهات الستة بمدّتها وعدد لاعبيها وأجوائها، بالفرنسية أو الإنجليزية."
        }
      },
      {
        "icon": "fa-calendar-check",
        "t": {
          "en": "Book",
          "fr": "Réserver",
          "es": "Reservar",
          "de": "Buchen",
          "ar": "الحجز"
        },
        "d": {
          "en": "A date and a time slot are chosen in the booking modal; the API checks them against the scenario's availability before accepting.",
          "fr": "Une date et un créneau sont choisis dans la fenêtre de réservation ; l'API les confronte aux disponibilités du scénario avant d'accepter.",
          "es": "Se eligen fecha y franja en la ventana de reserva; la API las contrasta con la disponibilidad del escenario antes de aceptar.",
          "de": "Datum und Zeitfenster werden im Buchungsdialog gewählt; die API prüft sie gegen die Verfügbarkeit des Szenarios, bevor sie annimmt.",
          "ar": "يُختار التاريخ والموعد في نافذة الحجز، وتتحقق الواجهة البرمجية منهما أمام أوقات السيناريو المتاحة قبل القبول."
        }
      },
      {
        "icon": "fa-envelope-open-text",
        "t": {
          "en": "Confirm",
          "fr": "Confirmer",
          "es": "Confirmar",
          "de": "Bestätigen",
          "ar": "التأكيد"
        },
        "d": {
          "en": "The reservation is written to PostgreSQL, a confirmation e-mail goes out through Nodemailer, and the dashboard is notified live.",
          "fr": "La réservation est écrite dans PostgreSQL, un e-mail de confirmation part via Nodemailer, et le tableau de bord est notifié en direct.",
          "es": "La reserva se escribe en PostgreSQL, sale un correo de confirmación por Nodemailer y el panel recibe el aviso en directo.",
          "de": "Die Reservierung wird in PostgreSQL geschrieben, eine Bestätigungs-E-Mail geht über Nodemailer raus, und das Dashboard wird live benachrichtigt.",
          "ar": "يُسجَّل الحجز في PostgreSQL، وتُرسَل رسالة تأكيد عبر Nodemailer، وتُخطَر لوحة التحكم مباشرةً."
        }
      },
      {
        "icon": "fa-user-shield",
        "t": {
          "en": "Manage",
          "fr": "Gérer",
          "es": "Gestionar",
          "de": "Verwalten",
          "ar": "الإدارة"
        },
        "d": {
          "en": "Staff sign in with JWT to the calendar: manual bookings, scenarios and prices, revenue, e-mail templates and Excel or PDF exports.",
          "fr": "L'équipe se connecte en JWT au calendrier : réservations manuelles, scénarios et tarifs, chiffre d'affaires, modèles d'e-mails et exports Excel ou PDF.",
          "es": "El equipo entra con JWT al calendario: reservas manuales, escenarios y tarifas, ingresos, plantillas de correo y exportaciones a Excel o PDF.",
          "de": "Das Team meldet sich per JWT am Kalender an: manuelle Buchungen, Szenarien und Preise, Umsatz, E-Mail-Vorlagen und Excel- oder PDF-Exporte.",
          "ar": "يسجّل الفريق دخوله بـJWT إلى التقويم: حجوزات يدوية وسيناريوهات وأسعار وإيرادات وقوالب بريد وتصدير إلى Excel أو PDF."
        }
      }
    ]
  },
  "hangman": {
    "category": "game",
    "image": "assets/img/hangman.webp",
    "featured": false,
    "stack": [
      "Java",
      "JavaFX",
      "FXML",
      "CSS",
      "Maven",
      "JUnit",
      "OOP"
    ],
    "featureIcons": [
      "fa-gamepad",
      "fa-desktop",
      "fa-layer-group"
    ],
    "highlights": [
      {
        "num": "6",
        "label": {
          "en": "Wrong guesses allowed",
          "fr": "Erreurs autorisées",
          "es": "Fallos permitidos",
          "de": "Erlaubte Fehlversuche",
          "ar": "أخطاء مسموح بها"
        }
      },
      {
        "num": "7",
        "label": {
          "en": "Stages of the hangman drawing",
          "fr": "Étapes du dessin du pendu",
          "es": "Etapas del dibujo del ahorcado",
          "de": "Stufen der Galgenzeichnung",
          "ar": "مراحل لرسم المشنقة"
        }
      },
      {
        "num": "3",
        "label": {
          "en": "Layers: interface, abstract class, implementation",
          "fr": "Couches : interface, classe abstraite, implémentation",
          "es": "Capas: interfaz, clase abstracta, implementación",
          "de": "Schichten: Interface, abstrakte Klasse, Implementierung",
          "ar": "طبقات: واجهة وصنف مجرَّد وتنفيذ"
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
      "en": "A desktop Hangman in JavaFX, built on a clean object-oriented core",
      "fr": "Un pendu de bureau en JavaFX, bâti sur un cœur objet soigné",
      "es": "Un ahorcado de escritorio en JavaFX, sobre un núcleo orientado a objetos limpio",
      "de": "Ein Desktop-Galgenmännchen in JavaFX, auf einem sauberen OO-Kern",
      "ar": "لعبة مشنقة لسطح المكتب بـJavaFX على نواة كائنية التوجّه منظَّمة"
    },
    "overview": {
      "en": "Hangman Game is a desktop game written in Java with JavaFX. The interface is declared in FXML and styled with its own stylesheet: the hangman drawing advances through seven images, beside the masked word, a letter field and a pane of the letters already tried. The words are French programming vocabulary — PROGRAMMATION, HÉRITAGE, POLYMORPHISME — drawn at random, and a round is lost after six wrong guesses. The rules sit apart from the interface in three layers: a HangmanGame interface, an abstract class holding the state (current word, guessed letters, wrong guesses) and a concrete implementation, so the game logic can be tested or reused behind another front end. The project builds with Maven, with JUnit on the test path.",
      "fr": "Hangman Game est un jeu de bureau écrit en Java avec JavaFX. L'interface est déclarée en FXML et habillée par sa propre feuille de style : le dessin du pendu avance à travers sept images, à côté du mot masqué, d'un champ de saisie et d'un panneau des lettres déjà essayées. Les mots viennent d'un vocabulaire français de la programmation — PROGRAMMATION, HÉRITAGE, POLYMORPHISME — tirés au hasard, et la partie est perdue après six erreurs. Les règles sont séparées de l'interface en trois couches : une interface HangmanGame, une classe abstraite qui porte l'état (mot courant, lettres devinées, erreurs) et une implémentation concrète, de sorte que la logique peut être testée ou réutilisée derrière un autre front. Le projet se construit avec Maven, JUnit étant sur le chemin de test.",
      "es": "Hangman Game es un juego de escritorio escrito en Java con JavaFX. La interfaz se declara en FXML y se estiliza con su propia hoja de estilos: el dibujo del ahorcado avanza por siete imágenes, junto a la palabra oculta, un campo de letra y un panel con las letras ya probadas. Las palabras son vocabulario francés de programación —PROGRAMMATION, HÉRITAGE, POLYMORPHISME— elegidas al azar, y la partida se pierde tras seis fallos. Las reglas están separadas de la interfaz en tres capas: una interfaz HangmanGame, una clase abstracta que guarda el estado (palabra actual, letras adivinadas, fallos) y una implementación concreta, de modo que la lógica puede probarse o reutilizarse tras otro front. El proyecto se construye con Maven, con JUnit en el classpath de pruebas.",
      "de": "Hangman Game ist ein Desktop-Spiel in Java mit JavaFX. Die Oberfläche ist in FXML deklariert und mit einem eigenen Stylesheet gestaltet: Die Galgenzeichnung durchläuft sieben Bilder, daneben das verdeckte Wort, ein Buchstabenfeld und eine Fläche mit den bereits versuchten Buchstaben. Die Wörter stammen aus französischem Programmier-Vokabular — PROGRAMMATION, HÉRITAGE, POLYMORPHISME — und werden zufällig gezogen; nach sechs Fehlversuchen ist die Runde verloren. Die Regeln liegen getrennt von der Oberfläche in drei Schichten: ein HangmanGame-Interface, eine abstrakte Klasse mit dem Zustand (aktuelles Wort, geratene Buchstaben, Fehlversuche) und eine konkrete Implementierung, sodass die Logik testbar und hinter einem anderen Frontend wiederverwendbar ist. Gebaut wird mit Maven, JUnit liegt im Test-Classpath.",
      "ar": "‏Hangman Game لعبة لسطح المكتب مكتوبة بلغة Java باستخدام JavaFX. الواجهة مُعرَّفة بـFXML ومنسَّقة بورقة أنماط خاصة بها: يتدرّج رسم المشنقة عبر سبع صور، إلى جانب الكلمة المخفية وحقل إدخال الحرف ولوحة بالحروف المجرَّبة. والكلمات من مفردات البرمجة الفرنسية — PROGRAMMATION وHÉRITAGE وPOLYMORPHISME — تُسحب عشوائياً، وتُخسر الجولة بعد ستة أخطاء. وقواعد اللعبة منفصلة عن الواجهة في ثلاث طبقات: واجهة HangmanGame، وصنف مجرَّد يحمل الحالة (الكلمة الحالية والحروف المجرَّبة وعدد الأخطاء)، وتنفيذ ملموس، بحيث يمكن اختبار المنطق أو إعادة استعماله خلف واجهة أخرى. ويُبنى المشروع بـMaven مع JUnit في مسار الاختبار."
    },
    "features": {
      "en": [
        "JavaFX desktop interface declared in FXML and styled with its own CSS",
        "A hangman drawing that advances through seven stages, six wrong guesses allowed",
        "Random words drawn from a French programming vocabulary list",
        "Game rules kept apart from the UI: interface, abstract base class and implementation",
        "Maven build with JUnit on the test path"
      ],
      "fr": [
        "Interface de bureau JavaFX déclarée en FXML et habillée par son propre CSS",
        "Un dessin du pendu qui avance en sept étapes, six erreurs autorisées",
        "Mots tirés au hasard dans un vocabulaire français de la programmation",
        "Règles du jeu séparées de l'interface : interface, classe abstraite et implémentation",
        "Build Maven avec JUnit sur le chemin de test"
      ],
      "es": [
        "Interfaz de escritorio JavaFX declarada en FXML y estilizada con su propio CSS",
        "Un dibujo del ahorcado que avanza en siete etapas, con seis fallos permitidos",
        "Palabras elegidas al azar de un vocabulario francés de programación",
        "Reglas separadas de la interfaz: interfaz, clase abstracta e implementación",
        "Build con Maven y JUnit en el classpath de pruebas"
      ],
      "de": [
        "JavaFX-Desktopoberfläche, in FXML deklariert und mit eigenem CSS gestaltet",
        "Eine Galgenzeichnung in sieben Stufen, sechs Fehlversuche erlaubt",
        "Zufällige Wörter aus einer französischen Programmier-Vokabelliste",
        "Spielregeln getrennt von der Oberfläche: Interface, abstrakte Klasse, Implementierung",
        "Maven-Build mit JUnit im Test-Classpath"
      ],
      "ar": [
        "واجهة سطح مكتب بـJavaFX مُعرَّفة بـFXML ومنسَّقة بورقة CSS خاصة بها",
        "رسم مشنقة يتدرّج عبر سبع مراحل، مع السماح بستة أخطاء",
        "كلمات تُسحب عشوائياً من قائمة مفردات برمجية بالفرنسية",
        "قواعد اللعبة منفصلة عن الواجهة: واجهة برمجية وصنف مجرَّد وتنفيذ",
        "بناء بـMaven مع JUnit في مسار الاختبار"
      ]
    },
    "accent": "#a3e635",
    "github": "https://github.com/mohamedraedbouhali/Hangman-Game",
    "status": "done",
    "year": "2025"
  }
};
