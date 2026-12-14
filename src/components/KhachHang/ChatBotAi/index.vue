<template>
    <div class="smarttrip-chatbot-root">
        <!-- Floating Launcher Button -->
        <button
            v-if="!isOpen"
            type="button"
            class="chatbot-launcher-btn shadow-lg"
            @click="toggleOpen"
            title="Trò chuyện cùng Trợ lý AI SmartTrip"
        >
            <i class="bx bx-bot font-24"></i>
            <span class="launcher-label d-none d-sm-inline">Trợ lý</span>
        </button>

        <!-- Chat Window -->
        <transition name="chatbot-pop">
            <div v-if="isOpen" class="chatbot-panel card border-0 shadow-lg overflow-hidden">
                <!-- Header -->
                <div class="chatbot-header text-white d-flex justify-content-between align-items-center px-3 py-3">
                    <div class="d-flex align-items-center gap-2 min-w-0">
                        <div class="chatbot-avatar-circle flex-shrink-0">
                            <i class="bx bx-bot font-20"></i>
                        </div>
                        <div class="min-w-0">
                            <div class="fw-bold font-14 text-truncate">Trợ lý SmartTrip Đà Nẵng</div>
                            <div class="font-10 opacity-75 text-truncate">
                                Gợi ý địa điểm, tour &amp; lịch trình từ CSDL
                            </div>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 flex-shrink-0">
                        <button
                            v-if="messages.length"
                            type="button"
                            class="btn btn-sm btn-outline-light rounded-pill px-2 py-1 font-11"
                            @click="clearChat"
                            title="Bắt đầu cuộc trò chuyện mới"
                        >
                            Làm mới
                        </button>
                        <button
                            type="button"
                            class="btn btn-sm text-white p-1 lh-1 border-0 bg-transparent"
                            @click="isOpen = false"
                            title="Thu gọn"
                        >
                            <i class="bx bx-x font-22"></i>
                        </button>
                    </div>
                </div>

                <!-- Messages Body -->
                <div ref="chatBody" class="chatbot-body overflow-auto d-flex flex-column gap-2 p-3">
                    <!-- Quick Prompts on Empty State -->
                    <div v-if="messages.length === 0" class="text-center my-auto px-2">
                        <div class="welcome-bot-icon mx-auto mb-2">
                            <i class="bx bx-sparkles font-26"></i>
                        </div>
                        <p class="fw-semibold text-dark font-13 mb-1">
                            Xin chào! Mình có thể giúp gì cho chuyến đi Đà Nẵng của bạn?
                        </p>
                        <p class="text-muted font-11 mb-3">
                            Chọn nhanh gợi ý bên dưới hoặc đặt câu hỏi về điểm đến, tour, giá vé.
                        </p>
                        <div class="d-flex flex-wrap justify-content-center gap-1">
                            <button
                                v-for="(q, idx) in quickPrompts"
                                :key="idx"
                                type="button"
                                class="btn btn-sm btn-outline-primary rounded-pill font-11 px-3 py-1"
                                @click="sendMessage(q)"
                            >
                                {{ q }}
                            </button>
                        </div>
                    </div>

                    <!-- Conversation List -->
                    <div
                        v-for="(msg, index) in messages"
                        :key="index"
                        :class="['d-flex flex-column', msg.role === 'user' ? 'align-items-end' : 'align-items-start']"
                    >
                        <div
                            :class="[
                                'chat-bubble px-3 py-2',
                                msg.role === 'user' ? 'chat-bubble-user text-white' : 'chat-bubble-bot border text-dark'
                            ]"
                        >
                            <template v-if="msg.role === 'assistant' && msg.places && msg.places.length">
                                <template v-for="(part, pIdx) in parseMessageParts(msg)" :key="pIdx">
                                    <button
                                        v-if="part.type === 'place'"
                                        type="button"
                                        class="inline-place-link"
                                        :title="'Xem chi tiết ' + part.place.ten_dia_diem"
                                        @click="goToPlace(part.place)"
                                    >
                                        <i class="bx bx-map-pin"></i>
                                        <span>{{ part.text }}</span>
                                    </button>
                                    <span v-else>{{ part.text }}</span>
                                </template>
                            </template>
                            <template v-else>{{ msg.content }}</template>
                        </div>

                        <!-- Related Places from DB -->
                        <div v-if="msg.places && msg.places.length" class="d-flex gap-2 overflow-auto w-100 mt-2 pb-1">
                            <div
                                v-for="place in msg.places"
                                :key="place.ma_dia_diem"
                                class="chat-rec-card p-2 flex-shrink-0 border bg-white d-flex flex-column justify-content-between"
                                @click="goToPlace(place)"
                            >
                                <div>
                                    <div v-if="place.hinh_anh" class="chat-place-thumb-wrap mb-1">
                                        <img :src="place.hinh_anh" :alt="place.ten_dia_diem" class="chat-place-thumb" loading="lazy" />
                                    </div>
                                    <div class="fw-bold text-truncate font-12 text-dark" :title="place.ten_dia_diem">{{ place.ten_dia_diem }}</div>
                                    <div class="text-muted text-truncate font-11 mb-1" :title="place.dia_chi">{{ place.dia_chi || 'Đà Nẵng' }}</div>
                                    <div class="d-flex align-items-center justify-content-between gap-1 mb-1">
                                        <span class="badge bg-warning text-dark font-10 rounded-pill">
                                            ★ {{ place.rating || 4.8 }}
                                        </span>
                                        <span class="font-10 fw-semibold text-primary">
                                            {{ place.gia_tham_khao > 0 ? formatVnd(place.gia_tham_khao) : 'Miễn phí' }}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    class="btn btn-xs btn-place-detail w-100 rounded-pill font-10 fw-bold mt-1 d-flex align-items-center justify-content-center gap-1"
                                    @click.stop="goToPlace(place)"
                                >
                                    <span>Xem chi tiết</span>
                                    <i class="bx bx-right-arrow-alt font-12"></i>
                                </button>
                            </div>
                        </div>

                        <!-- Related Tours from DB -->
                        <div v-if="msg.tours && msg.tours.length" class="d-flex gap-2 overflow-auto w-100 mt-1 pb-1">
                            <div
                                v-for="tour in msg.tours"
                                :key="tour.ma_tour"
                                class="chat-rec-card chat-tour-card p-2 flex-shrink-0 border bg-white"
                                @click="goToTour(tour)"
                            >
                                <div class="font-10 fw-bold text-teal text-uppercase mb-1">
                                    <i class="bx bx-package me-1"></i>Tour {{ tour.so_ngay || 1 }} Ngày
                                </div>
                                <div class="fw-bold text-truncate font-12 text-dark">{{ tour.ten_tour }}</div>
                                <div class="d-flex align-items-center justify-content-between mt-1 pt-1 border-top">
                                    <span class="font-11 fw-bold text-danger">{{ formatVnd(tour.gia_nguoi_lon) }}</span>
                                    <span class="font-10 fw-semibold text-teal">Đặt tour →</span>
                                </div>
                            </div>
                        </div>

                        <!-- Clickable Quick Navigation Actions -->
                        <div v-if="msg.actions && msg.actions.length" class="d-flex flex-wrap gap-1 w-100 mt-1">
                            <button
                                v-for="(act, aIdx) in msg.actions"
                                :key="aIdx"
                                type="button"
                                class="btn btn-sm btn-light border rounded-pill font-11 px-2 py-1 d-inline-flex align-items-center gap-1 text-primary fw-semibold"
                                @click="goToAction(act)"
                            >
                                <i v-if="act.icon" :class="['bx', act.icon]"></i>
                                <span>{{ act.label }}</span>
                                <i class="bx bx-right-arrow-alt"></i>
                            </button>
                        </div>
                    </div>

                    <!-- Typing indicator -->
                    <div v-if="loading" class="d-flex align-items-center gap-2 text-muted font-12 fst-italic px-1">
                        <span class="spinner-border spinner-border-sm text-primary" role="status"></span>
                        <span>Đang tìm gợi ý phù hợp...</span>
                    </div>
                </div>

                <!-- Input Footer -->
                <form @submit.prevent="sendMessage()" class="chatbot-footer p-2 px-3 bg-white border-top d-flex align-items-center gap-2">
                    <input
                        v-model="input"
                        type="text"
                        class="form-control form-control-sm rounded-pill px-3"
                        placeholder="Hỏi về điểm đến, tour, lịch trình..."
                        maxlength="500"
                        :disabled="loading"
                    />
                    <button
                        type="submit"
                        class="btn btn-primary btn-sm rounded-pill px-3 fw-semibold flex-shrink-0"
                        :disabled="loading || !input.trim()"
                    >
                        <i class="bx bx-send"></i>
                    </button>
                </form>
            </div>
        </transition>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'ChatBotAiComponent',
    data() {
        return {
            isOpen: false,
            input: '',
            loading: false,
            messages: [],
            quickPrompts: [
                'Lập lịch trình Đà Nẵng - Hội An 2 ngày ngân sách 3 triệu',
                'Cầu Rồng mấy giờ phun lửa và xem ở đâu đẹp?',
                'Gợi ý lịch trình Đà Nẵng 3N2Đ gia đình có trẻ nhỏ',
                'Quán hải sản ăn tối ngon gần biển Mỹ Khê',
                'Khách sạn gần biển Mỹ Khê giá dưới 1 triệu/đêm',
                'Có tour Cù Lao Chàm hoặc Bà Nà Hills 1 ngày không?',
                'Địa điểm tham quan miễn phí & check-in đẹp ở Đà Nẵng'
            ]
        };
    },
    methods: {
        toggleOpen() {
            this.isOpen = !this.isOpen;
            if (this.isOpen) {
                this.scrollToBottom();
            }
        },
        async scrollToBottom() {
            await this.$nextTick();
            if (this.$refs.chatBody) {
                this.$refs.chatBody.scrollTop = this.$refs.chatBody.scrollHeight;
            }
        },
        clearChat() {
            this.messages = [];
        },
        formatVnd(val) {
            const num = Number(val || 0);
            if (!num) return '0đ';
            return new Intl.NumberFormat('vi-VN').format(num) + 'đ';
        },
        parseMessageParts(msg) {
            const text = String(msg?.content || '');
            const places = Array.isArray(msg?.places) ? msg.places : [];
            if (!text || places.length === 0) {
                return [{ type: 'text', text }];
            }

            const candidates = [];
            for (const place of places) {
                const fullName = String(place?.ten_dia_diem || '').trim();
                if (!fullName) continue;
                candidates.push({ term: fullName, place });
                const shortMatch = fullName.match(/^([^-–(]+)/);
                if (shortMatch && shortMatch[1]) {
                    const shortName = shortMatch[1].trim();
                    if (shortName.length >= 4 && shortName.toLowerCase() !== fullName.toLowerCase()) {
                        candidates.push({ term: shortName, place });
                    }
                }
            }

            if (candidates.length === 0) {
                return [{ type: 'text', text }];
            }

            candidates.sort((a, b) => b.term.length - a.term.length);
            const escapedTerms = candidates.map(c => c.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
            const regex = new RegExp(`(${escapedTerms.join('|')})`, 'gi');

            const parts = [];
            let lastIdx = 0;
            let match;
            while ((match = regex.exec(text)) !== null) {
                if (match.index > lastIdx) {
                    parts.push({ type: 'text', text: text.slice(lastIdx, match.index) });
                }
                const matchedText = match[0];
                const found = candidates.find(c => c.term.toLowerCase() === matchedText.toLowerCase());
                if (found) {
                    parts.push({ type: 'place', text: matchedText, place: found.place });
                } else {
                    parts.push({ type: 'text', text: matchedText });
                }
                lastIdx = regex.lastIndex;
            }
            if (lastIdx < text.length) {
                parts.push({ type: 'text', text: text.slice(lastIdx) });
            }

            return parts.length ? parts : [{ type: 'text', text }];
        },
        goToPlace(place) {
            if (!place?.ma_dia_diem) return;
            this.isOpen = false;
            this.$router.push({ path: '/client/chi-tiet-danh-gia', query: { id: place.ma_dia_diem } });
        },
        goToTour(tour) {
            if (!tour?.ma_tour) return;
            this.isOpen = false;
            this.$router.push({ path: '/client/don-dat-thanh-toan', query: { tour_id: tour.ma_tour } });
        },
        goToAction(act) {
            if (!act?.route) return;
            this.isOpen = false;
            this.$router.push(act.route);
        },
        async sendMessage(presetText = null) {
            const text = (presetText ?? this.input).trim();
            if (!text || this.loading) return;

            // Chỉ gửi tối đa 4 tin gần nhất & cắt gọn <= 600 ký tự để tránh lỗi validation và tiết kiệm token
            const history = this.messages
                .filter(m => !m.isError && m.content)
                .slice(-4)
                .map(m => ({
                    role: m.role,
                    content: String(m.content).slice(0, 600)
                }));

            this.messages.push({ role: 'user', content: text });
            if (!presetText) this.input = '';
            this.loading = true;
            await this.scrollToBottom();

            try {
                const { data } = await api.post('/api/ai/chat', { message: text, history }, { timeout: 25000 });
                if (data.status == 0 || data.error) {
                    this.messages.push({
                        role: 'assistant',
                        content: data.message || data.error || 'Không thể kết nối tới trợ lý AI lúc này.',
                        isError: true
                    });
                } else {
                    this.messages.push({
                        role: 'assistant',
                        content: data.reply,
                        places: data.places || [],
                        tours: data.tours || [],
                        actions: data.actions || []
                    });
                }
            } catch (err) {
                const errMsg = err.response?.status === 429
                    ? 'Bạn gửi hơi nhanh, vui lòng chờ vài giây rồi thử lại nhé.'
                    : (err.response?.data?.error || err.response?.data?.message || 'Không thể kết nối tới trợ lý AI lúc này.');
                this.messages.push({ role: 'assistant', content: errMsg, isError: true });
            } finally {
                this.loading = false;
                await this.scrollToBottom();
            }
        }
    }
};
</script>

<style scoped>
.smarttrip-chatbot-root {
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 1080;
}

.chatbot-launcher-btn {
    height: 52px;
    padding: 0 18px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.35);
    background: linear-gradient(135deg, #17324D 0%, #126782 55%, #17BEBB 100%);
    color: #FFFFFF;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.22s ease;
}

.chatbot-launcher-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 26px rgba(18, 103, 130, 0.42) !important;
}

