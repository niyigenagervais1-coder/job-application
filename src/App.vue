<template>
  <div class="app-container">
    <header class="app-header">
      <h1>Job Application Dashboard</h1>
    </header>

    <nav class="tab-navigation">
      <button
        @click="currentTab = 'applicant'"
        :class="{ active: currentTab === 'applicant' }"
        class="tab-button"
      >
        Applicant Form
      </button>
      <button
        @click="currentTab = 'admin'"
        :class="{ active: currentTab === 'admin' }"
        class="tab-button"
      >
        Administrator Dashboard
      </button>
    </nav>

    <main class="tab-content">
      <ApplicantForm
        v-if="currentTab === 'applicant'"
        @submit="handleApplicationSubmit"
      />
      <AdminDashboard
        v-else-if="currentTab === 'admin'"
        :applications="applications"
      />
    </main>
  </div>
</template>

<script>
import { ref } from 'vue'
import ApplicantForm from './components/ApplicantForm.vue'
import AdminDashboard from './components/AdminDashboard.vue'

export default {
  name: 'App',
  components: {
    ApplicantForm,
    AdminDashboard
  },
  setup() {
    const currentTab = ref('applicant')
    const applications = ref([])

    const handleApplicationSubmit = (applicationData) => {
      applications.value.push({
        id: Date.now(),
        ...applicationData,
        submittedAt: new Date().toLocaleString()
      })
    }

    return {
      currentTab,
      applications,
      handleApplicationSubmit
    }
  }
}
</script>

<style scoped>
.app-container {
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  overflow: hidden;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px 20px;
  text-align: center;
}

.app-header h1 {
  font-size: 28px;
  font-weight: 600;
}

.tab-navigation {
  display: flex;
  border-bottom: 2px solid #e0e0e0;
  background: #f5f5f5;
}

.tab-button {
  flex: 1;
  padding: 16px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  color: #666;
  transition: all 0.3s ease;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
}

.tab-button:hover {
  background: #eeeeee;
}

.tab-button.active {
  color: #667eea;
  border-bottom-color: #667eea;
}

.tab-content {
  padding: 30px;
  min-height: 400px;
}
</style>
