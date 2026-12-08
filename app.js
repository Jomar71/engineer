// ===== Datos exactos del pensum (44 semanas) =====
const SEED = [
  // TRIMESTRE 1 (1-12): De JS a Python, fundamentos LLM e IA/ML
  { id: 1, trimestre: 1, materia: "Python desde JS", tema: "Sintaxis y tipos / Entorno con venv y pip", entregable: "Script de utilidades", link: "https://docs.python.org/3/tutorial/introduction.html", horas: 12 },
  { id: 2, trimestre: 1, materia: "Python desde JS", tema: "Colecciones y funciones / Excepciones y módulos", entregable: "Notebook de limpieza", link: "https://docs.python.org/3/tutorial/datastructures.html", horas: 12 },
  { id: 3, trimestre: 1, materia: "Python + pandas", tema: "Arrays NumPy / DataFrames y EDA", entregable: "Notebook EDA", link: "https://pandas.pydata.org/docs/user_guide/10min.html", horas: 12 },
  { id: 4, trimestre: 1, materia: "Fundamentos LLM", tema: "Tokens y modelos / Prompts, salida estructurada y costes", entregable: "Script con llamada a LLM", link: "https://www.promptingguide.ai/introduction", horas: 12 },
  { id: 5, trimestre: 1, materia: "Azure AI Fundamentals + sklearn", tema: "Introducción IA / Regresión lineal", entregable: "Notebook regresión", link: "https://learn.microsoft.com/en-us/training/paths/get-started-ai-apps-agents/", horas: 12 },
  { id: 6, trimestre: 1, materia: "Azure AI Fundamentals + sklearn", tema: "Visión y NLP (AI-901) / Regresión no lineal, MSE y R²", entregable: "Comparativa regresiones", link: "", horas: 12 },
  { id: 7, trimestre: 1, materia: "Azure AI Fundamentals + sklearn", tema: "IA generativa (AI-901) / KNN, train-test y overfitting", entregable: "Clasificador KNN iris", link: "", horas: 12 },
  { id: 8, trimestre: 1, materia: "Azure AI Fundamentals + sklearn", tema: "Práctica AI-901 / Regresión logística, SVM y cross-validation", entregable: "Notebook 4 clasificadores", link: "", horas: 12 },
  { id: 9, trimestre: 1, materia: "Azure AI Fundamentals + sklearn", tema: "Cierre AI-901 / K-Means y DBSCAN", entregable: "Comparativa clusterings", link: "", horas: 12 },
  { id: 10, trimestre: 1, materia: "IBM ML", tema: "Recomendadores content-based / Clustering jerárquico", entregable: "Proyecto 1a iniciado", link: "https://cognitiveclass.ai/courses/machine-learning-with-python", horas: 12 },
  { id: 11, trimestre: 1, materia: "IBM ML", tema: "Collaborative filtering / Data leakage y validación", entregable: "Proyecto 1a terminado", link: "", horas: 12 },
  { id: 12, trimestre: 1, materia: "IBM ML", tema: "Repaso módulos 1-5 + badge gratuito / Proyecto 1b", entregable: "Proyecto 1b terminado", link: "https://cognitiveclass.ai/courses/machine-learning-with-python", horas: 12 },

  // TRIMESTRE 2 (13-24): FastAPI + Neon + Docker
  { id: 13, trimestre: 2, materia: "FastAPI", tema: "Instalación, / y /health", entregable: "API 2 endpoints", link: "https://fastapi.tiangolo.com/es/tutorial/", horas: 12 },
  { id: 14, trimestre: 2, materia: "FastAPI", tema: "Request body, /predict", entregable: "/predict funcional", link: "", horas: 12 },
  { id: 15, trimestre: 2, materia: "FastAPI + Neon", tema: "Conexión asyncpg a Neon", entregable: "Endpoint lee Neon", link: "", horas: 12 },
  { id: 16, trimestre: 2, materia: "FastAPI + ML", tema: "Integrar modelo del T1 / Persistencia con joblib", entregable: "API con modelo", link: "", horas: 12 },
  { id: 17, trimestre: 2, materia: "Docker", tema: "Dockerfile para API", entregable: "Dockerfile funcional", link: "https://docs.docker.com/get-started/", horas: 12 },
  { id: 18, trimestre: 2, materia: "Docker", tema: "Docker Compose", entregable: "API dockerizada", link: "", horas: 12 },
  { id: 19, trimestre: 2, materia: "Testing", tema: "Pytest endpoints", entregable: "Tests pasando", link: "", horas: 12 },
  { id: 20, trimestre: 2, materia: "Proyecto 2", tema: "Proyecto 2 iniciado", entregable: "Repo iniciado", link: "", horas: 12 },
  { id: 21, trimestre: 2, materia: "Proyecto 2", tema: "Errores, logging, secretos, CORS y BackgroundTasks", entregable: "Proyecto funcional", link: "", horas: 12 },
  { id: 22, trimestre: 2, materia: "Proyecto 2", tema: "Despliegue Railway/Render", entregable: "Proyecto 2 desplegado", link: "", horas: 12 },
  { id: 23, trimestre: 2, materia: "Repaso", tema: "OpenAPI, contratos LLM (timeouts, streaming, retries, fallbacks y costes)", entregable: "API documentada y resiliente", link: "", horas: 12 },
  { id: 24, trimestre: 2, materia: "Preparación T3", tema: "Instalar LangChain / Prompts y salida estructurada", entregable: "Entorno listo", link: "https://docs.langchain.com/oss/python/langchain/install", horas: 12 },

  // TRIMESTRE 3 (25-36): RAG + Agentes + seguridad LLM
  { id: 25, trimestre: 3, materia: "RAG", tema: "Chunking de PDF / Búsqueda semántica", entregable: "Notebook chunking", link: "https://docs.langchain.com/oss/python/langchain/knowledge-base", horas: 15 },
  { id: 26, trimestre: 3, materia: "RAG", tema: "Embeddings + pgvector en Neon", entregable: "BD con embeddings", link: "", horas: 15 },
  { id: 27, trimestre: 3, materia: "RAG", tema: "Similarity search / Búsqueda híbrida", entregable: "Notebook búsqueda", link: "", horas: 15 },
  { id: 28, trimestre: 3, materia: "RAG", tema: "RAG completo: retrieval + generación con citas", entregable: "Script RAG", link: "", horas: 15 },
  { id: 29, trimestre: 3, materia: "RAG", tema: "Evaluación precision/recall + tamaños de chunk", entregable: "Tabla comparativa", link: "", horas: 15 },
  { id: 30, trimestre: 3, materia: "Proyecto 3a", tema: "RAG en FastAPI /ask con citas", entregable: "/ask funcional", link: "", horas: 15 },
  { id: 31, trimestre: 3, materia: "HF Agents", tema: "Unit 1: Tools/Thoughts/Actions (3–4 h)", entregable: "Notebook Unit 1", link: "https://huggingface.co/learn/agents-course/unit1/introduction", horas: 15 },
  { id: 32, trimestre: 3, materia: "HF Agents", tema: "Unit 1 quiz + certificado / Unit 2: smolagents", entregable: "Certificado HF + agente simple", link: "", horas: 15 },
  { id: 33, trimestre: 3, materia: "HF Agents", tema: "Unit 2: LangGraph, tool calling y MCP (Model Context Protocol)", entregable: "Agente con tools y MCP", link: "", horas: 15 },
  { id: 34, trimestre: 3, materia: "Seguridad LLM", tema: "Prompt injection indirecto y grounding", entregable: "Pruebas de ataque documentadas", link: "https://genai.owasp.org/llm-top-10/", horas: 15 },
  { id: 35, trimestre: 3, materia: "Integración", tema: "Agente + RAG sobre Neon + servidor/cliente MCP", entregable: "Agente+RAG+MCP", link: "", horas: 15 },
  { id: 36, trimestre: 3, materia: "Proyecto 3b", tema: "Proyecto 3b terminado", entregable: "Proyecto 3b GitHub", link: "", horas: 15 },

  // TRIMESTRE 4 (37-44): Producción + Capstone
  { id: 37, trimestre: 4, materia: "Producción", tema: "LangSmith tracing", entregable: "API con tracing", link: "https://academy.langchain.com/courses/quickstart-langsmith-essentials", horas: 12 },
  { id: 38, trimestre: 4, materia: "Producción", tema: "LangSmith evaluación offline/online", entregable: "Dataset + eval script", link: "https://academy.langchain.com/courses/quickstart-langsmith-essentials", horas: 12 },
  { id: 39, trimestre: 4, materia: "CI/CD", tema: "GitHub Actions + Docker", entregable: "Workflow funcionando", link: "https://docs.github.com/en/actions", horas: 12 },
  { id: 40, trimestre: 4, materia: "Capstone", tema: "Arquitectura, model routing, caché y límites de coste (pgvector vs alternativas)", entregable: "Diagrama + decisiones", link: "", horas: 12 },
  { id: 41, trimestre: 4, materia: "Capstone", tema: "Endpoint RAG+Agente con streaming (SSE) + UI web en HTML/CSS/JS", entregable: "API + UI streaming", link: "", horas: 12 },
  { id: 42, trimestre: 4, materia: "Capstone", tema: "10 preguntas reales, ajustes y métricas", entregable: "Resultados documentados", link: "", horas: 12 },
  { id: 43, trimestre: 4, materia: "Capstone", tema: "Docker + Actions + README + demo", entregable: "Repo completo", link: "", horas: 12 },
  { id: 44, trimestre: 4, materia: "Capstone", tema: "Despliegue final (API + UI viva) y caso de estudio", entregable: "App viva + caso de estudio", link: "", horas: 12 },
];

