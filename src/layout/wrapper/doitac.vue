<template>
    <div class="doitac-layout-container">
        <!-- 1. Left Vertical Sidebar (Menu Dọc Đối Tác Emerald Teal #134E4A) -->
        <MenuDoiTac 
            :is-open="isSidebarOpen" 
            :is-expanded="isSidebarExpanded"
            @toggle-expand="toggleSidebarExpand"
            @close="closeSidebar"
        ></MenuDoiTac>

        <!-- Mobile Sidebar Backdrop Overlay -->
        <div class="sidebar-backdrop d-lg-none" v-if="isSidebarOpen" @click="closeSidebar"></div>

        <!-- 2. Right Main Layout Area -->
        <div class="doitac-main-area" :class="{ 'sidebar-expanded': isSidebarExpanded }">
            <!-- Sticky Top Header -->
            <HeaderDoiTac @toggle-sidebar="toggleSidebar"></HeaderDoiTac>

            <!-- Page Content Body -->
            <main class="doitac-page-content">
                <div class="doitac-page-inner">
                    <router-view></router-view>
                </div>
            </main>

            <!-- Back to top button in Partner Teal -->
            <a href="javascript:;" class="back-to-top" @click="scrollToTop" title="Lên đầu trang">
                <i class='bx bxs-up-arrow-alt'></i>
            </a>

            <!-- Footer -->
            <FooterDoiTac></FooterDoiTac>
        </div>
    </div>
</template>

<script>
import HeaderDoiTac from "../components/HeaderDoiTac.vue";
import MenuDoiTac from "../components/MenuDoiTac.vue";
import FooterDoiTac from "../components/FooterDoiTac.vue";

import "../../assets/js/bootstrap.bundle.min.js";
import "../../assets/js/jquery.min.js";

export default {
    name: 'DoiTacWrapper',
    components: {
        HeaderDoiTac,
        MenuDoiTac,
        FooterDoiTac
    },
    data() {
        return {
            isSidebarOpen: false,
            isSidebarExpanded: false
        };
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
};
</script>

<style>
@import "../../assets/css/bootstrap.min.css";
@import "../../assets/css/bootstrap-extended.css";
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
@import "../../assets/css/icons.css";
@import "../../assets/css/pure-black-white-theme.css";
@import "../../assets/css/doitac-coastal-theme.css";

/* Layout Root Container */
.doitac-layout-container {
    min-height: 100vh;
    display: flex;
    background-color: #F0FDFA;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #1F2937;
}

/* Right Main Content Area (Collapsed: 96px, Expanded: 284px) */
.doitac-main-area {
    flex: 1 1 auto;
    margin-left: 96px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    transition: margin-left 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.doitac-main-area.sidebar-expanded {
    margin-left: 284px;
}

.doitac-page-content {
    flex: 1 0 auto;
    padding: 24px 28px 40px;
    background-color: #F0FDFA;
}

.doitac-page-inner {
    max-width: 1440px;
    margin: 0 auto;
}

/* Mobile Backdrop Overlay */
.sidebar-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(19, 78, 74, 0.58);
    backdrop-filter: blur(2px);
    z-index: 1035;
}

/* Back To Top: Partner Emerald (#0F766E) */
.doitac-main-area .back-to-top {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 40px;
    height: 40px;
    background: #0F766E;
    color: #FFFFFF;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    box-shadow: 0 4px 14px rgba(15, 118, 110, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.25);
    transition: all 0.2s ease;
    text-decoration: none;
    z-index: 999;
}

.doitac-main-area .back-to-top:hover {
    background: #134E4A;
    color: #14B8A6;
    border-color: #14B8A6;
    transform: translateY(-2px);
}

/* Responsive Breakpoints */
@media (max-width: 991.98px) {
    .doitac-main-area,
    .doitac-main-area.sidebar-expanded {
        margin-left: 0;
    }
    .doitac-page-content {
        padding: 16px 14px 30px;
    }
}
</style>
