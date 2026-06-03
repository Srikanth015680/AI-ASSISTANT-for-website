(function () {

  // ─── Config ───────────────────────────────────────────────
  const script = document.currentScript;
  const userId = script?.dataset?.userId;
  const defaultTheme = "dark";
  let assistantConfig = null;

  // ─── Load CSS ─────────────────────────────────────────────
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://ai-assistant-for-website-3.onrender.com/assistant.css";
  document.head.appendChild(link);

  // ─── Create Popup ─────────────────────────────────────────
  const popup = document.createElement("div");
  popup.className = `shifra-popup theme-${defaultTheme}`;
  popup.innerHTML = `
    <div class="shifra-overlay"></div>
    <div class="shifra-content">
      <div class="shifra-top">
        <div class="shifra-orb-wrap">
          <div class="shifra-orb-glow"></div>
          <div class="shifra-orb"></div>
        </div>

        <h2 class="shifra-title">Hello! I'm Shifra AI</h2>

        <p class="shifra-sub">
          Your smart voice assistant.<br />
          Ask anything about your website.
        </p>

        <div class="shifra-status">Tap button to Speak</div>

        <div class="shifra-wave">
          <span></span><span></span><span></span>
          <span></span><span></span><span></span>
        </div>

        <div class="shifra-user-text"></div>
        <div class="shifra-ai-text"></div>
      </div>

      <div class="shifra-bottom">
        <button class="shifra-mic" aria-label="Start voice input">
          <img src="https://ai-assistant-for-website-3.onrender.com/mic.svg" alt="" class="shifra-mic-icon" />
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(popup);

  // ─── Floating Button ──────────────────────────────────────
  const button = document.createElement("button");
  button.className = `shifra-btn theme-${defaultTheme}`;
  button.setAttribute("aria-label", "Open Shifra AI assistant");
  button.innerHTML = `<img src="https://ai-assistant-for-website-3.onrender.com/logo.png" alt="" />`;
  document.body.appendChild(button);

  // ─── Toggle Popup ─────────────────────────────────────────
  let open = false;
  button.onclick = () => {
    open = !open;
    popup.style.display = open ? "flex" : "none";
    button.setAttribute("aria-expanded", open);
  };

  // ─── Load Assistant Config ────────────────────────────────
  const loadAssistant = async () => {
    try {
      const res = await fetch(`https://ai-assistant-for-website-2.onrender.com/api/assistant/config/${userId}`);
      const data = await res.json();
      if (data) {
        assistantConfig = data.user;
        applyConfig();
      }
    } catch (error) {
      console.error("Assistant Load Error:", error);
    }
  };

  const applyConfig = () => {
    if (!assistantConfig) return;

    popup.className = `shifra-popup theme-${assistantConfig.theme}`;
    button.className = `shifra-btn theme-${assistantConfig.theme}`;

    popup.querySelector(".shifra-title").textContent =
      `Hello! I'm ${assistantConfig.assistantName}`;

    popup.querySelector(".shifra-sub").innerHTML =
      `Welcome to ${assistantConfig.businessName}.<br />Ask anything about your website.`;
  };

  loadAssistant();

  // ─── Element References ───────────────────────────────────
  const status   = popup.querySelector(".shifra-status");
  const wave     = popup.querySelector(".shifra-wave");
  const userText = popup.querySelector(".shifra-user-text");
  const aiText   = popup.querySelector(".shifra-ai-text");
  const mic      = popup.querySelector(".shifra-mic");

  // ─── Text-to-Speech ───────────────────────────────────────
  const speak = (text) => {
    window.speechSynthesis.cancel();

    aiText.textContent = text;
    status.textContent = "AI Speaking...";
    wave.classList.add("active");

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang   = "hi-IN";
    speech.rate   = 1;
    speech.pitch  = 1;
    speech.volume = 1;

    speech.onend = () => {
      status.textContent = "Tap button to Speak";
      wave.classList.remove("active");
    };

    window.speechSynthesis.speak(speech);
  };

  // ─── Speech Recognition ───────────────────────────────────
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang            = "en-US";
    recognition.continuous      = false;
    recognition.interimResults  = false;

    mic.onclick = () => {
      wave.classList.add("active");
      status.textContent  = "Listening...";
      userText.textContent = "";
      aiText.textContent   = "";
      recognition.start();
    };

    recognition.onresult = async (e) => {
      const text = e.results[0][0].transcript;
      userText.textContent = "You: " + text;
      recognition.stop();

      await new Promise(r => setTimeout(r, 600));

      try {
        status.textContent = "Thinking...";

        const res = await fetch("https://ai-assistant-for-website-2.onrender.com/api/assistant/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, userId }),
        });

        const data = await res.json();

        if (data.success) {
          if (data.action === "navigate") {
            speak(data.response);
            setTimeout(() => { window.location.href = data.path; }, 1500);
          } else {
            speak(data.aiResponse);
          }
        } else {
          speak("Response error — please check your plan.");
        }

      } catch (error) {
        console.error("Ask error:", error);
        speak("AI server error.");
      }
    };

    recognition.onerror = () => {
      status.textContent = "Tap button to Speak";
      wave.classList.remove("active");
    };

  } else {
    status.textContent = "Speech recognition not supported in this browser.";
    mic.disabled = true;
  }

})();