// ===== Metadatos por trimestre =====
const TRIMESTRES = {
  1: { nombre: "Python, IA y ML", meses: "Meses 1–3 · Semanas 1–12", enfoque: "De JS a Python, fundamentos LLM, Azure AI Fundamentals, regresión, clasificación, clustering y recomendadores." },
  2: { nombre: "Backend, APIs y Docker", meses: "Meses 4–6 · Semanas 13–24", enfoque: "FastAPI, Neon, Docker, testing, contratos LLM y despliegue." },
  3: { nombre: "RAG, agentes y seguridad", meses: "Meses 7–9 · Semanas 25–36", enfoque: "RAG, embeddings, pgvector, Hugging Face Agents, LangGraph y prompt injection." },
  4: { nombre: "Producción y capstone", meses: "Meses 10–11 · Semanas 37–44", enfoque: "LangSmith, CI/CD, decisiones de arquitectura y capstone desplegado." },
};

// ===== Inglés en paralelo (2–4 h/semana; 24 bloques en total) =====
const INGLES = [
  {
    desde: 1,
    hasta: 4,
    curso: "A2 English for Developers",
    plataforma: "freeCodeCamp",
    nivel: "A2",
    horasSemana: "3 h",
    porQue: "Al empezar con Python tienes lenguaje nuevo que asimilar: 3 h semanales refuerzan vocabulario para describir código sin competir con el pensum. Incluye diálogos y examen gratuito (certificación en beta).",
    recursos: [
      ["Curso y examen A2", "https://www.freecodecamp.org/learn/a2-english-for-developers/"],
      ["Plan de estudios", "https://www.freecodecamp.org/news/freecodecamps-a2-english-for-developers-certification-is-now-live/"],
    ],
  },
  {
    desde: 13,
    hasta: 20,
    curso: "B1 English for Developers",
    plataforma: "freeCodeCamp",
    nivel: "B1",
    horasSemana: "3 h",
    porQue: "Con FastAPI y Docker documentas APIs y explicas decisiones técnicas; B1 entrena reuniones y opiniones. El examen es gratuito, aunque está en beta y requiere instalar la app de escritorio de freeCodeCamp.",
    recursos: [
      ["Currículo B1", "https://www.freecodecamp.org/learn/b1-english-for-developers/"],
      ["Examen de certificación B1", "https://www.freecodecamp.org/learn/b1-english-for-developers/en-b1-certification-exam/en-b1-certification-exam"],
      ["Plan de estudios", "https://www.freecodecamp.org/news/freecodecamps-b1-english-for-developers-certification-is-now-live/"],
    ],
  },
  {
    desde: 25,
    hasta: 36,
    curso: "English for IT 1",
    plataforma: "Cisco NetAcad",
    nivel: "De B1 a B2",
    horasSemana: "3–4 h",
    porQue: "RAG y agentes exigen inglés técnico B2 para leer documentación y escribir READMEs. El curso oficial es gratuito, dura 50 h y otorga un badge Credly: 12 semanas a 3–4 h lo cubren. El examen de certificación B2 se paga aparte.",
    recursos: [
      ["Curso English for IT 1", "https://www.netacad.com/courses/english-for-it1"],
      ["Badge Credly", "https://www.credly.com/org/cisco/badge/english-for-it-1"],
    ],
  },
];

function inglesDe(id) {
  return INGLES.find((modulo) => id >= modulo.desde && id <= modulo.hasta) || null;
}

