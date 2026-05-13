<template>
  <div class="min-h-screen bg-simia-orange flex flex-col items-center justify-center relative overflow-hidden">
    <!-- Abstract organic shapes (lighter orange) -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div class="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-simia-orange-light/40 blur-3xl" />
      <div class="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-simia-cream/30 blur-3xl" />
      <div class="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-simia-orange-light/35 blur-2xl" />
      <div class="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full bg-simia-cream/25 blur-3xl" />
    </div>

    <div class="relative z-10 flex flex-col items-center text-white text-center px-4">
      <!-- Logo: sun/gear icon + SIMIA -->
      <div class="flex items-center gap-3 mb-2">
        <div class="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center">
          <div class="w-6 h-6 rounded-full border border-white flex items-center justify-center" />
        </div>
        <div>
          <h1 class="text-3xl font-bold tracking-tight">SIMIA</h1>
          <p class="text-sm opacity-90">انرژی و معدن سیمیا</p>
        </div>
      </div>

      <h2 class="text-2xl font-bold mt-6 mb-10 max-w-md">
        پلتفرم تامین مواد اولیه سیمیا
      </h2>

      <div class="flex flex-col gap-4 w-full max-w-xs">
        <button
          @click="showSupplierModal = true"
          class="block w-full py-3.5 px-6 rounded-lg bg-simia-orange-dark hover:bg-simia-orange-dark/90 text-white font-medium text-center transition"
        >
          پنل تامین کنندگان
        </button>
        <a
          :href="userPanelUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="block w-full py-3.5 px-6 rounded-lg bg-simia-orange-dark hover:bg-simia-orange-dark/90 text-white font-medium text-center transition"
        >
          پنل کاربری
        </a>
      </div>

      <!-- Supplier Modal -->
      <div
        v-if="showSupplierModal"
        class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
        @click.self="showSupplierModal = false"
      >
        <div class="bg-white rounded-lg p-6 w-full max-w-sm">
          <h3 class="text-xl font-bold text-gray-800 mb-4 text-center">
            پنل تامین کنندگان
          </h3>
          <div class="flex flex-col gap-3">
            <button
              @click="goToLogin"
              class="w-full py-3 px-4 rounded-lg bg-simia-orange hover:bg-simia-orange/90 text-white font-medium transition"
            >
              ورود
            </button>
            <button
              @click="goToRegister"
              class="w-full py-3 px-4 rounded-lg bg-simia-orange hover:bg-simia-orange/90 text-white font-medium transition"
            >
              عضویت
            </button>
          </div>
          <button
            @click="showSupplierModal = false"
            class="mt-4 w-full py-2 text-gray-600 hover:text-gray-800 transition"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const supplierPanelUrl = import.meta.env.VITE_SUPPLIER_PANEL_URL || 'http://localhost:5050'
const userPanelUrl = import.meta.env.VITE_USER_PANEL_URL || 'http://localhost:6060'
const showSupplierModal = ref(false)

const goToLogin = () => {
  window.open(supplierPanelUrl, '_blank')
  showSupplierModal.value = false
}

const goToRegister = () => {
  window.open('/register', '_blank')
  showSupplierModal.value = false
}
</script>
