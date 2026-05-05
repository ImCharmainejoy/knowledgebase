<template>
  <v-row justify="center" align-items="center">
    <v-col cols="12" sm="11" md="10">
      <v-card variant="text" class="mb-12 pb-4">
        <h2
          style="text-align: center"
          class="py-2 px-3 primary-text-color text-center align-center"
          >
          TERMS & CONDITIONS
        </h2>
        <v-card-text class="pa-2 pt-3 text-justify">
          <p class="style-overflow-wrap">
          <p class="text-justify style-overflow-wrap">
            <p class="ml-4">Welcome to <strong>{{ system_name }}</strong>. These Terms and Conditions ("Terms") govern your use of our website located at
            <a :href="system_link" target="_blank">{{ system_link }}</a> (the "Site") and the services provided by Infosoft ("Business," "we," "us," or "our"), based in Davao City, Philippines.
            By accessing or using our Site, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the service.<br></p>
          </p>
          <p class="text-justify style-overflow-wrap">
            <strong class="title primary-text-color">1. User Accounts</strong><br>
            <p class="ml-4">
              When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach
              of the Terms, which may result in immediate termination of your account on our service.<br>
              <ul class="ml-7">
                <li v-for="(item, index) in accountItems" :key="index">
                {{ item.title }}
                </li>
              </ul>
            </p>
          </p>
          <p class="text-justify mb-0 style-overflow-wrap">
            <strong class="title primary-text-color">2. User-Generated Content</strong><br>
            <p class="ml-4 text-justify style-overflow-wrap">
              Our service allows you to post, link, store, share, and otherwise make available certain information, text, graphics, or other material ("Content").
              You are responsible for the Content that you post to the service, including its legality, reliability, and appropriateness.<br>
              By posting Content to the service, you grant us the right and license to use, modify, perform, display, reproduce, and distribute such Content on and
              through the service. You retain any and all of your rights to any Content you submit, post, or display on or through the service and you are responsible
              for protecting those rights.
            </p>
          </p>
          <p class="text-justify style-overflow-wrap">
            <strong class="title primary-text-color">3. Intellectual Property</strong><br>
            <p class="ml-4">
                The service and its original content (excluding Content provided by users), features, and functionality are and will remain the exclusive
                property of Infosoft Studio and its licensors.<br>Our intellectual property, including but not limited to our:
                <ul class="ml-7">
                <li v-for="(item, index) in intellectualItems" :key="index">
                {{ item.title }}
                </li>
              </ul>
              ...may not be used in connection with any product or service without the prior written consent of <strong>{{ system_name }}</strong>.
            </p>
          </p>

          <p class="text-justify style-overflow-wrap">
            <strong class="title primary-text-color">4. Feedback and Suggestions</strong><br>
            <p class="ml-4">
                Any feedback, comments, ideas, or suggestions you provide regarding the Site or our services shall be deemed non-confidential.
                <strong>{{ system_name }}</strong> shall be free to use such information on an unrestricted basis, without any compensation or credit to you.
            </p>
          </p>

          <p class="text-justify style-overflow-wrap">
            <strong class="title primary-text-color">5. Termination</strong><br>
            <p class="ml-3">
               We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever,
               including without limitation if you breach the Terms. Upon termination, your right to use the service will immediately cease.
            </p>
          </p>

          <p class="text-justify style-overflow-wrap">
            <strong class="title primary-text-color">6. Limitation of Liability</strong><br>
            <p class="ml-3">
               In no event shall <strong>{{ system_name }}</strong> , nor its directors, employees, partners, or agents, be liable for any indirect, incidental, special, consequential,
               or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access
               to or use of (or inability to access or use) the service.
            </p>
          </p>

          <p class="text-justify style-overflow-wrap">
            <strong class="title primary-text-color">7. Governing Law</strong><br>
            <p class="ml-3">
               These Terms shall be governed and construed in accordance with the laws of the Philippines, without regard to its conflict of law provisions.
            </p>
          </p>

          <p class="text-justify style-overflow-wrap">
            <strong class="title primary-text-color">8. Changes</strong><br>
            <p class="ml-3">
               We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any significant changes
               by posting the new Terms on this page. What constitutes a material change will be determined at our sole discretion.
            </p>
          </p>

          <p class="text-justify style-overflow-wrap">
            <strong class="title primary-text-color">Contact Us</strong><br>
            <p class="ml-4">
                For any questions or concerns regarding your privacy, you may contact us using the following details at: <strong>{{ email_contact }}</strong>.
            </p>
          </p>
          </p>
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