// ===== Recursos de estudio por semana =====
const RECURSOS = {
  1: [
    ["Python · Tutorial oficial (introducción)", "https://docs.python.org/3/tutorial/introduction.html"],
    ["Python · Estructuras de control", "https://docs.python.org/3/tutorial/controlflow.html"],
  ],
  2: [
    ["Python · Estructuras de datos", "https://docs.python.org/3/tutorial/datastructures.html"],
    ["Python · Errores y excepciones", "https://docs.python.org/3/tutorial/errors.html"],
  ],
  3: [
    ["NumPy · Guía rápida", "https://numpy.org/doc/stable/user/quickstart.html"],
    ["pandas · 10 minutos", "https://pandas.pydata.org/docs/user_guide/10min.html"],
    ["scikit-learn · Primeros pasos", "https://scikit-learn.org/stable/getting_started.html"],
  ],
  4: [
    ["Prompt Engineering Guide · Introducción", "https://www.promptingguide.ai/introduction"],
    ["OpenAI · Salidas estructuradas", "https://platform.openai.com/docs/guides/structured-outputs"],
  ],
  5: [
    ["Microsoft Learn · Primeros pasos con IA", "https://learn.microsoft.com/en-us/training/paths/get-started-ai-apps-agents/"],
    ["scikit-learn · Modelos lineales", "https://scikit-learn.org/stable/modules/linear_model.html"],
    ["IBM · Machine Learning with Python", "https://cognitiveclass.ai/courses/machine-learning-with-python"],
  ],
  6: [
    ["Microsoft Learn · Guía de estudio AI-901", "https://aka.ms/AI901-StudyGuide"],
    ["scikit-learn · Métricas de regresión", "https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics"],
    ["scikit-learn · PolynomialFeatures", "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.PolynomialFeatures.html"],
  ],
  7: [
    ["Microsoft Learn · Examen AI-901", "https://learn.microsoft.com/en-us/credentials/certifications/exams/ai-901/"],
    ["scikit-learn · train_test_split", "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html"],
    ["scikit-learn · KNeighborsClassifier", "https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsClassifier.html"],
  ],
  8: [
    ["Microsoft Learn · Guía de estudio AI-901", "https://aka.ms/AI901-StudyGuide"],
    ["scikit-learn · Regresión logística", "https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression"],
    ["scikit-learn · Máquinas de vectores de soporte", "https://scikit-learn.org/stable/modules/svm.html"],
    ["scikit-learn · Validación cruzada", "https://scikit-learn.org/stable/modules/cross_validation.html"],
  ],
  9: [
    ["Microsoft Learn · Examen AI-901", "https://learn.microsoft.com/en-us/credentials/certifications/exams/ai-901/"],
    ["scikit-learn · K-Means", "https://scikit-learn.org/stable/modules/clustering.html#k-means"],
    ["scikit-learn · DBSCAN", "https://scikit-learn.org/stable/modules/clustering.html#dbscan"],
  ],
  10: [
    ["scikit-learn · Similitud coseno", "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html"],
    ["TensorFlow · Recomendadores (retrieval)", "https://www.tensorflow.org/recommenders/examples/basic_retrieval"],
    ["scikit-learn · Clustering jerárquico", "https://scikit-learn.org/stable/modules/clustering.html#hierarchical-clustering"],
  ],
  11: [
    ["Surprise · Librería de recomendadores", "https://surpriselib.com/"],
    ["scikit-learn · Errores comunes y data leakage", "https://scikit-learn.org/stable/common_pitfalls.html"],
  ],
  12: [
    ["IBM · Machine Learning with Python", "https://cognitiveclass.ai/courses/machine-learning-with-python"],
    ["scikit-learn · Guía de usuario", "https://scikit-learn.org/stable/user_guide.html"],
  ],
  13: [
    ["FastAPI · Tutorial en español", "https://fastapi.tiangolo.com/es/tutorial/"],
    ["FastAPI · Primeros pasos", "https://fastapi.tiangolo.com/es/tutorial/first-steps/"],
  ],
  14: [
    ["FastAPI · Request body", "https://fastapi.tiangolo.com/es/tutorial/body/"],
    ["Pydantic · Modelos", "https://pydantic.dev/docs/validation/latest/concepts/models/"],
  ],
  15: [
    ["asyncpg · Documentación", "https://magicstack.github.io/asyncpg/current/"],
    ["Neon · Conectar desde cualquier app", "https://neon.com/docs/connect/connect-from-any-app"],
    ["Neon · Guía de Python", "https://neon.com/docs/guides/python"],
  ],
  16: [
    ["scikit-learn · Persistencia de modelos", "https://scikit-learn.org/stable/model_persistence.html"],
    ["Joblib · Documentación", "https://joblib.readthedocs.io/en/stable/"],
    ["FastAPI · Tutorial en español", "https://fastapi.tiangolo.com/es/tutorial/"],
  ],
  17: [
    ["Docker · Get started", "https://docs.docker.com/get-started/"],
    ["FastAPI · Contenedores Docker", "https://fastapi.tiangolo.com/deployment/docker/"],
  ],
  18: [
    ["Docker · Compose", "https://docs.docker.com/compose/"],
    ["Docker · Compose getting started", "https://docs.docker.com/compose/gettingstarted/"],
  ],
  19: [
    ["pytest · Documentación", "https://docs.pytest.org/en/stable/"],
    ["FastAPI · Testing", "https://fastapi.tiangolo.com/tutorial/testing/"],
  ],
  20: [
    ["FastAPI · Aplicaciones grandes", "https://fastapi.tiangolo.com/tutorial/bigger-applications/"],
    ["FastAPI · Tutorial en español", "https://fastapi.tiangolo.com/es/tutorial/"],
  ],
  21: [
    ["FastAPI · Manejo de errores", "https://fastapi.tiangolo.com/tutorial/handling-errors/"],
    ["FastAPI · Background Tasks", "https://fastapi.tiangolo.com/tutorial/background-tasks/"],
    ["Python · Logging HOWTO", "https://docs.python.org/3/howto/logging.html"],
    ["FastAPI · CORS", "https://fastapi.tiangolo.com/tutorial/cors/"],
  ],
  22: [
    ["Railway · Desplegar FastAPI", "https://railway.com/guides/fastapi"],
    ["Render · Desplegar FastAPI", "https://render.com/docs/deploy-fastapi"],
  ],
  23: [
    ["FastAPI · Documentación en español", "https://fastapi.tiangolo.com/es/"],
    ["FastAPI · Esquemas OpenAPI", "https://fastapi.tiangolo.com/tutorial/openapi-documents/"],
    ["Docker · Compose", "https://docs.docker.com/compose/"],
  ],
  24: [
    ["LangChain · Instalación", "https://docs.langchain.com/oss/python/langchain/install"],
    ["LangChain · Inicio rápido", "https://docs.langchain.com/oss/python/langchain/quickstart"],
  ],
  25: [
    ["LangChain · Motor de búsqueda semántica", "https://docs.langchain.com/oss/python/langchain/knowledge-base"],
    ["LangChain · Chunking de documentos", "https://docs.langchain.com/oss/python/langchain/chunking"],
    ["LangChain · Cargadores de documentos", "https://docs.langchain.com/oss/python/integrations/document_loaders"],
  ],
  26: [
    ["pgvector · Repositorio y guía", "https://github.com/pgvector/pgvector"],
    ["Neon · Extensión pgvector", "https://neon.com/docs/extensions/pgvector"],
    ["LangChain · Embeddings", "https://docs.langchain.com/oss/python/integrations/embeddings"],
  ],
  27: [
    ["LangChain · Vector stores", "https://docs.langchain.com/oss/python/integrations/vectorstores"],
    ["LangChain · Retrievers", "https://docs.langchain.com/oss/python/integrations/retrievers"],
    ["LangChain · Optimización de retrieval", "https://docs.langchain.com/oss/python/langchain/retrieval-optimization"],
    ["pgvector · Operadores de distancia", "https://github.com/pgvector/pgvector#querying"],
  ],
  28: [
    ["LangChain · Motor de búsqueda semántica", "https://docs.langchain.com/oss/python/langchain/knowledge-base"],
    ["LangChain · Inicio rápido", "https://docs.langchain.com/oss/python/langchain/quickstart"],
  ],
  29: [
    ["LangSmith · Conceptos de evaluación", "https://docs.langchain.com/langsmith/evaluation-concepts"],
    ["LangSmith · Evaluación de RAG", "https://docs.langchain.com/langsmith/evaluate-rag-tutorial"],
  ],
  30: [
    ["LangChain · Desplegar", "https://docs.langchain.com/oss/python/langchain/deploy"],
    ["FastAPI · Documentación en español", "https://fastapi.tiangolo.com/es/"],
  ],
  31: [
    ["Hugging Face · Unit 1: Agents fundamentals", "https://huggingface.co/learn/agents-course/unit1/introduction"],
  ],
  32: [
    ["Hugging Face · Unit 2: Agentic frameworks", "https://huggingface.co/learn/agents-course/unit2/introduction"],
    ["smolagents · Documentación", "https://huggingface.co/docs/smolagents/index"],
  ],
  33: [
    ["Hugging Face · Unit 2: LangGraph", "https://huggingface.co/learn/agents-course/unit2/langgraph/introduction"],
    ["LangChain · Herramientas", "https://docs.langchain.com/oss/python/langchain/tools"],
    ["MCP · Model Context Protocol", "https://modelcontextprotocol.io"],
  ],
  34: [
    ["OWASP · Top 10 para LLM", "https://genai.owasp.org/llm-top-10/"],
    ["Simon Willison · Prompt injection", "https://simonwillison.net/2023/May/5/prompt-injection/"],
  ],
  35: [
    ["LangGraph · Agentic RAG", "https://docs.langchain.com/oss/python/langgraph/agentic-rag"],
    ["MCP · Model Context Protocol", "https://modelcontextprotocol.io"],
    ["pgvector · Repositorio y guía", "https://github.com/pgvector/pgvector"],
  ],
  36: [
    ["LangGraph · Agentic RAG", "https://docs.langchain.com/oss/python/langgraph/agentic-rag"],
    ["Hugging Face · Unit 2: Frameworks", "https://huggingface.co/learn/agents-course/unit2/introduction"],
  ],
  37: [
    ["LangSmith · Curso rápido", "https://academy.langchain.com/courses/quickstart-langsmith-essentials"],
    ["LangSmith · Observabilidad", "https://docs.langchain.com/langsmith/observability-quickstart"],
  ],
  38: [
    ["LangSmith · Curso rápido", "https://academy.langchain.com/courses/quickstart-langsmith-essentials"],
    ["LangSmith · Conceptos de evaluación", "https://docs.langchain.com/langsmith/evaluation-concepts"],
  ],
  39: [
    ["GitHub · Actions", "https://docs.github.com/en/actions"],
    ["GitHub · docker/build-push-action", "https://github.com/docker/build-push-action"],
  ],
  40: [
    ["Mermaid · Diagramas como código", "https://mermaid.js.org/intro/"],
    ["Microsoft · Azure Architecture Center", "https://learn.microsoft.com/en-us/azure/architecture/"],
  ],
  41: [
    ["LangChain · Desplegar", "https://docs.langchain.com/oss/python/langchain/deploy"],
    ["FastAPI · Documentación en español", "https://fastapi.tiangolo.com/es/"],
    ["MDN · Server-Sent Events (SSE)", "https://developer.mozilla.org/docs/Web/API/Server-sent_events/Using_server-sent_events"],
  ],
  42: [
    ["LangSmith · Conceptos de evaluación", "https://docs.langchain.com/langsmith/evaluation-concepts"],
    ["LangSmith · Evaluación de RAG", "https://docs.langchain.com/langsmith/evaluate-rag-tutorial"],
  ],
  43: [
    ["Docker · Documentación", "https://docs.docker.com/"],
    ["GitHub · Acerca de los README", "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"],
  ],
  44: [
    ["Railway · Desplegar FastAPI", "https://railway.com/guides/fastapi"],
    ["Render · Desplegar FastAPI", "https://render.com/docs/deploy-fastapi"],
    ["GitHub Pages · Publicar el caso de estudio", "https://docs.github.com/en/pages"],
  ],
};

