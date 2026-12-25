window.MODELS = {
  "providers": {
    "infero":     { "name": "infero.net", "format": null, "endpoint": null, "cacheEndpoint": "/api/cache" },
    "google":     { "name": "Google AI", "format": "gemini", "endpoint": "https://generativelanguage.googleapis.com/v1beta/", "cacheEndpoint": "https://generativelanguage.googleapis.com/v1beta/cachedContents" },
    "openai":     { "name": "OpenAI", "format": "openai", "endpoint": "https://api.openai.com/v1/chat/completions" },
    "anthropic":  { "name": "Anthropic", "format": "anthropic", "endpoint": "https://api.anthropic.com/v1/messages" },
    "deepseek":   { "name": "DeepSeek", "format": "openai", "endpoint": "https://api.deepseek.com/v1/chat/completions" },
    "openrouter": { "name": "OpenRouter", "format": "openai", "endpoint": "https://openrouter.ai/api/v1/chat/completions" },
    "dashscope":  { "name": "Alibaba DashScope", "format": "openai", "endpoint": "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions" },
    "moonshot":   { "name": "Moonshot (Kimi)", "format": "openai", "endpoint": "https://api.moonshot.cn/v1/chat/completions" },
    "minimax":    { "name": "MiniMax", "format": "openai", "endpoint": "https://api.minimax.chat/v1/chat/completions" },
    "zhipu":      { "name": "Zhipu AI (GLM)", "format": "openai", "endpoint": "https://open.bigmodel.cn/api/paas/v4/chat/completions" },
    "nanogpt":    { "name": "NanoGPT", "format": "openai", "endpoint": "https://nano-gpt.com/api/v1/chat/completions" }
  },
  "models": [
    { "name": "codex/gpt-6-astra", "format": "openai", "from": {
      "infero": "codex/gpt-6-astra"}},
    { "name": "gemini-4-neon", "format": "gemini", "from": {
      "infero": "gemini-4-neon", "google": "gemini-4-neon", "openrouter": "google/gemini-4-neon" , "nanogpt": "google/gemini-4-neon"}},
    { "name": "gemini-4-hydrogen", "format": "gemini", "from": {
      "infero": "gemini-4-hydrogen", "google": "gemini-4-hydrogen", "openrouter": "google/gemini-4-hydrogen" , "nanogpt": "google/gemini-4-hydrogen"}},
    { "name": "gemini-4-carbon", "format": "gemini", "from": {
      "infero": "gemini-4-carbon", "google": "gemini-4-carbon", "openrouter": "google/gemini-4-carbon" , "nanogpt": "google/gemini-4-carbon"}},
    { "name": "gemini-4-argon", "format": "gemini", "from": {
      "infero": "gemini-4-argon", "google": "gemini-4-argon", "openrouter": "google/gemini-4-argon" , "nanogpt": "google/gemini-4-argon"}},
    { "name": "gemini-3.8-flash", "format": "gemini", "from": {
      "infero": "gemini-3.8-flash", "google": "gemini-3.8-flash", "openrouter": "google/gemini-3.8-flash" , "nanogpt": "google/gemini-3.8-flash"}},
    { "name": "gemini-3.5-flash", "format": "gemini", "from": {
      "infero": "gemini-3.5-flash", "google": "gemini-3.5-flash", "openrouter": "google/gemini-3.5-flash" , "nanogpt": "google/gemini-3.5-flash"}},
    { "name": "gemini-3.5-flash-lite", "format": "gemini", "from": {
      "infero": "gemini-3.5-flash-lite", "google": "gemini-3.5-flash-lite", "openrouter": "google/gemini-3.5-flash-lite" , "nanogpt": "google/gemini-3.5-flash-lite"}},
    { "name": "gemini-3.1-pro", "format": "gemini", "from": {
      "infero": "gemini-3.1-pro-preview", "google": "gemini-3.1-pro-preview", "openrouter": "google/gemini-3.1-pro-preview" , "nanogpt": "google/gemini-3.1-pro-preview"}},
    { "name": "gemini-3.1-flash-lite", "format": "gemini", "from": {
      "infero": "gemini-3.1-flash-lite", "google": "gemini-3.1-flash-lite", "openrouter": "google/gemini-3.1-flash-lite" , "nanogpt": "google/gemini-3.1-flash-lite"}},
    { "name": "gemini-3-flash", "format": "gemini", "from": {
      "infero": "gemini-3-flash-preview", "google": "gemini-3-flash-preview", "openrouter": "google/gemini-3-flash-preview" , "nanogpt": "google/gemini-3-flash-preview"}},
    { "name": "gpt-6.3-astra", "format": "openai", "stop": false, "from": {
      "openai": "gpt-6.3-astra", "openrouter": "openai/gpt-6.3-astra" , "nanogpt": "openai/gpt-6.3-astra"}},
    { "name": "gpt-6.2-astra-pro", "format": "openai", "stop": false, "from": {
      "openai": "gpt-6.2-astra-pro", "openrouter": "openai/gpt-6.2-astra-pro" , "nanogpt": "openai/gpt-6.2-astra-pro"}},
    { "name": "gpt-6.2-astra", "format": "openai", "stop": false, "from": {
      "openai": "gpt-6.2-astra", "openrouter": "openai/gpt-6.2-astra" , "nanogpt": "openai/gpt-6.2-astra"}},
    { "name": "gpt-6.2-sol-pro", "format": "openai", "stop": false, "from": {
      "openai": "gpt-6.2-sol-pro", "openrouter": "openai/gpt-6.2-sol-pro" , "nanogpt": "openai/gpt-6.2-sol-pro"}},
    { "name": "gpt-6.2-sol", "format": "openai", "stop": false, "from": {
      "openai": "gpt-6.2-sol", "openrouter": "openai/gpt-6.2-sol" , "nanogpt": "openai/gpt-6.2-sol"}},
    { "name": "gpt-6.1-terra-pro", "format": "openai", "stop": false, "from": {
      "openai": "gpt-6.1-terra-pro", "openrouter": "openai/gpt-6.1-terra-pro" , "nanogpt": "openai/gpt-6.1-terra-pro"}},
    { "name": "gpt-6.1-terra", "format": "openai", "stop": false, "from": {
      "openai": "gpt-6.1-terra", "openrouter": "openai/gpt-6.1-terra" , "nanogpt": "openai/gpt-6.1-terra"}},
    { "name": "gpt-6.1-sol-pro", "format": "openai", "stop": false, "from": {
      "openai": "gpt-6.1-sol-pro", "openrouter": "openai/gpt-6.1-sol-pro" , "nanogpt": "openai/gpt-6.1-sol-pro"}},
    { "name": "gpt-6.1-sol", "format": "openai", "stop": false, "from": {
      "openai": "gpt-6.1-sol", "openrouter": "openai/gpt-6.1-sol" , "nanogpt": "openai/gpt-6.1-sol"}},
    { "name": "gpt-5.4", "format": "openai", "stop": false, "from": {
      "openai": "gpt-5.4", "openrouter": "openai/gpt-5.4" , "nanogpt": "openai/gpt-5.4"}},
    { "name": "gpt-5.4-mini", "format": "openai", "stop": false, "from": {
      "openai": "gpt-5.4-mini", "openrouter": "openai/gpt-5.4-mini" , "nanogpt": "openai/gpt-5.4-mini"}},
    { "name": "gpt-5.4-nano", "format": "openai", "stop": false, "from": {
      "openai": "gpt-5.4-nano", "openrouter": "openai/gpt-5.4-nano" , "nanogpt": "openai/gpt-5.4-nano"}},
    { "name": "claude-fable-5.2", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "infero": "claude-fable-5-2", "anthropic": "claude-fable-5-2", "openrouter": "anthropic/claude-fable-5.2" , "nanogpt": "anthropic/claude-fable-5.2"}},
    { "name": "claude-fable-5.1", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "anthropic": "claude-fable-5-1", "openrouter": "anthropic/claude-fable-5.1" , "nanogpt": "anthropic/claude-fable-5.1"}},
    { "name": "claude-fable-5", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "anthropic": "claude-fable-5", "openrouter": "anthropic/claude-fable-5" , "nanogpt": "anthropic/claude-fable-5"}},
    { "name": "claude-opus-5.6", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "anthropic": "claude-opus-5-6", "openrouter": "anthropic/claude-opus-5.6" , "nanogpt": "anthropic/claude-opus-5.6"}},
    { "name": "claude-opus-5.5", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "infero": "claude-opus-5-5", "anthropic": "claude-opus-5-5", "openrouter": "anthropic/claude-opus-5.5" , "nanogpt": "anthropic/claude-opus-5.5"}},
    { "name": "claude-opus-5", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "infero": "claude-opus-5", "anthropic": "claude-opus-5", "openrouter": "anthropic/claude-opus-5" , "nanogpt": "anthropic/claude-opus-5"}},
    { "name": "claude-opus-4.8", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "anthropic": "claude-opus-4-8", "openrouter": "anthropic/claude-opus-4.8" , "nanogpt": "anthropic/claude-opus-4.8"}},
    { "name": "claude-opus-4.7", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "anthropic": "claude-opus-4-7", "openrouter": "anthropic/claude-opus-4.7" , "nanogpt": "anthropic/claude-opus-4.7"}},
    { "name": "claude-opus-4.6", "format": "anthropic", "maxContext": 128000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "from": {
      "anthropic": "claude-opus-4-6", "openrouter": "anthropic/claude-opus-4.6" , "nanogpt": "anthropic/claude-opus-4.6"}},
    { "name": "claude-sonnet-5.6", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "anthropic": "claude-sonnet-5-6", "openrouter": "anthropic/claude-sonnet-5.6" , "nanogpt": "anthropic/claude-sonnet-5.6"}},
    { "name": "claude-sonnet-5.5", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "infero": "claude-sonnet-5-5", "anthropic": "claude-sonnet-5-5", "openrouter": "anthropic/claude-sonnet-5.5" , "nanogpt": "anthropic/claude-sonnet-5.5"}},
    { "name": "claude-sonnet-5", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "infero": "claude-sonnet-5", "anthropic": "claude-sonnet-5", "openrouter": "anthropic/claude-sonnet-5" , "nanogpt": "anthropic/claude-sonnet-5"}},
    { "name": "claude-sonnet-4.6", "format": "anthropic", "from": {
      "anthropic": "claude-sonnet-4-6", "openrouter": "anthropic/claude-sonnet-4.6" , "nanogpt": "anthropic/claude-sonnet-4.6"}},
    { "name": "claude-haiku-5.5", "format": "anthropic", "maxContext": 1000000, "compress": { "at": 128000, "head": 0.1, "tail": 0.6 }, "thinkingMode": "adaptive", "from": {
      "infero": "claude-haiku-5-5", "anthropic": "claude-haiku-5-5", "openrouter": "anthropic/claude-haiku-5.5" , "nanogpt": "anthropic/claude-haiku-5.5"}},
    { "name": "claude-haiku-4.5", "format": "anthropic", "from": {
      "anthropic": "claude-haiku-4-5", "openrouter": "anthropic/claude-haiku-4.5" }},
    { "name": "deepseek-v4.1-flash", "format": "openai", "vision": false, "maxContext": 1000000, "from": {
      "deepseek": "deepseek-v4.1-flash", "openrouter": "deepseek/deepseek-v4.1-flash" , "nanogpt": "deepseek/deepseek-v4.1-flash"}},
    { "name": "deepseek-v3.2", "format": "openai", "vision": false, "maxContext": 128000, "from": {
      "deepseek": "deepseek-chat", "openrouter": "deepseek/deepseek-v3.2" , "nanogpt": "deepseek/deepseek-v3.2"}},
    { "name": "deepseek-v4-pro", "format": "openai", "vision": false, "maxContext": 1000000, "from": {
      "deepseek": "deepseek-v4-pro", "openrouter": "deepseek/deepseek-v4-pro" , "nanogpt": "deepseek/deepseek-v4-pro"}},
    { "name": "deepseek-v4-flash", "format": "openai", "vision": false, "maxContext": 1000000, "from": {
      "deepseek": "deepseek-v4-flash", "openrouter": "deepseek/deepseek-v4-flash" , "nanogpt": "deepseek/deepseek-v4-flash"}},
    { "name": "qwen4-max", "format": "openai", "maxContext": 128000, "vision": true, "from": {
      "dashscope": "qwen4-max", "openrouter": "qwen/qwen4-max" , "nanogpt": "qwen/qwen4-max"}},
    { "name": "qwen3.8-max-prime", "format": "openai", "maxContext": 128000, "vision": true, "from": {
      "dashscope": "qwen3.8-max-prime", "openrouter": "qwen/qwen3.8-max-prime" , "nanogpt": "qwen/qwen3.8-max-prime"}},
    { "name": "qwen3.8-flash", "format": "openai", "maxContext": 128000, "vision": true, "from": {
      "dashscope": "qwen3.8-flash", "openrouter": "qwen/qwen3.8-flash" , "nanogpt": "qwen/qwen3.8-flash"}},
    { "name": "qwen3.5-plus", "format": "openai", "maxContext": 128000, "vision": true, "from": {
      "dashscope": "qwen3.5-plus" , "nanogpt": "qwen/qwen3.5-plus"}},
    { "name": "qwen3.6-plus", "format": "openai", "maxContext": 128000, "vision": true, "from": {
      "dashscope": "qwen3.6-plus" }},
    { "name": "glm-5.4", "format": "openai", "maxContext": 131072, "vision": true, "from": {
      "zhipu": "glm-5.4", "openrouter": "z-ai/glm-5.4" , "nanogpt": "z-ai/glm-5.4"}},
    { "name": "glm-5.3", "format": "openai", "maxContext": 131072, "vision": true, "from": {
      "zhipu": "glm-5.3", "openrouter": "z-ai/glm-5.3" , "nanogpt": "z-ai/glm-5.3"}},
    { "name": "glm-5.3-flash", "format": "openai", "maxContext": 131072, "vision": true, "from": {
      "zhipu": "glm-5.3-flash", "openrouter": "z-ai/glm-5.3-flash" , "nanogpt": "z-ai/glm-5.3-flash"}},
    { "name": "glm-5", "format": "openai", "maxContext": 131072, "vision": true, "from": {
      "zhipu": "glm-5", "openrouter": "z-ai/glm-5" , "nanogpt": "z-ai/glm-5"}},
    { "name": "glm-5.1", "format": "openai", "maxContext": 131072, "vision": true, "from": {
      "dashscope": "glm-5.1", "openrouter": "z-ai/glm-5.1" , "nanogpt": "z-ai/glm-5.1"}},
    { "name": "glm-5.2", "format": "openai", "maxContext": 131072, "vision": false, "from": {
      "zhipu": "glm-5.2", "dashscope": "glm-5.2", "openrouter": "z-ai/glm-5.2" , "nanogpt": "z-ai/glm-5.2"}},
    { "name": "kimi-k3.2-flash", "format": "openai", "maxContext": 256000, "vision": true, "from": {
      "moonshot": "kimi-k3.2-flash", "openrouter": "moonshotai/kimi-k3.2-flash" , "nanogpt": "moonshotai/kimi-k3.2-flash"}},
    { "name": "kimi-k3.1-pro", "format": "openai", "maxContext": 256000, "vision": true, "from": {
      "moonshot": "kimi-k3.1-pro", "openrouter": "moonshotai/kimi-k3.1-pro" , "nanogpt": "moonshotai/kimi-k3.1-pro"}},
    { "name": "kimi-k3", "format": "openai", "maxContext": 256000, "vision": true, "from": {
      "moonshot": "kimi-k3", "openrouter": "moonshotai/kimi-k3" , "nanogpt": "moonshotai/kimi-k3"}},
    { "name": "kimi-k2.5", "format": "openai", "maxContext": 256000, "vision": true, "from": {
      "moonshot": "kimi-k2.5", "openrouter": "moonshotai/kimi-k2.5", "dashscope": "kimi-k2.5" , "nanogpt": "moonshotai/kimi-k2.5"}},
    { "name": "MiniMax-M4", "format": "openai", "maxContext": 256000, "vision": false, "from": {
      "minimax": "MiniMax-M4", "openrouter": "minimax/minimax-m4" , "nanogpt": "minimax/minimax-m4"}},
    { "name": "MiniMax-M3.1-flash", "format": "openai", "maxContext": 256000, "vision": false, "from": {
      "minimax": "MiniMax-M3.1-flash", "openrouter": "minimax/minimax-m3.1-flash" , "nanogpt": "minimax/minimax-m3.1-flash"}},
    { "name": "MiniMax-M3", "format": "openai", "maxContext": 256000, "vision": false, "from": {
      "minimax": "MiniMax-M3", "openrouter": "minimax/minimax-m3" , "nanogpt": "minimax/minimax-m3"}},
    { "name": "MiniMax-M2.5", "format": "openai", "maxContext": 256000, "vision": false, "from": {
      "minimax": "MiniMax-M2.5", "dashscope": "MiniMax-M2.5", "openrouter": "minimax/minimax-m2.5" , "nanogpt": "minimax/minimax-m2.5"}},
    { "name": "MiniMax-M2.7", "format": "openai", "maxContext": 256000, "vision": false, "from": {
      "minimax": "MiniMax-M2.7", "dashscope": "MiniMax/MiniMax-M2.7", "openrouter": "minimax/minimax-m2.7" , "nanogpt": "minimax/minimax-m2.7"}}
  ]
}
;
