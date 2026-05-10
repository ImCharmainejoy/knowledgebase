<template>
  <v-row justify="center" align="center">
    <v-col cols="12" sm="11" md="10">
      <v-card variant="text" class="mb-12 pb-4">
        <h2 class="py-2 px-3 text-center primary-text-color">
          PRIVACY POLICY
        </h2>

        <v-card-text class="pa-2 pt-3 text-justify">
          <div class="text-body-1">
            <!-- Introduction -->
            <p class="mb-4">
              At <strong>{{ system_name }}</strong>, we are committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by <strong>{{ system_name }}</strong>. 
              This Privacy Policy applies to our website, <a :href="system_link" target="_blank" rel="noopener">{{ system_link }}</a>, and its associated subdomains.
            </p>

            <p class="mb-6 font-italic">
              Effectivity Date: {{ system_effectivity }}
            </p>

            <!-- 1. Information Collection -->
            <div class="mb-4">
              <strong class="title primary-text-color">1. Information We Collect</strong>
              <p class="ml-4 mt-1">
                We collect information from you when you visit our service, register, place an order, or subscribe to our newsletter. This may include:
              </p>
              <ul class="ml-9 my-2">
                <li v-for="(item, index) in personalItems" :key="index">
                  {{ item.title }}
                </li>
              </ul>
            </div>

            <!-- 2. How We Use Information -->
            <div class="mb-4">
              <strong class="title primary-text-color">2. How We Use Your Information</strong>
              <p class="ml-4 mt-1">
                Any of the information we collect from you may be used in one of the following ways:
              </p>
              <ul class="ml-9 my-2">
                <li v-for="(item, index) in systemItems" :key="index">
                  {{ item.title }}
                </li>
              </ul>
            </div>

            <!-- 3. Information Protection -->
            <div class="mb-4">
              <strong class="title primary-text-color">3. How We Protect Your Information</strong>
              <p class="ml-4 mt-1">
                We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information. 
                We offer the use of a secure server and all supplied sensitive/credit information is transmitted via Secure Socket Layer (SSL) technology.
              </p>
            </div>

            <!-- 4. Third-Party Disclosure -->
            <div class="mb-4">
              <strong class="title primary-text-color">4. Disclosure to Third Parties</strong>
              <p class="ml-4 mt-1">
                We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information. This does not include website hosting partners and other parties who assist us in operating our website, so long as those parties agree to keep this information confidential.
              </p>
            </div>

            <!-- 5. Cookies -->
            <div class="mb-4">
              <strong class="title primary-text-color">5. Cookies</strong>
              <p class="ml-4 mt-1">
                We use cookies to enhance your experience, gather general visitor information, and track visits to our website. You can choose to turn off all cookies via your browser settings, but some of our services may not function properly.
              </p>
            </div>

            <!-- 6. Your Consent -->
            <div class="mb-4">
              <strong class="title primary-text-color">6. Your Consent</strong>
              <p class="ml-4 mt-1">
                By using our site, you consent to our Privacy Policy.
              </p>
            </div>

            <div class="mt-8 pa-4 bg-grey-lighten-4 rounded">
              <strong class="title primary-text-color">Contacting Us</strong>
              <p class="ml-4 mt-1 mb-0">
                If there are any questions regarding this privacy policy, you may contact us using the information below:
              </p>
              <p class="ml-4 mt-2">
                <strong>Email:</strong> <a :href="`mailto:${email_contact}`">{{ email_contact }}</a><br>
                <strong>Location:</strong> Davao City, Philippines
              </p>
            </div>
          </div>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
const props = defineProps({
  system_name: String,
  system_link: String,
  system_effectivity: String,
  personalItems: Array,
  systemItems: Array,
  email_contact: String,
})
</script>

<style scoped>
.primary-text-color {
  color: #1976D2; /* Match your Vuetify primary color */
}
.title {
  font-size: 1.1rem;
  font-weight: bold;
}
/* Ensure justify looks good on mobile */
.text-justify {
  hyphens: auto;
}
</style>