const RUTA_EXPRESA = [
  {
    id: "sprint-1",
    titulo: "Python y LLM con salida estructurada",
    plan: "Semanas 1–4 del plan",
    duracion: "6–8 h/día",
    objetivo: "Sintaxis Python desde JS, pandas básico, prompts y salida JSON validada con Pydantic para dejar de depender de tutoriales.",
    entregable: "Script que llama a un LLM y devuelve JSON validado.",
    ingles: {
      etiqueta: "Inglés para desarrolladores · A2/B1 (30–45 min/día)",
      foco: "Vocabulario para describir código y leer documentación oficial.",
      enlace: ["freeCodeCamp · A2/B1 English", "https://www.freecodecamp.org/learn/a2-english-for-developers/"],
    },
    enlaces: [
      ["Python · Tutorial oficial", "https://docs.python.org/3/tutorial/introduction.html"],
      ["pandas · 10 minutos", "https://pandas.pydata.org/docs/user_guide/10min.html"],
      ["Prompt Engineering Guide", "https://www.promptingguide.ai/introduction"],
      ["OpenAI · Salidas estructuradas", "https://platform.openai.com/docs/guides/structured-outputs"],
    ],
  },
  {
    id: "sprint-2",
    titulo: "API resiliente, Neon, async, Docker y deploy",
    plan: "Semanas 13–15, 17–19 y 21–23 del plan",
    duracion: "6–8 h/día",
    objetivo: "FastAPI + Pydantic exponiendo tu flujo LLM, PostgreSQL (Neon), BackgroundTasks (async), retries/fallbacks, control básico de costes, pytest, Docker y despliegue real.",
    entregable: "API /health + /extract con LLM, Neon, tareas en segundo plano, tests en verde y deploy en Railway/Render.",
    ingles: {
      etiqueta: "Inglés para desarrolladores · B1 (30–45 min/día)",
      foco: "Documentar endpoints OpenAPI, commits y explicar decisiones técnicas.",
      enlace: ["freeCodeCamp · B1 English", "https://www.freecodecamp.org/learn/b1-english-for-developers/"],
    },
    enlaces: [
      ["FastAPI · Tutorial en español", "https://fastapi.tiangolo.com/es/tutorial/"],
      ["FastAPI · Background Tasks", "https://fastapi.tiangolo.com/tutorial/background-tasks/"],
      ["Pydantic · Modelos", "https://pydantic.dev/docs/validation/latest/concepts/models/"],
      ["Neon · Guía de Python", "https://neon.com/docs/guides/python"],
      ["Docker · Get started", "https://docs.docker.com/get-started/"],
      ["FastAPI · Testing", "https://fastapi.tiangolo.com/tutorial/testing/"],
      ["Railway · Desplegar FastAPI", "https://railway.com/guides/fastapi"],
    ],
  },
  {
    id: "sprint-3",
    titulo: "RAG asíncrono con citas, evaluación y seguridad",
    plan: "Semanas 24–30 y 34 del plan",
    duracion: "6–8 h/día",
    objetivo: "Ingesta asíncrona de PDFs, chunking, embeddings en Neon con pgvector, búsqueda semántica/híbrida, citas verificables, evaluación del retrieval y defensa contra prompt injection.",
    entregable: "Endpoint /ask con citas, ingesta en background, dataset de evaluación y 10 preguntas reales documentadas.",
    ingles: {
      etiqueta: "Inglés para desarrolladores · B1→B2 (30–45 min/día)",
      foco: "Leer documentación técnica de RAG, seguridad LLM y reportes de evaluación.",
      enlace: ["Cisco · English for IT 1", "https://www.netacad.com/courses/english-for-it1"],
    },
    enlaces: [
      ["LangChain · Motor de búsqueda", "https://docs.langchain.com/oss/python/langchain/knowledge-base"],
      ["LangChain · Chunking", "https://docs.langchain.com/oss/python/langchain/chunking"],
      ["Neon · Extensión pgvector", "https://neon.com/docs/extensions/pgvector"],
      ["LangSmith · Evaluación RAG", "https://docs.langchain.com/langsmith/evaluate-rag-tutorial"],
      ["OWASP · Top 10 para LLM", "https://genai.owasp.org/llm-top-10/"],
    ],
  },
  {
    id: "sprint-4",
    titulo: "Agente, MCP, costes, UI streaming y portafolio",
    plan: "Semanas 31–33 y 35–44 del plan",
    duracion: "6–8 h/día",
    objetivo: "Agente con herramientas y MCP (Model Context Protocol), model routing/caché/fallbacks, trazas en LangSmith, CI/CD y una UI web (HTML/CSS/JS) con streaming SSE conectada a tu API.",
    entregable: "App desplegada (API + UI SSE + Agente/RAG/MCP), métricas de coste/calidad, diagrama, README y demo de 3 min.",
    ingles: {
      etiqueta: "Inglés para desarrolladores · B2 técnico (30–45 min/día)",
      foco: "README profesional, arquitectura por escrito y defensa técnica en entrevista.",
      enlace: ["Cisco · English for IT 1", "https://www.netacad.com/courses/english-for-it1"],
    },
    enlaces: [
      ["Hugging Face · Unit 1", "https://huggingface.co/learn/agents-course/unit1/introduction"],
      ["LangGraph · Agentic RAG", "https://docs.langchain.com/oss/python/langgraph/agentic-rag"],
      ["MCP · Model Context Protocol", "https://modelcontextprotocol.io"],
      ["MDN · Server-Sent Events (SSE)", "https://developer.mozilla.org/docs/Web/API/Server-sent_events/Using_server-sent_events"],
      ["LangSmith · Curso rápido", "https://academy.langchain.com/courses/quickstart-langsmith-essentials"],
      ["GitHub · Actions", "https://docs.github.com/en/actions"],
    ],
  },
];

const CERTIFICADOS = [
  {
    id: "hf-ag",
    nombre: "Hugging Face Agents Course",
    tipo: "Certificado",
    costo: "gratis",
    prioridad: "Recomendado",
    nota: "Prioridad alta para AI Engineer: el quiz de Unit 1 da certificado de fundamentos; el curso completo pide caso de uso y reto final.",
    enlaces: [
      ["Curso", "https://huggingface.co/learn/agents-course"],
      ["Unit 1", "https://huggingface.co/learn/agents-course/unit1/introduction"],
    ],
  },
  {
    id: "ms-applied-skills-ai",
    nombre: "Microsoft Applied Skills (IA y Agentes)",
    tipo: "Credencial oficial",
    costo: "gratis",
    prioridad: "Recomendado",
    nota: "Prioridad alta: credenciales oficiales verificables de Microsoft 100% gratuitas basadas en laboratorios prácticos de IA y agentes (sin coste de examen).",
    enlaces: [
      ["Catálogo Applied Skills", "https://learn.microsoft.com/en-us/credentials/browse/?credential_types=applied%20skills"],
      ["Student Hub", "https://learn.microsoft.com/en-us/training/student-hub/credentials"],
    ],
  },
  {
    id: "fcc-py",
    nombre: "freeCodeCamp Python Certification",
    tipo: "Certificado",
    costo: "gratis",
    prioridad: "Recomendado",
    nota: "Prioridad alta: ruta python-v9 con examen gratuito verificable. Como vienes de JS, enfócate en proyectos y examen.",
    enlaces: [["Curso y examen", "https://www.freecodecamp.org/learn/python-v9/"]],
  },
  {
    id: "fcc-rdb",
    nombre: "freeCodeCamp Relational Databases",
    tipo: "Certificado",
    costo: "gratis",
    prioridad: "Recomendado",
    nota: "Prioridad alta: SQL y PostgreSQL gratuito; encaja directo con Neon y pgvector.",
    enlaces: [["Curso y examen", "https://www.freecodecamp.org/learn/relational-databases-v9/"]],
  },
  {
    id: "fcc-b1",
    nombre: "B1 English for Developers",
    tipo: "Certificado",
    costo: "gratis",
    prioridad: "Inglés",
    nota: "Examen gratuito en beta (requiere app de escritorio de freeCodeCamp). Ideal si ya lees documentación básica.",
    enlaces: [["Curso y examen", "https://www.freecodecamp.org/learn/b1-english-for-developers/"]],
  },
  {
    id: "cisco-eit1",
    nombre: "Cisco English for IT 1",
    tipo: "Badge Credly",
    costo: "gratis",
    prioridad: "Inglés",
    nota: "Badge Credly gratuito al completar el curso (50 h); el examen B2 se paga aparte.",
    enlaces: [
      ["Curso", "https://www.netacad.com/courses/english-for-it1"],
      ["Badge", "https://www.credly.com/org/cisco/badge/english-for-it-1"],
    ],
  },
  {
    id: "fcc-a2",
    nombre: "A2 English for Developers",
    tipo: "Certificado",
    costo: "gratis",
    prioridad: "Opcional",
    nota: "Examen gratuito de freeCodeCamp. Sáltalo si ya tienes base A2/B1 para ahorrar tiempo.",
    enlaces: [["Curso y examen", "https://www.freecodecamp.org/learn/a2-english-for-developers/"]],
  },
  {
    id: "langsmith-essentials",
    nombre: "LangSmith Essentials",
    tipo: "Curso",
    costo: "gratis",
    prioridad: "Práctico",
    nota: "Curso oficial de LangChain Academy; no expide certificado, pero enseña tracing y evals clave para entrevistas.",
    enlaces: [["Curso", "https://academy.langchain.com/courses/quickstart-langsmith-essentials"]],
  },
  {
    id: "ibm-ml",
    nombre: "IBM Machine Learning with Python",
    tipo: "Badge",
    costo: "gratis",
    prioridad: "Opcional",
    nota: "Da badge, no certificado. Útil solo si luego quieres reforzar ML clásico.",
    enlaces: [
      ["Curso", "https://cognitiveclass.ai/courses/machine-learning-with-python"],
      ["Badge", "https://cognitiveclass.ai/badges/machine-learning-python"],
    ],
  },
  {
    id: "ms-ai901",
    nombre: "Microsoft AI-901",
    tipo: "Examen",
    costo: "pago",
    nota: "Azure AI Fundamentals; AI-900 fue retirado y AI-901 es el examen vigente desde 15-04-2026.",
    enlaces: [
      ["Examen", "https://learn.microsoft.com/en-us/credentials/certifications/exams/ai-901/"],
      ["Guía de estudio", "https://aka.ms/AI901-StudyGuide"],
    ],
  },
  {
    id: "ms-ai103",
    nombre: "Microsoft AI-103",
    tipo: "Examen",
    costo: "pago",
    nota: "Azure AI Apps and Agents Developer Associate; reemplaza a AI-102 y encaja con agentes en Azure.",
    enlaces: [
      ["Examen", "https://learn.microsoft.com/en-us/credentials/certifications/exams/ai-103/"],
      ["Guía de estudio", "https://aka.ms/AI103-StudyGuide"],
    ],
  },
  {
    id: "langchain-lcae",
    nombre: "LangChain LCAE",
    tipo: "Examen",
    costo: "pago",
    nota: "$99 · 120 min · 40 preguntas · 28 para aprobar · online proctored · validez de 24 meses.",
    enlaces: [["Certificación", "https://academy.langchain.com/pages/certifications-lcae"]],
  },
  {
    id: "aws-ai-practitioner",
    nombre: "AWS Certified AI Practitioner",
    tipo: "Examen",
    costo: "pago",
    nota: "$100 · 90 min · 65 preguntas · disponible en español.",
    enlaces: [["Examen", "https://aws.amazon.com/certification/certified-ai-practitioner/"]],
  },
  {
    id: "aws-genai-pro",
    nombre: "AWS Generative AI Developer Professional",
    tipo: "Examen",
    costo: "pago",
    nota: "$300 · 180 min · 75 preguntas; opcional al final del proceso.",
    enlaces: [["Examen", "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/"]],
  },
  {
    id: "gcp-ml",
    nombre: "Google Cloud Machine Learning Engineer",
    tipo: "Examen",
    costo: "pago",
    nota: "$200 · 2 h; ahora incluye Gemini Enterprise Agent Platform.",
    enlaces: [["Certificación", "https://cloud.google.com/learn/certification/machine-learning-engineer"]],
  },
  {
    id: "nvidia-nca-genl",
    nombre: "NVIDIA NCA-GENL",
    tipo: "Examen",
    costo: "pago",
    nota: "$125 · 1 h · GenAI y LLMs; opcional y enfocado a evaluación técnica.",
    enlaces: [["Certificaciones NVIDIA", "https://www.nvidia.com/en-us/learn/certification/"]],
  },
];

