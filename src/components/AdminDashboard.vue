<template>
  <div class="admin-dashboard">
    <h2>Administrator Dashboard</h2>
    
    <div v-if="applications.length === 0" class="no-data">
      <p>No applications submitted yet.</p>
    </div>

    <div v-else class="applications-summary">
      <p class="total-count">Total Applications: <strong>{{ applications.length }}</strong></p>
    </div>

    <div v-if="applications.length > 0" class="applications-table">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Date of Birth</th>
            <th>Phone</th>
            <th>Gender</th>
            <th>National ID</th>
            <th>Submitted At</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="app in applications" :key="app.id">
            <td>{{ app.id }}</td>
            <td>{{ app.firstName }}</td>
            <td>{{ app.lastName }}</td>
            <td>{{ formatDate(app.dateOfBirth) }}</td>
            <td>{{ app.phoneNumber }}</td>
            <td>{{ app.gender }}</td>
            <td>{{ app.nationalId }}</td>
            <td>{{ app.submittedAt }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="applications.length > 0" class="applications-cards">
      <div v-for="app in applications" :key="app.id" class="application-card">
        <div class="card-header">
          <h3>{{ app.firstName }} {{ app.lastName }}</h3>
          <span class="app-id">ID: {{ app.id }}</span>
        </div>
        <div class="card-body">
          <p><strong>Date of Birth:</strong> {{ formatDate(app.dateOfBirth) }}</p>
          <p><strong>Address:</strong> {{ app.address }}</p>
          <p><strong>Phone:</strong> {{ app.phoneNumber }}</p>
          <p><strong>Gender:</strong> {{ app.gender }}</p>
          <p><strong>National ID:</strong> {{ app.nationalId }}</p>
          <p><strong>Submitted:</strong> {{ app.submittedAt }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminDashboard',
  props: {
    applications: {
      type: Array,
      required: true
    }
  },
  methods: {
    formatDate(dateStr) {
      if (!dateStr) return 'N/A'
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }
  }
}
</script>

<style scoped>
.admin-dashboard {
  max-width: 1000px;
  margin: 0 auto;
}

.admin-dashboard h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 22px;
}

.no-data {
  text-align: center;
  padding: 40px 20px;
  color: #999;
  background: #f9f9f9;
  border-radius: 4px;
}

.applications-summary {
  margin-bottom: 20px;
  padding: 15px;
  background: #e8f4f8;
  border-left: 4px solid #667eea;
  border-radius: 4px;
}

.total-count {
  margin: 0;
  color: #333;
  font-size: 16px;
}

.applications-table {
  margin-bottom: 40px;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
}

thead {
  background: #f5f5f5;
  border-bottom: 2px solid #ddd;
}

th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

td {
  padding: 12px;
  border-bottom: 1px solid #eee;
  color: #666;
  font-size: 14px;
}

tbody tr:hover {
  background: #f9f9f9;
}

tbody tr:last-child td {
  border-bottom: none;
}

.applications-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.application-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.application-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  font-size: 18px;
}

.app-id {
  font-size: 12px;
  opacity: 0.9;
}

.card-body {
  padding: 15px;
}

.card-body p {
  margin: 8px 0;
  color: #666;
  font-size: 14px;
}

.card-body strong {
  color: #333;
}

@media (max-width: 768px) {
  table {
    font-size: 12px;
  }

  th,
  td {
    padding: 8px;
  }

  .applications-cards {
    grid-template-columns: 1fr;
  }
}
</style>
