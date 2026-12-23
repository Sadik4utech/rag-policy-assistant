# RAG Policy Assistant

Ask questions about a company policy and get an answer with its source section.

## How it works

`Angular UI → FastAPI /ask → embedding search → Gemini → answer + source`

1. The policy text is split into one chunk per section.
2. `all-MiniLM-L6-v2` finds the chunk closest in meaning to the question.
3. If the best score is below 0.3, the app replies "I don't know" without calling Gemini.
4. Otherwise Gemini answers using only that chunk.

## Tech stack

FastAPI, Angular, sentence-transformers, Google Gemini

## Run locally

You need Python, Node.js (LTS) and a Gemini API key.

### Backend

```powershell
cd rag-backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

Create `rag-backend/.env`:

```text
GEMINI_API_KEY=your-key
```

```powershell
fastapi dev main.py
```

### Frontend (in a second terminal)

```powershell
cd rag-ui
npm install
npx ng serve
```

Open http://localhost:4200

## Current limitations

- The policy text is a small sample written into `main.py`.
- Only the single best chunk is sent to the model.
- No automated evaluation yet.

It only answers to 'When leaves expires?'

## Next steps

- PDF upload
- 20-question evaluation set
- Hybrid search