function crearMapaInicial(items) {
  const mapa = {};
  items.forEach((item) => { mapa[item.id] = false; });
  return mapa;
}

const STORAGE_KEY = "ai-engineer-tracker";
const TEMA_KEY = "ai-engineer-tema";
const VISTA_KEY = "ai-engineer-vista";
const ESTADO_INICIAL = { completada: false, notas: "", horasReales: 0, inglesCompletada: false, horasIngles: 0 };
let state = {};
let filtroCertificados = "gratis";
let vistaActiva = "ruta";
let segmentosRibbon = [];
const semanasExpandidas = new Set();

function crearEstadoBase() {
  const base = {};
  SEED.forEach((s) => { base[s.id] = { ...ESTADO_INICIAL }; });
  base.ruta = crearMapaInicial(RUTA_EXPRESA);
  base.certificados = crearMapaInicial(CERTIFICADOS);
  return base;
}

function normalizarEstado(guardado) {
  const base = crearEstadoBase();
  if (!guardado || typeof guardado !== "object") return base;

  SEED.forEach((s) => {
    const prev = guardado[s.id];
    if (!prev || typeof prev !== "object") return;
    base[s.id] = {
      completada: Boolean(prev.completada),
      notas: typeof prev.notas === "string" ? prev.notas : "",
      horasReales: Math.max(0, Number(prev.horasReales) || 0),
      inglesCompletada: Boolean(prev.inglesCompletada),
      horasIngles: Math.max(0, Number(prev.horasIngles) || 0),
    };
  });

  RUTA_EXPRESA.forEach((bloque) => {
    base.ruta[bloque.id] = Boolean(guardado.ruta && guardado.ruta[bloque.id]);
  });
  CERTIFICADOS.forEach((certificado) => {
    base.certificados[certificado.id] = Boolean(guardado.certificados && guardado.certificados[certificado.id]);
  });
  return base;
}

function cargarEstado() {
  let guardado = null;
  try {
    guardado = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch (error) {
    console.warn("El progreso guardado estaba corrupto; se reinició.", error);
  }
  state = normalizarEstado(guardado);
  guardarEstado();
}

function guardarEstado() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("No se pudo guardar el progreso en localStorage.", error);
  }
}

function estadoDe(id) {
  if (!state[id] || typeof state[id] !== "object") state[id] = { ...ESTADO_INICIAL };
  return state[id];
}

function calcularProgreso() {
  const total = SEED.length;
  const done = SEED.filter((s) => estadoDe(s.id).completada).length;
  const pct = Math.round((done / total) * 100);
  const horas = SEED.reduce((acc, s) => acc + estadoDe(s.id).horasReales, 0);
  return { total, done, pct, horas };
}

function calcularRacha() {
  let racha = 0;
  for (const s of SEED) {
    if (estadoDe(s.id).completada) racha++;
    else break;
  }
  return racha;
}

function calcularProgresoIngles() {
  const total = INGLES.reduce((acc, modulo) => acc + (modulo.hasta - modulo.desde + 1), 0);
  const done = SEED.filter((s) => inglesDe(s.id) && estadoDe(s.id).inglesCompletada).length;
  const horas = SEED.reduce((acc, s) => acc + estadoDe(s.id).horasIngles, 0);
  return { total, done, horas };
}

function formatearHoras(horas) {
  return Number.isInteger(horas) ? String(horas) : horas.toFixed(1);
}

function construirRibbon() {
  const ribbon = document.getElementById("progress-ribbon");
  if (!ribbon) return;
  segmentosRibbon = SEED.map((semana) => {
    const segmento = document.createElement("button");
    segmento.type = "button";
    segmento.className = `ribbon-seg t${semana.trimestre}`;
    segmento.title = `Ir a Semana ${semana.id}: ${semana.materia}`;
    segmento.setAttribute("aria-label", `Ir a Semana ${semana.id}: ${semana.materia}`);
    segmento.addEventListener("click", () => irASemana(semana.id));
    ribbon.appendChild(segmento);
    return { elemento: segmento, id: semana.id };
  });
}

function renderDashboard() {
  const { total, done, pct, horas } = calcularProgreso();
  const ingles = calcularProgresoIngles();
  const ruta = progresoRuta();
  const certsGratis = CERTIFICADOS.filter((c) => c.costo === "gratis");
  const certsGratisDone = certsGratis.filter((c) => state.certificados[c.id]).length;

  document.getElementById("progress-pct").textContent = `${pct}%`;
  document.getElementById("weeks-done").textContent = `${done} / ${total}`;
  document.getElementById("hours-total").textContent = `${formatearHoras(horas)} h`;
  document.getElementById("streak").textContent = calcularRacha();
  document.getElementById("english-weeks-done").textContent = `${ingles.done} / ${ingles.total}`;
  document.getElementById("english-hours-total").textContent = `${formatearHoras(ingles.horas)} h`;

  const heroRuta = document.getElementById("hero-ruta-progress");
  if (heroRuta) heroRuta.textContent = `${ruta.done} / ${ruta.total}`;
  const heroCerts = document.getElementById("hero-certs-free");
  if (heroCerts) heroCerts.textContent = `${certsGratisDone} / ${certsGratis.length}`;

  [1, 2, 3, 4].forEach((t) => {
    const p = progresoTrimestre(t);
    const label = document.querySelector(`[data-tri-progress="${t}"]`);
    if (label) label.textContent = `${p.done}/${p.total}`;
    const bar = document.querySelector(`[data-tri-bar="${t}"]`);
    if (bar) bar.style.width = `${Math.round((p.done / p.total) * 100)}%`;
  });

  const ribbon = document.getElementById("progress-ribbon");
  if (ribbon) ribbon.setAttribute("aria-label", `Mapa de progreso: ${pct}% completado, ${done} de ${total} semanas`);
  const primeraPendiente = SEED.find((semana) => !estadoDe(semana.id).completada)?.id;
  segmentosRibbon.forEach(({ elemento, id }) => {
    elemento.classList.toggle("done", estadoDe(id).completada);
    elemento.classList.toggle("current", id === primeraPendiente);
  });
}

function recursosDe(semana) {
  const lista = (RECURSOS[semana.id] || []).slice();
  if (lista.length === 0 && semana.link) {
    lista.push(["Recurso del pensum", semana.link]);
  }
  return lista;
}

function hostDe(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch (error) {
    return "";
  }
}

