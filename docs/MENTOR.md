# AlgoMentor

Guests can open AlgoMentor in a regular coding workspace or select a topic on the [dedicated tutor page](https://algoascend.vercel.app/learn/mentor). The guided modes use the challenge hints, authored complexity targets, and the most recent judge verdict. Timed contest workspaces and code-from-memory sessions hide the tutor.

## On-device AI

Open **Ask on-device AI**, choose a teaching mode, and type a question. The first use downloads about 290 MB of model files and requires WebGPU on a compatible browser and device. Later requests can reuse the browser cache. The application runs inference in a worker using the typed question and public challenge context. It does not attach drafts, notes, hidden tests, or progress. The model download comes from Hugging Face and GitHub.

Generated replies are labeled and shown as plain text. The judge is the source of execution results. On devices that cannot load or run the model, use the guided modes for authored help.

- [WebLLM runtime](https://webllm.mlc.ai/docs/user/basic_usage.html)
- [Qwen2.5-Coder model files](https://huggingface.co/mlc-ai/Qwen2.5-Coder-0.5B-Instruct-q4f32_1-MLC)

## Optional hosted provider

Set `MENTOR_CHAT_URL` to a full OpenAI-compatible chat completions endpoint and set `MENTOR_MODEL`. Add `MENTOR_API_KEY` if the service requires bearer authentication. Choose a model and endpoint that accept `messages` and `max_completion_tokens`.

The workspace discloses which context it sends. The model has no tools and no access to the execution service. The application limits requests, input and output size, and waiting time. Set a provider spending cap and shared quotas before enabling paid inference for a public deployment.
