<template>
  <div class="flex min-h-screen flex-col bg-simia-cream py-6 px-4 lg:py-8">
    <div class="mx-auto w-full max-w-6xl">
      <div class="mb-4 flex items-center justify-between lg:mb-6">
        <h1 class="text-xl font-bold text-slate-800">ثبت نام تامین کننده</h1>
        <router-link to="/" class="text-simia-orange-dark font-medium">← بازگشت به صفحه اصلی</router-link>
      </div>

      <div class="flex min-h-0 flex-1 flex-col gap-6 lg:flex-row">
        <!-- متن راهنما — در حالت بزرگ ثابت، اسکرول نمی‌خورد -->
        <aside class="shrink-0 lg:sticky lg:top-6 lg:w-[380px] lg:self-start">
          <div class="rounded-xl border border-simia-orange-light/40 bg-white p-5 shadow-sm">
            <h2 class="mb-3 text-base font-semibold text-slate-800">راهنمای ثبت‌نام و فرایند بررسی</h2>
            <div class="space-y-2 text-sm leading-relaxed text-slate-600">
              <p>
                با تکمیل و ارسال این فرم، درخواست شما به‌عنوان تأمین‌کننده در پلتفرم تامین مواد اولیه سیمیا ثبت می‌شود.
              </p>
              <p>
                <strong>بررسی و صحت‌سنجی:</strong> اطلاعات ثبت‌شده پس از ارسال توسط کارشناسان ما بررسی و از نظر صحت و تکمیل بودن کنترل می‌شود. در صورت نیاز، همکاران ما از طریق شماره تماس یا ایمیل درج‌شده با شما ارتباط خواهند گرفت.
              </p>
              <p>
                <strong>تایید نهایی و فعال‌سازی:</strong> پس از تایید اطلاعات و احراز هویت، اکانت تأمین‌کننده شما فعال می‌شود. از آن پس می‌توانید با همان <strong>نام کاربری و رمز عبور</strong> که در این فرم تعریف کرده‌اید، از طریق دکمه «پنل تامین کنندگان» در صفحه اصلی وارد پنل شوید و از امکانات پلتفرم استفاده کنید.
              </p>
              <p>
                <strong>مدت زمان بررسی:</strong> این فرایند معمولاً بین <strong>یک تا سه روز کاری</strong> به طول می‌انجامد. در صورت شلوغی یا نیاز به استعلامات تکمیلی، ممکن است این مدت اندکی بیشتر شود؛ در هر صورت از نتیجه به شما اطلاع داده خواهد شد.
              </p>
              <p>
                لطفاً تمام فیلدها را با دقت و مطابق با مدارک رسمی شرکت تکمیل کنید. اطلاعات نادرست یا ناقص می‌تواند باعث تاخیر در تایید یا رد درخواست شود.
              </p>
            </div>
          </div>
        </aside>

        <!-- فقط ناحیه فرم اسکرول می‌خورد (در حالت دو ستونه) -->
        <div class="min-h-0 flex-1 lg:min-h-[calc(100vh-8rem)] lg:overflow-y-auto">
          <form @submit.prevent="submit" class="bg-white rounded-xl shadow-lg p-6 space-y-6" novalidate>
        <section>
          <h2 class="text-sm font-semibold text-slate-700 mb-3">اطلاعات مسئول شرکت</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm text-slate-600 mb-1">نام <span class="text-red-500">*</span></label>
              <input v-model="form.admin_first_name" @input="clearError('admin_first_name')" type="text" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm" placeholder="نام" />
              <span v-if="errors.admin_first_name" class="text-red-500 text-xs mt-1">{{ errors.admin_first_name }}</span>
            </div>
            <div>
              <label class="block text-sm text-slate-600 mb-1">نام خانوادگی <span class="text-red-500">*</span></label>
              <input v-model="form.admin_last_name" @input="clearError('admin_last_name')" type="text" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm" placeholder="نام خانوادگی" />
              <span v-if="errors.admin_last_name" class="text-red-500 text-xs mt-1">{{ errors.admin_last_name }}</span>
            </div>
            <div>
              <label class="block text-sm text-slate-600 mb-1">ایمیل <span class="text-red-500">*</span></label>
              <input v-model="form.admin_email" @input="clearError('admin_email')" type="email" dir="ltr" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm" placeholder="ایمیل" />
              <span v-if="errors.admin_email" class="text-red-500 text-xs mt-1">{{ errors.admin_email }}</span>
            </div>
            <div>
              <label class="block text-sm text-slate-600 mb-1">شماره موبایل <span class="text-red-500">*</span></label>
              <input v-model="form.admin_mobile" @input="clearError('admin_mobile')" type="tel" dir="ltr" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm" placeholder="شماره موبایل" />
              <span v-if="errors.admin_mobile" class="text-red-500 text-xs mt-1">{{ errors.admin_mobile }}</span>
            </div>
            <div>
              <label class="block text-sm text-slate-600 mb-1">نام کاربری <span class="text-red-500">*</span></label>
              <input v-model="form.admin_identity" @input="clearError('admin_identity')" type="text" dir="ltr" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm" placeholder="نام کاربری" />
              <span v-if="errors.admin_identity" class="text-red-500 text-xs mt-1">{{ errors.admin_identity }}</span>
            </div>
            <div>
              <label class="block text-sm text-slate-600 mb-1">رمز عبور <span class="text-red-500">*</span></label>
              <input v-model="form.admin_credential" @input="clearError('admin_credential')" type="password" dir="ltr" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm" placeholder="رمز عبور" />
              <span v-if="errors.admin_credential" class="text-red-500 text-xs mt-1">{{ errors.admin_credential }}</span>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-sm font-semibold text-slate-700 mb-3">اطلاعات شرکت</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="sm:col-span-2">
              <label class="block text-sm text-slate-600 mb-1">نام شرکت <span class="text-red-500">*</span></label>
              <input v-model="form.company_name" @input="clearError('company_name')" type="text" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm" placeholder="نام شرکت" />
              <span v-if="errors.company_name" class="text-red-500 text-xs mt-1">{{ errors.company_name }}</span>
            </div>
                        <input v-model="form.company_phone" type="text" dir="ltr" class="w-full border border-slate-300 rounded-lg px-3 py-2" hidden />
            <input v-model="form.company_email" type="email" dir="ltr" class="w-full border border-slate-300 rounded-lg px-3 py-2" hidden />
            <input v-model="form.company_website" type="url" dir="ltr" class="w-full border border-slate-300 rounded-lg px-3 py-2" hidden />
            <input v-model="form.company_address" type="text" class="w-full border border-slate-300 rounded-lg px-3 py-2" hidden />
            <input v-model="form.country" type="text" class="w-full border border-slate-300 rounded-lg px-3 py-2" hidden />
            <input v-model="form.state" type="text" class="w-full border border-slate-300 rounded-lg px-3 py-2" hidden />
            <input v-model="form.city" type="text" class="w-full border border-slate-300 rounded-lg px-3 py-2" hidden />
            <input v-model="form.zip_code" type="text" dir="ltr" class="w-full border border-slate-300 rounded-lg px-3 py-2" hidden />
            <div>
              <label class="block text-sm text-slate-600 mb-1">شماره کارت بازرگانی <span class="text-red-500">*</span></label>
              <input v-model="form.economic_code" @input="clearError('economic_code')" type="text" dir="ltr" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm" />
              <span v-if="errors.economic_code" class="text-red-500 text-xs mt-1">{{ errors.economic_code }}</span>
            </div>
            <div>
              <label class="block text-sm text-slate-600 mb-1">شناسه ملی <span class="text-red-500">*</span></label>
              <input v-model="form.national_id" @input="clearError('national_id')" type="text" dir="ltr" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm" />
              <span v-if="errors.national_id" class="text-red-500 text-xs mt-1">{{ errors.national_id }}</span>
            </div>
            <textarea v-model="form.description" rows="3" class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="توضیحات" hidden></textarea>
          </div>
        </section>

        <section>
          <h2 class="text-sm font-semibold text-slate-700 mb-3">اطلاعات صنعت</h2>
          <div class="grid grid-cols-1 gap-4">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <label class="text-sm text-slate-600">صنعت / زیرصنعت <span class="text-red-500">*</span></label>
              <button type="button" @click="addIndustryRow" class="text-sm text-simia-orange-dark font-medium">+ افزودن ردیف</button>
            </div>
            <div v-if="errors.industry" class="text-red-500 text-xs mt-1">{{ errors.industry }}</div>
            <div v-for="(row, idx) in industrySubindustryRows" :key="idx" class="flex flex-wrap gap-3 items-end p-3 border border-slate-200 rounded-lg">
              <div class="flex-1 min-w-[140px]">
                <label class="text-xs text-slate-500">صنعت</label>
                <select v-model="row.industryId" @change="clearIndustryError(); row.subIndustryId = ''" class="w-full border border-slate-300 rounded px-2 py-1 text-sm mt-1">
                  <option value="">انتخاب صنعت</option>
                  <option v-for="i in metaIndustryList" :key="i.id" :value="i.id">{{ i.title }}</option>
                </select>
              </div>
              <div class="flex-1 min-w-[140px]">
                <label class="text-xs text-slate-500">زیرصنعت</label>
                <select v-model="row.subIndustryId" @change="clearIndustryError" :disabled="!row.industryId" class="w-full border border-slate-300 rounded px-2 py-1 text-sm mt-1">
                  <option value="">انتخاب زیرصنعت</option>
                  <option v-for="s in getSubIndustryOptions(row)" :key="s.id" :value="s.id">{{ s.title }}</option>
                </select>
              </div>
              <button v-if="industrySubindustryRows.length > 1" type="button" @click="removeIndustryRow(idx)" class="text-red-600 p-1 text-sm">حذف</button>
            </div>
          </div>
        </section>

        <div class="flex justify-end gap-2 pt-4 border-t">
          <router-link to="/" class="px-3 py-1.5 text-sm border border-slate-300 rounded-lg">انصراف</router-link>
          <button type="submit" :disabled="loading" class="px-4 py-1.5 text-sm bg-simia-orange-dark text-white rounded-lg font-medium disabled:opacity-50">
            {{ loading ? 'در حال ارسال...' : 'ثبت نام' }}
          </button>
        </div>
          </form>
        </div>
      </div>
    </div>
  </div>

  <!-- Success Modal -->
  <div
    v-if="showSuccessModal"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
  >
    <div class="bg-white rounded-lg p-6 w-full max-w-md">
      <div class="text-center mb-4">
        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h3 class="text-xl font-bold text-gray-800 mb-2">ثبت نام با موفقیت انجام شد</h3>
        <p class="text-gray-600 mb-4">
          در حال انتقال به صفحه ورود تامین کننده...
        </p>
        
        <!-- Progress Bar -->
        <div class="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div 
            class="bg-green-600 h-2 rounded-full transition-all duration-100"
            :style="{ width: redirectProgress + '%' }"
          ></div>
        </div>
        
        <p class="text-sm text-gray-500 mb-4">
          {{ redirectCountdown }} ثانیه مانده به انتقال...
        </p>
      </div>
      
      <div class="text-sm text-gray-600 leading-relaxed space-y-2">
        <p>
          پس از تایید اطلاعات و احراز هویت، اکانت تأمین‌کننده شما فعال می‌شود. از آن پس می‌توانید با همان نام کاربری و رمز عبور که در این فرم تعریف کرده‌اید، از طریق دکمه «پنل تامین کنندگان» در صفحه اصلی وارد پنل شوید و از امکانات پلتفرم استفاده کنید.
        </p>
        <p>
          همچنین اطلاعات ورود بعد از تایید و احراز هویت اطلاعات وارد شده به مسئول شرکت پیامک می‌شود.
        </p>
      </div>
      
      <div class="mt-6 flex justify-center">
        <button 
          @click="goToLoginNow" 
          class="px-4 py-2 bg-simia-orange-dark text-white rounded-lg font-medium hover:bg-simia-orange-dark/90 transition"
        >
          رفتن به صفحه ورود
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { toast } from 'vue3-toastify'
import { base_url, uri } from '@/constants/config'

