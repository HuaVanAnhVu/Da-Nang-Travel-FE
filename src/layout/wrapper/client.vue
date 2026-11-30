<template>
    <div class="client-layout-container">
        <!-- 1. Left Vertical Menu (Menu Dọc Capsule Pure Black/White) -->
        <MenuClient 
            :is-open="isSidebarOpen" 
            :is-expanded="isSidebarExpanded"
            @toggle-expand="toggleSidebarExpand"
            @close="closeSidebar"
        ></MenuClient>

        <!-- Mobile Sidebar Backdrop Overlay -->
        <div class="sidebar-backdrop d-lg-none" v-if="isSidebarOpen" @click="closeSidebar"></div>

        <!-- 2. Right Main Layout Area -->
        <div class="client-main-area" :class="{ 'sidebar-expanded': isSidebarExpanded }">
            <!-- Sticky Top Header -->
            <HeaderClient @toggle-sidebar="toggleSidebar"></HeaderClient>

            <!-- Page Content Body -->
            <main class="client-page-content">
                <div class="client-page-inner">
                    <router-view></router-view>
                </div>
            </main>

            <!-- Back to top button in Pure Black -->
            <a href="javascript:;" class="back-to-top" @click="scrollToTop" title="Lên đầu trang">
                <i class='bx bxs-up-arrow-alt'></i>
            </a>

            <!-- Footer -->
            <FooterClient></FooterClient>
        </div>

        <!-- Trợ lý AI Chatbot toàn cục cho Khách hàng -->
        <ChatBotAi></ChatBotAi>
    </div>
</template>

<script>
import HeaderClient from "../components/HeaderClient.vue";
import MenuClient from "../components/MenuClient.vue";
import FooterClient from "../components/FooterClient.vue";
import ChatBotAi from "../../components/KhachHang/ChatBotAi/index.vue";

import "../../assets/js/bootstrap.bundle.min.js";
import "../../assets/js/jquery.min.js";

export default {
    name: 'ClientWrapper',
    components: {
        HeaderClient,
        MenuClient,
        FooterClient,
        ChatBotAi
    },
    data() {
        return {
            isSidebarOpen: false,
            isSidebarExpanded: false
        }
    },
    mounted() {
        window.addEventListener('toggle-client-sidebar', () => {
            this.isSidebarOpen = !this.isSidebarOpen;
        });
    },
    methods: {
        toggleSidebar() {
            this.isSidebarOpen = !this.isSidebarOpen;
        },
        toggleSidebarExpand() {
            this.isSidebarExpanded = !this.isSidebarExpanded;
        },
        closeSidebar() {
            this.isSidebarOpen = false;
        },
        scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
}
</script>

<style>
@import "../../assets/css/bootstrap.min.css";
@import "../../assets/css/bootstrap-extended.css";
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
@import "../../assets/css/icons.css";
@import "../../assets/css/pure-black-white-theme.css";
@import "../../assets/css/client-coastal-theme.css";

/* Reset & Container */
.client-layout-container {
    min-height: 100vh;
    display: flex;
    background-color: #F5FAFC;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #17324D;
}

/* Right Main Area with Left Sidebar Offset (Collapsed: 96px, Expanded: 284px) */
.client-main-area {
    flex: 1 1 auto;
    margin-left: 96px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    transition: margin-left 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.client-main-area.sidebar-expanded {
    margin-left: 284px;
}

.client-page-content {
    flex: 1 0 auto;
    padding: 24px 28px 40px;
    background-color: #F5FAFC;
}

.client-page-inner {
    max-width: 1440px;
    margin: 0 auto;
}

/* Mobile Sidebar Backdrop */
.sidebar-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(23, 50, 77, 0.58);
    backdrop-filter: blur(3px);
    z-index: 1035;
}

/* Custom Back To Top: Coastal Ocean Gradient */
.client-main-area .back-to-top {
    position: fixed;
    bottom: 88px;
    right: 28px;
    width: 42px;
    height: 42px;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    box-shadow: 0 4px 16px rgba(18, 103, 130, 0.35);
    border: 1px solid rgba(245, 250, 252, 0.35);
    transition: all 0.2s ease;
    text-decoration: none;
    z-index: 999;
}

.client-main-area .back-to-top:hover {
    background: #17324D;
    color: #FFB454;
    border-color: #FFB454;
    transform: translateY(-2px);
}

@media (max-width: 991.98px) {
    .client-main-area,
    .client-main-area.sidebar-expanded {
        margin-left: 0;
    }
    .client-page-content {
        padding: 16px 14px 30px;
    }
}
</style>
