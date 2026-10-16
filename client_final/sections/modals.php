<!-- Modal AI Assistant -->
<div class="modal fade" id="modalChat" tabindex="-1" style="background: rgba(0,0,0,0.8); backdrop-filter: blur(5px);">
    <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 bg-transparent">
            <div class="chat-wrapper" style="border-radius:24px; overflow:hidden; box-shadow:0 30px 60px rgba(0,0,0,0.5);">
                <div class="chat-header d-flex align-items-center justify-content-between p-4" style="background: linear-gradient(135deg, var(--primary), var(--secondary)); color:white;">
                    <div class="d-flex align-items-center gap-3">
                        <div class="icon-2xl glass-box-sm">
                            <i class="bi bi-robot"></i>
                        </div>
                        <div>
                            <h5 class="mb-0 fw-bold">Summit AI Assistant 2026</h5>
                            <small class="opacity-75">Ask me anything about the summit</small>
                        </div>
                    </div>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="chat-body p-4 bg-white" id="chat_summit" style="height: 450px; overflow-y: auto;">
                    <div class="msg bot-msg d-flex gap-3 mb-4">
                        <div class="icon-lg bg-light rounded-circle flex-shrink-0">
                            <i class="bi bi-robot text-primary"></i>
                        </div>
                        <div class="msg-bubble p-3 rounded-4 shadow-sm bg-light" style="max-width:80%;">
                           Hello! I'm your AI assistant for the Algeria Job Summit 2026. How can I help you today?
                        </div>
                    </div>
                </div>
                <div class="chat-footer p-4 border-top bg-light">
                    <form id="chatForm" class="d-flex gap-2">
                        <input type="text" class="form-control form-control-lg border-0 shadow-sm" placeholder="Ask about schedule, registration, location..." style="border-radius:15px;">
                        <button class="btn btn-primary btn-icon rounded-circle shadow">
                            <i class="bi bi-send-fill"></i>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Background Shapes & Accents -->
<div class="bg-accents-wrapper">
    <div class="shape-blob blob-1"></div>
    <div class="shape-blob blob-2"></div>
    <div class="shape-blob blob-3"></div>
</div>