const form = ref({
  admin_first_name: '',
  admin_last_name: '',
  admin_email: '',
  admin_mobile: '',
  admin_credential: '',
  admin_identity: '',
  company_name: '',
  company_phone: '',
  company_email: '',
  company_website: '',
  company_address: '',
  country: '',
  state: '',
  city: '',
  zip_code: '',
  description: '',
  economic_code: '',
  national_id: '',
})
const industrySubindustryRows = ref([{ industryId: '', subIndustryId: '' }])
const metaIndustryList = ref([])
const metaSubIndustryList = ref([])
const loading = ref(false)
const errors = ref({})
const showSuccessModal = ref(false)
const redirectCountdown = ref(5)
const redirectProgress = ref(0)
let countdownInterval = null
let progressInterval = null

function addIndustryRow() {
  industrySubindustryRows.value.push({ industryId: '', subIndustryId: '' })
}
function removeIndustryRow(index) {
  if (industrySubindustryRows.value.length <= 1) return
  industrySubindustryRows.value.splice(index, 1)
}
function getSubIndustryOptions(row) {
  if (!row.industryId) return []
  return metaSubIndustryList.value.filter((s) => String(s.parent_id) === String(row.industryId))
}

function clearError(fieldName) {
  if (errors.value[fieldName]) {
    delete errors.value[fieldName]
  }
}

