const defaultMermaidCode = `flowchart TD

subgraph Round1
A["Group A  
- Team 1  
- Team 2"]

B["Group B  
- Team 3  
- Team 4"]

C["Group C  
- Team 5  
- Team 6"]

D["Group D  
- Team 7  
- Team 8"]
end

subgraph Round2
E["Group E  
(Winner A) vs (Winner B)"]

F["Group F  
(Winner C) vs (Winner D)"]
end

subgraph Final
G["Final Group  
Winner E vs Winner F"]
end

A --> E
B --> E

C --> F
D --> F

E --> G
F --> G`;

export const _3DStyleArchitectureMap = `flowchart TD
    %% ---------------------------
    %% GLOBAL STYLES (3Dish effect)
    %% ---------------------------
    classDef layer fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#e0f2fe;
    classDef box fill:#1e293b,stroke:#38bdf8,stroke-width:1.5px,color:#f0f9ff;
    classDef shadow fill:#0b111b,stroke:none;

    %% ---------------------------
    %% LAYER 1 — Client Layer
    %% ---------------------------
    subgraph CLIENT_LAYER["💠 Client Layer (Next.js + EventSource)"]
        class CLIENT_LAYER layer

        CLIENT_UI["Next.js UI  
        <br/>📦 Pages / Components  
        <br/>🧩 Mermaid Visualizer  
        <br/>⚡ Real-time updates"]
        class CLIENT_UI box

        EVENT_SOURCE["EventSource Stream  
        <br/>🔄 Server → Client Live Tokens"]
        class EVENT_SOURCE box

        CLIENT_UI -->|subscribe| EVENT_SOURCE:::shadow
    end

    %% ---------------------------
    %% LAYER 2 — API Gateway
    %% ---------------------------
    subgraph API_GATEWAY["🛰️ API Gateway Layer"]
        class API_GATEWAY layer

        FASTAPI["FastAPI HTTP Layer  
        <br/>📘 REST  
        <br/>📡 Streaming endpoints  
        <br/>🔐 Auth / JWT"]
        class FASTAPI box

        LANGCHAIN_ROUTER["LangChain Router  
        <br/>🔗 Model selector  
        <br/>🧠 Pipeline orchestrator"]
        class LANGCHAIN_ROUTER box

        FASTAPI -->|request| LANGCHAIN_ROUTER:::shadow
    end

    %% ---------------------------
    %% LAYER 3 — LLM + Embedding Layer
    %% ---------------------------
    subgraph LLM_LAYER["🧠 LLM + Embedding Layer"]
        class LLM_LAYER layer

        GROQ_API["Groq API  
        <br/>⚡ Ultra-fast LLaMA inference"]
        class GROQ_API box

        HF_MODELS["HuggingFace Models  
        <br/>🔤 Embedding  
        <br/>🔍 Classification  
        <br/>🎯 Reranking"]
        class HF_MODELS box

        LANGCHAIN_ROUTER -->|LLM call| GROQ_API
        LANGCHAIN_ROUTER -->|Embedding call| HF_MODELS
    end

    %% ---------------------------
    %% LAYER 4 — Vector DB Layer
    %% ---------------------------
    subgraph DB_LAYER["🗂️ Vector Storage Layer"]
        class DB_LAYER layer

        PINECONE["Pinecone  
        <br/>🔎 Vector search  
        <br/>📈 HNSW / IVF  
        <br/>🧬 Metadata filters"]
        class PINECONE box

        HF_MODELS -->|store embeddings| PINECONE
        LANGCHAIN_ROUTER -->|query| PINECONE:::shadow
    end

    %% ---------------------------
    %% LAYER 5 — Streaming Engine Layer
    %% ---------------------------
    subgraph STREAM_LAYER["🌊 Streaming Engine Layer"]
        class STREAM_LAYER layer

        STREAM_GENERATOR["LangChain Stream  
        <br/>🌀 Token streaming  
        <br/>📤 Chunk processors  
        <br/>🪄 Realtime cleaning"]
        class STREAM_GENERATOR box

        FASTAPI -->|yield tokens| STREAM_GENERATOR
        STREAM_GENERATOR -->|SSE Stream| EVENT_SOURCE
    end

    %% ---------------------------
    %% LAYER 6 — Storage / Logs
    %% ---------------------------
    subgraph STORAGE_LAYER["🗄️ Logging + Storage Layer"]
        class STORAGE_LAYER layer

        MONGODB["MongoDB  
        <br/>📦 User / Event data  
        <br/>🧾 Logs / History"]
        class MONGODB box

        FASTAPI --> MONGODB
    end

    %% ---------------------------
    %% 3D Shadow Blocks (illusion)
    %% ---------------------------
    eventSourceShadow[ ]:::shadow
    fastapiShadow[ ]:::shadow
    llmShadow[ ]:::shadow`;

export { defaultMermaidCode };
