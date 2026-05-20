<template>
  <div class="applicant-form">
    <h2>Job Application Form</h2>
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label for="firstName">First Name *</label>
        <input
          id="firstName"
          v-model="form.firstName"
          type="text"
          placeholder="Enter your first name"
          required
        />
      </div>

      <div class="form-group">
        <label for="lastName">Last Name *</label>
        <input
          id="lastName"
          v-model="form.lastName"
          type="text"
          placeholder="Enter your last name"
          required
        />
      </div>

      <div class="form-group">
        <label for="dob">Date of Birth *</label>
        <input
          id="dob"
          v-model="form.dateOfBirth"
          type="date"
          required
        />
      </div>

      <div class="form-group">
        <label for="address">Address *</label>
        <textarea
          id="address"
          v-model="form.address"
          placeholder="Enter your full address"
          rows="3"
          required
        ></textarea>
      </div>

      <div class="form-group">
        <label for="phone">Phone Number *</label>
        <input
          id="phone"
          v-model="form.phoneNumber"
          type="tel"
          placeholder="Enter your phone number"
          required
        />
      </div>

      <div class="form-group">
        <label>Gender *</label>
        <div class="radio-group">
          <label class="radio-label">
            <input
              v-model="form.gender"
              type="radio"
              value="Male"
              required
            />
            Male
          </label>
          <label class="radio-label">
            <input
              v-model="form.gender"
              type="radio"
              value="Female"
              required
            />
            Female
          </label>
          <label class="radio-label">
            <input
              v-model="form.gender"
              type="radio"
              value="Other"
              required
            />
            Other
          </label>
        </div>
      </div>

      <div class="form-group">
        <label for="nationalId">National ID *</label>
        <input
          id="nationalId"
          v-model="form.nationalId"
          type="text"
          placeholder="Enter your national ID"
          required
        />
      </div>

      <div class="form-actions">
        <button type="submit" class="btn-submit">Submit Application</button>
        <button type="reset" @click="resetForm" class="btn-reset">Clear</button>
      </div>

      <div v-if="successMessage" class="success-message">
        {{ successMessage }}
      </div>
    </form>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'ApplicantForm',
  emits: ['submit'],
  setup(props, { emit }) {
    const form = ref({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      address: '',
      phoneNumber: '',
      gender: '',
      nationalId: ''
    })

    const successMessage = ref('')

    const submitForm = () => {
      emit('submit', { ...form.value })
      successMessage.value = 'Application submitted successfully! ✓'
      form.value = {
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        address: '',
        phoneNumber: '',
        gender: '',
        nationalId: ''
      }
      setTimeout(() => {
        successMessage.value = ''
      }, 3000)
    }

    const resetForm = () => {
      form.value = {
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        address: '',
        phoneNumber: '',
        gender: '',
        nationalId: ''
      }
      successMessage.value = ''
    }

    return {
      form,
      successMessage,
      submitForm,
      resetForm
    }
  }
}
</script>

<style scoped>
.applicant-form {
  max-width: 600px;
  margin: 0 auto;
}

.applicant-form h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 22px;
}

.form-group {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
}

label {
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
}

input[type="text"],
input[type="date"],
input[type="tel"],
textarea {
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.3s ease;
}

input[type="text"]:focus,
input[type="date"]:focus,
input[type="tel"]:focus,
textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

textarea {
  resize: vertical;
  min-height: 80px;
}

.radio-group {
  display: flex;
  gap: 20px;
}

.radio-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-weight: normal;
  margin-bottom: 0;
}

.radio-label input {
  margin-right: 8px;
  cursor: pointer;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 30px;
}

.btn-submit,
.btn-reset {
  flex: 1;
  padding: 12px 20px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-submit {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-reset {
  background: #f0f0f0;
  color: #333;
}

.btn-reset:hover {
  background: #e0e0e0;
}

.success-message {
  margin-top: 20px;
  padding: 12px 16px;
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
  border-radius: 4px;
  text-align: center;
}
</style>