function normalizarTexto(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function textoSemana(semana) {
  const est = estadoDe(semana.id);
  const partes = [
    `semana ${semana.id}`,
    `mes ${Math.ceil(semana.id / 4)}`,
    `trimestre ${semana.trimestre}`,
    semana.materia,
    semana.tema,
    semana.entregable,
    est.notas,
  ];
  recursosDe(semana).forEach(([nombre, url]) => partes.push(nombre, url));

  const ingles = inglesDe(semana.id);
  if (ingles) {
    partes.push(ingles.curso, ingles.plataforma, ingles.nivel, ingles.porQue);
    ingles.recursos.forEach(([nombre, url]) => partes.push(nombre, url));
  }

  return normalizarTexto(partes.join(" "));
}

function actualizarEstadoBusqueda(cantidad, busqueda) {
  const status = document.getElementById("search-status");
  const clear = document.getElementById("search-clear");
  if (clear) clear.hidden = !busqueda;
  if (status) {
    status.textContent = busqueda ? `${cantidad} de ${SEED.length} semanas` : `${SEED.length} semanas`;
  }
}

function progresoTrimestre(trimestre) {
  const semanas = SEED.filter((semana) => semana.trimestre === trimestre);
  return {
    total: semanas.length,
    done: semanas.filter((semana) => estadoDe(semana.id).completada).length,
  };
}

function sincronizarBotonPendientes() {
  const boton = document.getElementById("quick-pending");
  if (!boton) return;
  const activo = document.getElementById("filter-status").value === "pending";
  boton.setAttribute("aria-pressed", String(activo));
  boton.textContent = activo ? "Ver todas" : "Solo pendientes";
}

function actualizarProgresosTrimestre() {
  document.querySelectorAll(".trimester-group").forEach((grupo) => {
    const trimestre = Number(grupo.dataset.trimestre);
    const progreso = progresoTrimestre(trimestre);
    const etiqueta = grupo.querySelector(".trimester-progress");
    if (!etiqueta) return;
    etiqueta.textContent = `${progreso.done}/${progreso.total}`;
    etiqueta.setAttribute("aria-label", `${progreso.done} de ${progreso.total} semanas completadas en el trimestre ${trimestre}`);
  });
}

function renderizarEnlacesSecundarios(enlaces) {
  return enlaces
    .map(([nombre, url]) => `<a class="fast-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(nombre)}</span><small>${escapeHtml(hostDe(url))}</small></a>`)
    .join("");
}

function progresoRuta() {
  const total = RUTA_EXPRESA.length;
  const done = RUTA_EXPRESA.filter((bloque) => state.ruta[bloque.id]).length;
  return { total, done };
}

function progresoCertificados() {
  const total = CERTIFICADOS.length;
  const done = CERTIFICADOS.filter((certificado) => state.certificados[certificado.id]).length;
  return { total, done };
}

function renderRuta() {
  const contenedor = document.getElementById("ruta-list");
  if (!contenedor) return;
  const progreso = progresoRuta();
  const contador = document.getElementById("ruta-count");
  if (contador) contador.textContent = `${progreso.done} / ${progreso.total}`;

  contenedor.innerHTML = RUTA_EXPRESA.map((bloque, indice) => {
    const hecho = Boolean(state.ruta[bloque.id]);
    const inglesHtml = bloque.ingles
      ? `
        <div class="sprint-english">
          <span class="sprint-english-badge">${escapeHtml(bloque.ingles.etiqueta)}</span>
          <p class="sprint-english-focus">${escapeHtml(bloque.ingles.foco)}</p>
          <a class="english-resource" href="${escapeHtml(bloque.ingles.enlace[1])}" target="_blank" rel="noopener noreferrer">${escapeHtml(bloque.ingles.enlace[0])}</a>
        </div>`
      : "";
    return `
      <article class="sprint-card t${indice + 1}${hecho ? " done" : ""}" data-id="${escapeHtml(bloque.id)}">
        <div class="sprint-head">
          <span class="sprint-num">0${indice + 1}</span>
          <span class="sprint-plan">${escapeHtml(bloque.plan)}</span>
        </div>
        <h4 class="sprint-title">${escapeHtml(bloque.titulo)}</h4>
        <p class="sprint-objetivo">${escapeHtml(bloque.objetivo)}</p>
        <div class="sprint-entregable">
          <span>Entregable</span>
          <strong>${escapeHtml(bloque.entregable)}</strong>
        </div>
        ${inglesHtml}
        <div class="sprint-links">${renderizarEnlacesSecundarios(bloque.enlaces)}</div>
        <label class="toggle-wrap sprint-toggle">
          <input type="checkbox" class="toggle-ruta" data-id="${escapeHtml(bloque.id)}" ${hecho ? "checked" : ""} aria-label="Marcar bloque ${indice + 1} de la ruta exprés como completado">
          ${hecho ? "Bloque completado" : "Marcar bloque"}
        </label>
      </article>`;
  }).join("");

  contenedor.querySelectorAll(".toggle-ruta").forEach((chk) => {
    chk.addEventListener("change", (e) => {
      const id = e.target.dataset.id;
      state.ruta[id] = e.target.checked;
      guardarEstado();
      renderRuta();
      renderDashboard();
    });
  });
}

function renderCertificados() {
  const contenedor = document.getElementById("cert-list");
  if (!contenedor) return;
  const progreso = progresoCertificados();
  const contador = document.getElementById("cert-count");
  if (contador) contador.textContent = `${progreso.done} / ${progreso.total}`;

  document.querySelectorAll(".cert-filter").forEach((boton) => {
    boton.setAttribute("aria-pressed", String(boton.dataset.certFilter === filtroCertificados));
  });

  const visibles = CERTIFICADOS.filter((certificado) => filtroCertificados === "all" || certificado.costo === filtroCertificados);
  contenedor.innerHTML = visibles.map((certificado) => {
    const hecho = Boolean(state.certificados[certificado.id]);
    const etiquetaCosto = certificado.costo === "gratis" ? "Sin pago" : "De pago";
    const prioridadTag = certificado.prioridad
      ? `<span class="cert-priority${certificado.prioridad === "Recomendado" ? " is-top" : ""}">${escapeHtml(certificado.prioridad)}</span>`
      : "";
    return `
      <article class="cert-card ${certificado.costo}${hecho ? " done" : ""}" data-id="${escapeHtml(certificado.id)}">
        <div class="cert-top">
          <div class="cert-tags">
            <span class="cert-type">${escapeHtml(certificado.tipo)}</span>
            ${prioridadTag}
          </div>
          <span class="cert-cost">${etiquetaCosto}</span>
        </div>
        <h4 class="cert-name">${escapeHtml(certificado.nombre)}</h4>
        <p class="cert-note">${escapeHtml(certificado.nota)}</p>
        <div class="cert-links">${renderizarEnlacesSecundarios(certificado.enlaces)}</div>
        <label class="toggle-wrap cert-toggle">
          <input type="checkbox" class="toggle-cert" data-id="${escapeHtml(certificado.id)}" ${hecho ? "checked" : ""} aria-label="Marcar ${escapeHtml(certificado.nombre)} como conseguido">
          ${hecho ? "Conseguido" : "Marcar conseguido"}
        </label>
      </article>`;
  }).join("");

  contenedor.querySelectorAll(".toggle-cert").forEach((chk) => {
    chk.addEventListener("change", (e) => {
      const id = e.target.dataset.id;
      state.certificados[id] = e.target.checked;
      guardarEstado();
      renderCertificados();
      renderDashboard();
    });
  });
}

function cambiarVista(vista, hacerScroll, guardar) {
  const permitidas = ["ruta", "certificados", "pensum", "all"];
  vistaActiva = permitidas.includes(vista) ? vista : "ruta";

  document.querySelectorAll(".workspace-tab").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.view === vistaActiva));
  });

  document.querySelectorAll(".view-panel").forEach((panel) => {
    const visible = vistaActiva === "all" || panel.dataset.panel === vistaActiva;
    panel.classList.toggle("is-hidden", !visible);
  });

  if (guardar) {
    try {
      localStorage.setItem(VISTA_KEY, vistaActiva);
    } catch (error) {
      console.warn("No se pudo guardar la vista elegida.", error);
    }
  }

  if (hacerScroll) {
    const objetivo = vistaActiva === "all"
      ? document.getElementById("workspace-tabs")
      : document.querySelector(`.view-panel[data-panel="${vistaActiva}"]`);
    if (objetivo) {
      const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      objetivo.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "start" });
    }
  }
}

function irASemana(id) {
  if (vistaActiva !== "pensum" && vistaActiva !== "all") {
    cambiarVista("pensum", false, true);
  }
  document.getElementById("search-input").value = "";
  document.getElementById("filter-trimester").value = "all";
  document.getElementById("filter-month").value = "all";
  document.getElementById("filter-status").value = "all";
  semanasExpandidas.add(id);
  renderSemanas();

  requestAnimationFrame(() => {
    const tarjeta = document.querySelector(`.week-card[data-id="${id}"]`);
    if (!tarjeta) return;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    tarjeta.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "center" });
    tarjeta.classList.add("week-card-focus");
    setTimeout(() => tarjeta.classList.remove("week-card-focus"), 2200);
  });
}

function irASemanaActual() {
  const pendiente = SEED.find((semana) => !estadoDe(semana.id).completada);
  if (!pendiente) {
    if (vistaActiva !== "pensum" && vistaActiva !== "all") {
      cambiarVista("pensum", false, true);
    }
    document.getElementById("search-status").textContent = "Plan completado";
    return;
  }
  irASemana(pendiente.id);
}

function renderIngles(semana) {
  const ingles = inglesDe(semana.id);
  if (!ingles) return "";
  const est = estadoDe(semana.id);
  const recursos = ingles.recursos
    .map(([nombre, url]) => `<a class="english-resource" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(nombre)}</a>`)
    .join("");

  return `
    <div class="english-block${est.inglesCompletada ? " done" : ""}">
      <div class="english-head">
        <span class="english-badge">Inglés paralelo, ${escapeHtml(ingles.nivel)}</span>
        <span class="english-load">${escapeHtml(ingles.horasSemana)}/semana</span>
      </div>
      <div class="english-title">${escapeHtml(ingles.curso)} · ${escapeHtml(ingles.plataforma)}</div>
      <p class="english-why">${escapeHtml(ingles.porQue)}</p>
      <div class="english-resources">${recursos}</div>
      <div class="english-tracking">
        <label class="toggle-wrap">
          <input type="checkbox" ${est.inglesCompletada ? "checked" : ""} data-id="${semana.id}" class="toggle-english" aria-label="Marcar inglés de la semana ${semana.id} como completado">
          Inglés completado
        </label>
        <label class="english-hours">Horas de inglés<input type="number" min="0" step="0.5" inputmode="decimal" value="${est.horasIngles || 0}" data-id="${semana.id}" class="input-horas-ingles" aria-label="Horas de inglés de la semana ${semana.id}"></label>
      </div>
    </div>`;
}

