# Job Application Dashboard

A Vue.js Single Page Application (SPA) for managing job applications with a user form and administrator dashboard.

## Features

- **Tab Navigation**: Switch between Applicant Form and Administrator Dashboard
- **Applicant Form**: 
  - First Name and Last Name (text input)
  - Date of Birth (date picker)
  - Address (textarea)
  - Phone Number (tel input)
  - Gender (radio buttons)
  - National ID (text/number input)
  - Form validation and success message
  - Clear button to reset form

- **Administrator Dashboard**:
  - View all submitted applications
  - Display applications in both table and card layouts
  - Real-time update of submitted applications
  - Total application counter

## Project Structure

```
├── index.html                 # HTML entry point
├── vite.config.js             # Vite configuration
├── package.json               # Project dependencies
├── src/
│   ├── main.js               # Vue app initialization
│   ├── App.vue               # Main app component with tab navigation
│   └── components/
│       ├── ApplicantForm.vue  # Applicant form component
│       └── AdminDashboard.vue # Administrator dashboard component
└── README.md                  # Project documentation
```

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will open automatically in your browser at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Technologies Used

- **Vue 3**: Progressive JavaScript framework
- **Vite**: Next generation frontend build tool
- **JavaScript**: Application logic
- **CSS**: Styling with gradient effects and responsive design

## How to Use

### Applicant Tab
1. Fill in all required fields in the form
2. Click "Submit Application" to submit your data
3. A success message will appear confirming the submission
4. The form will clear automatically for the next applicant

### Administrator Tab
1. View all submitted applications
2. Applications are displayed in:
   - A detailed table view showing all key information
   - Card view for a visual overview
3. Each application shows:
   - ID
   - Name
   - Date of Birth
   - Address
   - Phone Number
   - Gender
   - National ID
   - Submission timestamp

## State Management

The application uses Vue 3's Composition API with:
- `ref()` for reactive data
- `v-model` for two-way form binding
- Props and emits for component communication
- Parent component manages shared state (applications array)

## Styling

- Modern gradient design (purple theme)
- Responsive layout that works on mobile and desktop
- Smooth transitions and hover effects
- Accessibility-focused form controls

## Browser Support

Modern browsers that support ES6 modules and Vue 3:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
