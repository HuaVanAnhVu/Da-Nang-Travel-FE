<template>
    <div class="admin-layout-container">
        <!-- 1. Left Capsule Menu (Menu Dọc Coastal Navy #102A43) -->
        <MenuAdmin 
            :is-open="isSidebarOpen" 
            :is-expanded="isSidebarExpanded"
            @toggle-expand="toggleSidebarExpand"
            @close="closeSidebar"
        ></MenuAdmin>

        <!-- Mobile Sidebar Backdrop Overlay -->
        <div class="sidebar-backdrop d-lg-none" v-if="isSidebarOpen" @click="closeSidebar"></div>

        <!-- 2. Right Main Layout Area -->
        <div class="admin-main-area" :class="{ 'sidebar-expanded': isSidebarExpanded }">
            <!-- Sticky Top Header -->
            <HeaderAdmin @toggle-sidebar="toggleSidebar"></HeaderAdmin>

            <!-- Page Content Body -->
            <main class="admin-page-content">
                <div class="admin-page-inner">
                    <router-view></router-view>
                </div>
            </main>

            <!-- Back to top button in Coastal Primary -->
            <a href="javascript:;" class="back-to-top" @click="scrollToTop" title="Lên đầu trang">
                <i class='bx bxs-up-arrow-alt'></i>
            </a>

            <!-- Admin Footer -->
            <FooterAdmin></FooterAdmin>
        </div>
    </div>
</template>

<script>
import HeaderAdmin from "../components/HeaderAdmin.vue";
import MenuAdmin from "../components/MenuAdmin.vue";
import FooterAdmin from "../components/FooterAdmin.vue";

import "../../assets/js/bootstrap.bundle.min.js";
import "../../assets/js/jquery.min.js";

export default {
    name: 'AdminWrapper',
    components: {
        HeaderAdmin,
        MenuAdmin,
        FooterAdmin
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
@import "../../assets/css/admin-coastal-theme.css";

/* Reset & Container */
.admin-layout-container {
    min-height: 100vh;
    display: flex;
    background-color: #F5F7FA;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #172B4D;
}

/* Right Main Area with Left Sidebar Offset (Collapsed: 96px, Expanded: 284px) */
.admin-main-area {
    flex: 1 1 auto;
    margin-left: 96px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    transition: margin-left 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.admin-main-area.sidebar-expanded {
    margin-left: 284px;
}

.admin-page-content {
    flex: 1 0 auto;
    padding: 24px 28px 40px;
    background-color: #F5F7FA;
}

.admin-page-inner {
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
    background-color: rgba(16, 42, 67, 0.58);
    backdrop-filter: blur(2px);
    z-index: 1035;
}

/* Custom Back To Top: Coastal Primary (#126782) */
.admin-main-area .back-to-top {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 40px;
    height: 40px;
    background: #126782;
    color: #FFFFFF;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.25);
    transition: all 0.2s ease;
    text-decoration: none;
    z-index: 999;
}

.admin-main-area .back-to-top:hover {
    background: #102A43;
    color: #17BEBB;
    border-color: #17BEBB;
    transform: translateY(-2px);
}

@media (max-width: 991.98px) {
    .admin-main-area,
    .admin-main-area.sidebar-expanded {
        margin-left: 0;
    }
    .admin-page-content {
        padding: 16px 14px 30px;
    }
}
</style>