.chatbot-panel {
    width: 400px;
    max-width: calc(100vw - 24px);
    height: 540px;
    max-height: calc(100vh - 48px);
    border-radius: 24px !important;
    display: flex;
    flex-direction: column;
    border: 1px solid #D2E5EE !important;
}

.chatbot-header {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    border-top-left-radius: 24px;
    border-top-right-radius: 24px;
}

.chatbot-avatar-circle {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(23, 190, 187, 0.24);
    border: 1px solid rgba(255, 255, 255, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #FFB454;
}

.chatbot-body {
    flex: 1 1 auto;
    background-color: #F5FAFC;
}

.welcome-bot-icon {
    width: 48px;
    height: 48px;
    border-radius: 16px;
    background: #E7F5F9;
    color: #126782;
    display: flex;
    align-items: center;
    justify-content: center;
}

.chat-bubble {
    max-width: 86%;
    white-space: pre-line;
    font-size: 0.87rem;
    line-height: 1.5;
    border-radius: 16px !important;
}

.chat-bubble-user {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
}

.chat-bubble-bot {
    background: #FFFFFF;
    border-color: #D2E5EE !important;
}

.chat-rec-card {
    width: 184px;
    border-radius: 16px !important;
    border-color: #D2E5EE !important;
    cursor: pointer;
    transition: all 0.2s ease;
}

.chat-rec-card:hover {
    border-color: #17BEBB !important;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.14);
}

.inline-place-link {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0 6px;
    margin: 0 1px;
    border: 1px solid #BAE6FD;
    border-radius: 999px;
    background-color: #F0F9FF;
    color: #0369A1;
    font-weight: 700;
    font-size: inherit;
    line-height: 1.35;
    cursor: pointer;
    vertical-align: baseline;
    transition: all 0.15s ease;
}

.inline-place-link:hover {
    background-color: #0284C7;
    border-color: #0284C7;
    color: #FFFFFF;
}

.chat-place-thumb-wrap {
    width: 100%;
    height: 76px;
    border-radius: 10px;
    overflow: hidden;
    background-color: #E7F5F9;
}

.chat-place-thumb {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.btn-place-detail {
    background-color: #E7F5F9;
    color: #126782;
    border: 1px solid #CBE5EE;
    padding: 4px 8px;
    transition: all 0.15s ease;
}

.btn-place-detail:hover {
    background-color: #126782;
    color: #FFFFFF;
    border-color: #126782;
}

.chatbot-footer {
    border-bottom-left-radius: 24px;
    border-bottom-right-radius: 24px;
}

.font-10 { font-size: 0.65rem; }
.font-11 { font-size: 0.72rem; }
.font-12 { font-size: 0.78rem; }
.font-13 { font-size: 0.84rem; }
.font-14 { font-size: 0.9rem; }
.font-20 { font-size: 1.25rem; }
.font-22 { font-size: 1.35rem; }
.font-24 { font-size: 1.45rem; }
.font-26 { font-size: 1.6rem; }

.chatbot-pop-enter-active,
.chatbot-pop-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}
.chatbot-pop-enter-from,
.chatbot-pop-leave-to {
    opacity: 0;
    transform: translateY(12px) scale(0.96);
}
</style>