function renderSemana(semana) {
  const est = estadoDe(semana.id);
  const mes = Math.ceil(semana.id / 4);
  const ingles = inglesDe(semana.id);
  const horasDia = Math.round(semana.horas / 5);
  const temas = semana.tema
    .split(" / ")
    .map((tema) => `<li>${escapeHtml(tema)}</li>`)
    .join("");
  const recursos = recursosDe(semana)
    .map(([nombre, url]) => `
      <li>
        <a class="resource-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
          <span class="resource-name">${escapeHtml(nombre)}</span>
          <span class="resource-host">${escapeHtml(hostDe(url))}</span>
        </a>
      </li>`)
    .join("");

  const planBadge = ingles
    ? `${semana.horas} h técnicas, ≈${horasDia} h/día`
    : `${semana.horas} h planificadas, ≈${horasDia} h/día`;
  const inglesBadge = ingles
    ? `<span class="week-badge week-badge-english">Inglés ${escapeHtml(ingles.horasSemana)}</span>`
    : "";
  const expandida = semanasExpandidas.has(semana.id);

  return `
    <article class="week-card t${semana.trimestre}${est.completada ? " done" : ""}${expandida ? "" : " is-collapsed"}" data-id="${semana.id}">
      <div class="week-header">
        <div class="week-info">
          <div class="week-kicker">
            <span class="week-badge">Mes ${mes}</span>
            <span class="week-badge">${planBadge}</span>
            ${inglesBadge}
          </div>
          <div class="week-title">Semana ${semana.id} · ${escapeHtml(semana.materia)}</div>
          <ul class="week-topics" aria-label="Temas de la semana ${semana.id}">${temas}</ul>
          <div class="week-deliverable-preview"><span>Entregable:</span> ${escapeHtml(semana.entregable)}</div>
        </div>
        <div class="week-actions">
          <label class="toggle-wrap">
            <input type="checkbox" ${est.completada ? "checked" : ""} data-id="${semana.id}" class="toggle-done" aria-label="Marcar semana ${semana.id} como completada">
            Completada
          </label>
          <button type="button" class="week-expand-btn" data-id="${semana.id}" aria-expanded="${expandida ? "true" : "false"}" aria-label="${expandida ? "Ocultar" : "Ver"} detalles de la semana ${semana.id}">
            ${expandida ? "Ocultar" : "Detalles"}
          </button>
        </div>
      </div>
      <div class="week-details">
        <div class="week-body">
          <label>Entregable<input type="text" value="${escapeHtml(semana.entregable)}" readonly></label>
          <label>Horas reales<input type="number" min="0" step="0.5" inputmode="decimal" value="${est.horasReales || 0}" data-id="${semana.id}" class="input-horas"></label>
          <label class="notes-field">Notas<textarea data-id="${semana.id}" class="input-notas" placeholder="Notas de la semana...">${escapeHtml(est.notas)}</textarea></label>
        </div>
        <div class="week-resources">
          <div class="resources-title">Recursos para estudiar</div>
          <ul class="resource-list">${recursos}</ul>
        </div>
        ${renderIngles(semana)}
      </div>
    </article>`;
}

function renderSemanas() {
  const contenedor = document.getElementById("weeks-list");
  sincronizarBotonPendientes();
  const filtroT = document.getElementById("filter-trimester").value;
  const filtroM = document.getElementById("filter-month").value;
  const filtroS = document.getElementById("filter-status").value;
  const busqueda = document.getElementById("search-input").value.trim();
  const terminos = normalizarTexto(busqueda).split(/\s+/).filter(Boolean);

  const visibles = SEED.filter((semana) => {
    const est = estadoDe(semana.id);
    const mes = Math.ceil(semana.id / 4);
    if (filtroT !== "all" && String(semana.trimestre) !== filtroT) return false;
    if (filtroM !== "all" && String(mes) !== filtroM) return false;
    if (filtroS === "done" && !est.completada) return false;
    if (filtroS === "pending" && est.completada) return false;
    if (terminos.length > 0) {
      const texto = textoSemana(semana);
      if (!terminos.every((termino) => texto.includes(termino))) return false;
    }
    return true;
  });

  actualizarEstadoBusqueda(visibles.length, busqueda);

  if (visibles.length === 0) {
    const hayFiltros = filtroT !== "all" || filtroM !== "all" || filtroS !== "all";
    let mensaje = "No hay semanas con estos filtros.";
    if (busqueda && hayFiltros) mensaje = "No hay semanas que coincidan con tu búsqueda y filtros.";
    else if (busqueda) mensaje = "No hay semanas que coincidan con tu búsqueda.";
    contenedor.innerHTML = `<p class="empty-state">${mensaje}</p>`;
    return;
  }

  const grupos = new Map();
  visibles.forEach((semana) => {
    if (!grupos.has(semana.trimestre)) grupos.set(semana.trimestre, []);
    grupos.get(semana.trimestre).push(semana);
  });

  let html = "";
  grupos.forEach((semanas, trimestre) => {
    const meta = TRIMESTRES[trimestre];
    const progreso = progresoTrimestre(trimestre);
    html += `
      <section class="trimester-group t${trimestre}" data-trimestre="${trimestre}">
        <header class="trimester-header">
          <div class="trimester-title">
            <span class="trimester-badge">T${trimestre}</span>
            ${escapeHtml(meta.nombre)}
          </div>
          <span class="trimester-progress" aria-label="${progreso.done} de ${progreso.total} semanas completadas en el trimestre ${trimestre}">${progreso.done}/${progreso.total}</span>
          <div class="trimester-meta">${escapeHtml(meta.meses)}</div>
          <div class="trimester-focus">${escapeHtml(meta.enfoque)}</div>
        </header>
        <div class="trimester-weeks">${semanas.map(renderSemana).join("")}</div>
      </section>`;
  });
  contenedor.innerHTML = html;

  contenedor.querySelectorAll(".toggle-done").forEach((chk) => {
    chk.addEventListener("change", (e) => {
      const id = Number(e.target.dataset.id);
      const est = estadoDe(id);
      est.completada = e.target.checked;
      guardarEstado();
      renderDashboard();
      actualizarProgresosTrimestre();

      if (filtroS === "all") {
        e.target.closest(".week-card")?.classList.toggle("done", est.completada);
      } else {
        renderSemanas();
      }
    });
  });

  contenedor.querySelectorAll(".input-horas").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      const id = Number(e.target.dataset.id);
      const valor = Number(e.target.value);
      estadoDe(id).horasReales = Number.isFinite(valor) && valor > 0 ? valor : 0;
      guardarEstado();
      renderDashboard();
    });
    inp.addEventListener("change", (e) => {
      e.target.value = estadoDe(Number(e.target.dataset.id)).horasReales;
    });
  });

  contenedor.querySelectorAll(".input-notas").forEach((ta) => {
    ta.addEventListener("input", (e) => {
      estadoDe(Number(e.target.dataset.id)).notas = e.target.value;
      guardarEstado();
    });
  });

  contenedor.querySelectorAll(".toggle-english").forEach((chk) => {
    chk.addEventListener("change", (e) => {
      const id = Number(e.target.dataset.id);
      const est = estadoDe(id);
      est.inglesCompletada = e.target.checked;
      guardarEstado();
      renderDashboard();
      e.target.closest(".english-block")?.classList.toggle("done", est.inglesCompletada);
    });
  });

  contenedor.querySelectorAll(".input-horas-ingles").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      const id = Number(e.target.dataset.id);
      const valor = Number(e.target.value);
      estadoDe(id).horasIngles = Number.isFinite(valor) && valor > 0 ? valor : 0;
      guardarEstado();
      renderDashboard();
    });
    inp.addEventListener("change", (e) => {
      e.target.value = estadoDe(Number(e.target.dataset.id)).horasIngles;
    });
  });

  contenedor.querySelectorAll(".week-expand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const card = btn.closest(".week-card");
      const ahoraExpandida = !semanasExpandidas.has(id);
      if (ahoraExpandida) semanasExpandidas.add(id);
      else semanasExpandidas.delete(id);
      if (card) card.classList.toggle("is-collapsed", !ahoraExpandida);
      btn.setAttribute("aria-expanded", String(ahoraExpandida));
      btn.setAttribute("aria-label", `${ahoraExpandida ? "Ocultar" : "Ver"} detalles de la semana ${id}`);
      btn.textContent = ahoraExpandida ? "Ocultar" : "Detalles";
      sincronizarBotonExpandir();
    });
  });

  sincronizarBotonExpandir();
}

function sincronizarBotonExpandir() {
  const boton = document.getElementById("toggle-expand-all");
  if (!boton) return;
  const tarjetas = Array.from(document.querySelectorAll("#weeks-list .week-card"));
  const todasAbiertas = tarjetas.length > 0 && tarjetas.every((card) => !card.classList.contains("is-collapsed"));
  boton.setAttribute("aria-pressed", String(todasAbiertas));
  boton.textContent = todasAbiertas ? "Compactar todo" : "Expandir todo";
}

function escapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function aplicarTema(tema, guardar) {
  const elegido = tema === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = elegido;
  document.querySelectorAll(".theme-option").forEach((boton) => {
    boton.setAttribute("aria-pressed", String(boton.dataset.theme === elegido));
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", elegido === "dark" ? "#030712" : "#f4f7fb");
  if (guardar) {
    try {
      localStorage.setItem(TEMA_KEY, elegido);
    } catch (error) {
      console.warn("No se pudo guardar el tema elegido.", error);
    }
  }
}

function inicializarTema() {
  aplicarTema(document.documentElement.dataset.theme, false);
  document.querySelectorAll(".theme-option").forEach((boton) => {
    boton.addEventListener("click", () => aplicarTema(boton.dataset.theme, true));
  });
}

function mostrarEstadoCopia(mensaje) {
  const estado = document.getElementById("backup-status");
  if (estado) estado.textContent = mensaje;
}

function exportarProgreso() {
  const datos = {
    app: "ai-engineer-tracker",
    version: 2,
    exportadoEn: new Date().toISOString(),
    tema: document.documentElement.dataset.theme,
    estado: state,
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" }));
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = `ai-engineer-tracker-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
  mostrarEstadoCopia("Copia descargada.");
}

function importarProgreso(evento) {
  const archivo = evento.target.files && evento.target.files[0];
  if (!archivo) return;
  const lector = new FileReader();
  lector.onload = () => {
    let datos;
    try {
      datos = JSON.parse(lector.result);
    } catch (error) {
      mostrarEstadoCopia("No se pudo leer el archivo.");
      return;
    }
    const estado = datos && typeof datos === "object" ? datos.estado : null;
    const valido = estado && typeof estado === "object" && SEED.some((semana) => estado[semana.id] && typeof estado[semana.id] === "object");
    if (!valido) {
      mostrarEstadoCopia("El archivo no contiene progreso válido.");
      return;
    }
    state = normalizarEstado(estado);
    guardarEstado();
    renderDashboard();
    renderRuta();
    renderCertificados();
    renderSemanas();
    if (datos.tema === "dark" || datos.tema === "light") aplicarTema(datos.tema, true);
    mostrarEstadoCopia("Progreso restaurado.");
  };
  lector.onerror = () => mostrarEstadoCopia("No se pudo leer el archivo.");
  lector.readAsText(archivo);
  evento.target.value = "";
}

function inicializarEfectosTech() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // 1. Red neuronal interactiva en canvas (reacciona al mouse)
  const canvas = document.getElementById("neural-canvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const pointer = { x: -9999, y: -9999, active: false };
    let ancho = 0;
    let alto = 0;
    let nodos = [];
    let rafId = 0;

    function configurarCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ancho = window.innerWidth;
      alto = window.innerHeight;
      canvas.width = Math.floor(ancho * dpr);
      canvas.height = Math.floor(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cantidad = ancho < 640 ? 24 : ancho < 1024 ? 36 : 48;
      if (nodos.length !== cantidad) {
        nodos = Array.from({ length: cantidad }, (_, i) => ({
          x: Math.random() * ancho,
          y: Math.random() * alto,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: 1.4 + (i % 3) * 0.65,
          alt: i % 3 === 0,
        }));
      }
    }

    function dibujar() {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, ancho, alto);
      const base = "167, 176, 190"; // neutro
      const accent = "47, 107, 255";  // #2F6BFF solo interacci?n cursor
      const distNodo = 135;
      const distMouse = 185;

      for (let i = 0; i < nodos.length; i++) {
        const n = nodos[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > ancho) n.vx *= -1;
        if (n.y < 0 || n.y > alto) n.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d > 24 && d < distMouse) {
            n.x += (dx / d) * 0.35;
            n.y += (dy / d) * 0.35;
          }
          if (d < distMouse) {
            const alpha = (1 - d / distMouse) * (oscuro ? 0.42 : 0.28);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${accent}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < nodos.length; j++) {
          const m = nodos[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < distNodo) {
            const alpha = (1 - d / distNodo) * (oscuro ? 0.18 : 0.12);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${base}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        const near = pointer.active && Math.hypot(pointer.x - n.x, pointer.y - n.y) < distMouse;
        ctx.fillStyle = near ? `rgba(${accent}, 0.55)` : `rgba(${base}, 0.32)`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(dibujar);
    }

    configurarCanvas();
    window.addEventListener("resize", configurarCanvas);
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });
    window.addEventListener("pointerleave", () => { pointer.active = false; });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !rafId) rafId = requestAnimationFrame(dibujar);
    });
    rafId = requestAnimationFrame(dibujar);
  }

  // 2. Spotlight reactivo y micro-inclinación 3D en tarjetas (delegado)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const selector = ".sprint-card, .cert-card, .tri-card, .week-card, .run-panel";
    let tarjetaActiva = null;

    function limpiarTarjeta() {
      if (!tarjetaActiva) return;
      tarjetaActiva.classList.remove("is-glowing");
      tarjetaActiva.style.removeProperty("--rx");
      tarjetaActiva.style.removeProperty("--ry");
      if (tarjetaActiva.classList.contains("run-panel")) {
        const visual = tarjetaActiva.closest(".hero-visual");
        if (visual) {
          visual.classList.remove("is-tilting");
          visual.style.removeProperty("--rx");
          visual.style.removeProperty("--ry");
        }
      }
      tarjetaActiva = null;
    }

    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const card = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (card !== tarjetaActiva) limpiarTarjeta();
      if (!card) return;

      tarjetaActiva = card;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x.toFixed(1)}px`);
      card.style.setProperty("--my", `${y.toFixed(1)}px`);
      card.classList.add("is-glowing");

      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      if (card.classList.contains("tri-card")) {
        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      } else if (card.classList.contains("run-panel")) {
        const visual = card.closest(".hero-visual");
        if (visual) {
          visual.style.setProperty("--rx", `${(rx * 0.7).toFixed(2)}deg`);
          visual.style.setProperty("--ry", `${(ry * 0.7).toFixed(2)}deg`);
          visual.classList.add("is-tilting");
        }
      }
    }, { passive: true });

    document.addEventListener("pointerleave", limpiarTarjeta);
  }
}

function init() {
  inicializarTema();
  inicializarEfectosTech();
  cargarEstado();
  const primeraPendiente = SEED.find((semana) => !estadoDe(semana.id).completada);
  if (primeraPendiente) semanasExpandidas.add(primeraPendiente.id);

  let vistaGuardada = "ruta";
  try {
    const saved = localStorage.getItem(VISTA_KEY);
    if (saved) vistaGuardada = saved;
  } catch (error) {}

  construirRibbon();
  renderDashboard();
  renderRuta();
  renderCertificados();
  renderSemanas();
  cambiarVista(vistaGuardada, false, false);

  document.querySelectorAll(".workspace-tab").forEach((tab) => {
    tab.addEventListener("click", () => cambiarVista(tab.dataset.view, false, true));
  });

  document.querySelectorAll("[data-switch-view]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      if (trigger.tagName === "A") e.preventDefault();
      cambiarVista(trigger.dataset.switchView, true, true);
    });
  });

  document.getElementById("filter-trimester").addEventListener("change", renderSemanas);
  document.getElementById("filter-month").addEventListener("change", renderSemanas);
  document.getElementById("filter-status").addEventListener("change", renderSemanas);
  document.getElementById("jump-next").addEventListener("click", irASemanaActual);
  document.getElementById("quick-pending").addEventListener("click", () => {
    const select = document.getElementById("filter-status");
    select.value = select.value === "pending" ? "all" : "pending";
    renderSemanas();
  });
  document.getElementById("toggle-expand-all")?.addEventListener("click", () => {
    const tarjetas = Array.from(document.querySelectorAll("#weeks-list .week-card"));
    const todasAbiertas = tarjetas.length > 0 && tarjetas.every((card) => !card.classList.contains("is-collapsed"));
    tarjetas.forEach((card) => {
      const id = Number(card.dataset.id);
      if (todasAbiertas) semanasExpandidas.delete(id);
      else semanasExpandidas.add(id);
    });
    renderSemanas();
  });

  const buscador = document.getElementById("search-input");
  const limpiar = document.getElementById("search-clear");
  buscador.addEventListener("input", renderSemanas);
  buscador.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && buscador.value) {
      buscador.value = "";
      renderSemanas();
    }
  });
  limpiar.addEventListener("click", () => {
    buscador.value = "";
    renderSemanas();
    buscador.focus();
  });
  document.querySelectorAll(".cert-filter").forEach((boton) => {
    boton.addEventListener("click", () => {
      filtroCertificados = boton.dataset.certFilter;
      renderCertificados();
    });
  });
  document.getElementById("export-progress").addEventListener("click", exportarProgreso);
  document.getElementById("import-progress").addEventListener("click", () => document.getElementById("import-file").click());
  document.getElementById("import-file").addEventListener("change", importarProgreso);
  document.querySelectorAll("[data-jump-trimester]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (vistaActiva !== "pensum" && vistaActiva !== "all") {
        cambiarVista("pensum", false, true);
      }
      const select = document.getElementById("filter-trimester");
      if (select) {
        select.value = btn.dataset.jumpTrimester;
        renderSemanas();
      }
      document.querySelector(".curriculum-wrap")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

document.addEventListener("DOMContentLoaded", init);