function clearIndustryError() {
  if (errors.value.industry) {
    delete errors.value.industry
  }
}

function goToLoginNow() {
  clearRedirectTimers()
  window.open((import.meta.env.VITE_SUPPLIER_PANEL_URL || 'http://localhost:5050') + '/login', '_blank')
  showSuccessModal.value = false
}

function clearRedirectTimers() {
  if (countdownInterval) {
    clearInterval(countdownInterval)
    countdownInterval = null
  }
  if (progressInterval) {
    clearInterval(progressInterval)
    progressInterval = null
  }
}

function startRedirectCountdown() {
  redirectCountdown.value = 5
  redirectProgress.value = 0
  
  // Countdown timer
  countdownInterval = setInterval(() => {
    redirectCountdown.value--
    if (redirectCountdown.value <= 0) {
      clearRedirectTimers()
      goToLoginNow()
    }
  }, 1000)
  
  // Progress bar
  progressInterval = setInterval(() => {
    redirectProgress.value += 20
    if (redirectProgress.value >= 100) {
      redirectProgress.value = 100
    }
  }, 1000)
}

function validateForm() {
  const newErrors = {}
  
  // Validate admin fields
  if (!form.value.admin_first_name.trim()) {
    newErrors.admin_first_name = 'نام الزامی است'
  }
  if (!form.value.admin_last_name.trim()) {
    newErrors.admin_last_name = 'نام خانوادگی الزامی است'
  }
  if (!form.value.admin_email.trim()) {
    newErrors.admin_email = 'ایمیل الزامی است'
  }
  if (!form.value.admin_mobile.trim()) {
    newErrors.admin_mobile = 'شماره موبایل الزامی است'
  }
  if (!form.value.admin_identity.trim()) {
    newErrors.admin_identity = 'نام کاربری الزامی است'
  }
  if (!form.value.admin_credential.trim()) {
    newErrors.admin_credential = 'رمز عبور الزامی است'
  }
  
  // Validate company fields
  if (!form.value.company_name.trim()) {
    newErrors.company_name = 'نام شرکت الزامی است'
  }
  if (!form.value.economic_code.trim()) {
    newErrors.economic_code = 'شماره کارت بازرگانی الزامی است'
  }
  if (!form.value.national_id.trim()) {
    newErrors.national_id = 'شناسه ملی الزامی است'
  }
  
  // Validate industry selection
  const hasValidIndustry = industrySubindustryRows.value.some(row => row.industryId && row.subIndustryId)
  if (!hasValidIndustry) {
    newErrors.industry = 'حداقل یک صنعت و زیرصنعت باید انتخاب شود'
  }
  
  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

onMounted(async () => {
  try {
    const url = base_url.replace(/\/$/, '') + '/' + uri.public.industrySubIndustryList
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
    const json = await res.json()
    const data = json?.data?.data ?? json?.data
    if (data && typeof data === 'object') {
      if (Array.isArray(data.industry)) metaIndustryList.value = data.industry
      if (Array.isArray(data.sub_industry)) metaSubIndustryList.value = data.sub_industry
    }
  } catch (_) {}
})

async function submit() {
  if (!validateForm()) {
    return
  }
  
  loading.value = true
  const industry_subindustries = industrySubindustryRows.value
    .filter((r) => r.industryId && r.subIndustryId)
    .map((r) => {
      const industry = metaIndustryList.value.find((i) => String(i.id) === String(r.industryId))
      const sub_industry = metaSubIndustryList.value.find((s) => String(s.id) === String(r.subIndustryId))
      if (!industry || !sub_industry) return null
      return {
        industry: { id: industry.id, slug: industry.slug, title: industry.title },
        sub_industry: { id: sub_industry.id, slug: sub_industry.slug, title: sub_industry.title, parent_id: sub_industry.parent_id },
      }
    })
    .filter(Boolean)

  const body = { ...form.value, industry_subindustries }
  const url = base_url.replace(/\/$/, '') + '/' + uri.public.supplierRegister
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const json = await res.json()
    const isSuccess = json.result === true && !json.error?.message
    if (isSuccess) {
      showSuccessModal.value = true
      startRedirectCountdown()
      form.value = {
        admin_first_name: '', admin_last_name: '', admin_email: '', admin_mobile: '', admin_credential: '', admin_identity: '',
        company_name: '', company_phone: '', company_email: '', company_website: '', company_address: '',
        country: '', state: '', city: '', zip_code: '', description: '', economic_code: '', national_id: '',
      }
      industrySubindustryRows.value = [{ industryId: '', subIndustryId: '' }]
    } else {
      const err = json.error
      let msg = null
      if (err && typeof err.message === 'string') msg = err.message
      else if (Array.isArray(err) && err[0]?.message) msg = err[0].message
      toast(msg || 'ثبت نام ناموفق بود.', { type: 'error' })
    }
  } catch (e) {
    toast('خطا در ارتباط با سرور.', { type: 'error' })
  } finally {
    loading.value = false
  }
}
</script>
