<template>
  <v-row justify="center" align="center">
    <v-col cols="12" sm="11" md="10">
      <v-card variant="text" class="mb-12 pb-4">
        <h2 class="py-2 px-3 text-center primary-text-color">
          TERMS & CONDITIONS
        </h2>

        <v-card-text class="pa-2 pt-3 text-justify">
          <div class="text-body-1">

            <p class="mb-4">
              Welcome to <strong>{{ system_name }}</strong>. These Terms and Conditions ("Terms") govern your use of our website located at
              <a :href="system_link" target="_blank" rel="noopener">{{ system_link }}</a> (the "Site") and the services provided by Infosoft ("Business," "we," "us," or "our"), based in Davao City, Philippines.
              By accessing or using our Site, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the service.
            </p>

            <div class="mb-4">
              <strong class="title primary-text-color">1. User Accounts</strong>
              <p class="ml-4 mt-1">
                When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach
                of the Terms, which may result in immediate termination of your account on our service.
              </p>
              <ul class="ml-9 mt-2">
                <li v-for="(item, index) in accountItems" :key="index">
                  {{ item.title }}
                </li>
              </ul>
            </div>

            <div class="mb-4">
              <strong class="title primary-text-color">2. User-Generated Content</strong>
              <p class="ml-4 mt-1">
                Our service allows you to post, link, store, share, and otherwise make available certain information, text, graphics, or other material ("Content").
                You are responsible for the Content that you post to the service, including its legality, reliability, and appropriateness.
              </p>
              <p class="ml-4">
                By posting Content to the service, you grant us the right and license to use, modify, perform, display, reproduce, and distribute such Content on and
                through the service. You retain any and all of your rights to any Content you submit, post, or display on or through the service and you are responsible
                for protecting those rights.
              </p>
            </div>

            <div class="mb-4">
              <strong class="title primary-text-color">3. Intellectual Property</strong>
              <p class="ml-4 mt-1">
                The service and its original content (excluding Content provided by users), features, and functionality are and will remain the exclusive
                property of Infosoft Studio and its licensors. Our intellectual property, including but not limited to our:
              </p>
              <ul class="ml-9 my-2">
                <li v-for="(item, index) in intellectualItems" :key="index">
                  {{ item.title }}
                </li>
              </ul>
              <p class="ml-4">
                ...may not be used in connection with any product or service without the prior written consent of <strong>{{ system_name }}</strong>.
              </p>
            </div>

            <div class="mb-4">
              <strong class="title primary-text-color">4. Feedback and Suggestions</strong>
              <p class="ml-4 mt-1">
                Any feedback, comments, ideas, or suggestions you provide regarding the Site or our services shall be deemed non-confidential.
                <strong>{{ system_name }}</strong> shall be free to use such information on an unrestricted basis, without any compensation or credit to you.
              </p>
            </div>

            <div class="mb-4">
              <strong class="title primary-text-color">5. Termination</strong>
              <p class="ml-4 mt-1">
                We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever,
                including without limitation if you breach the Terms. Upon termination, your right to use the service will immediately cease.
              </p>
            </div>

            <div class="mb-4">
              <strong class="title primary-text-color">6. Limitation of Liability</strong>
              <p class="ml-4 mt-1">
                In no event shall <strong>{{ system_name }}</strong> , nor its directors, employees, partners, or agents, be liable for any indirect, incidental, special, consequential,
                or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access
                to or use of (or inability to access or use) the service.
              </p>
            </div>

            <div class="mb-4">
              <strong class="title primary-text-color">7. Governing Law</strong>
              <p class="ml-4 mt-1">
                These Terms shall be governed and construed in accordance with the laws of the Philippines, without regard to its conflict of law provisions.
              </p>
            </div>

            <div class="mb-4">
              <strong class="title primary-text-color">8. Changes</strong>
              <p class="ml-4 mt-1">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any significant changes
                by posting the new Terms on this page.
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
  accountItems: Array,
  intellectualItems: Array
})
</script>

<style scoped>
.primary-text-color {
  color: #1976D2; /* Adjust to your theme color */
}
.title {
  font-size: 1.1rem;
  text-transform: uppercase;
}
</style>