import React, { useState, useEffect } from 'react';
import { 
  User, 
  Lock, 
  Mail, 
  Search, 
  Plus, 
  GraduationCap, 
  DollarSign, 
  LogOut, 
  Camera, 
  ChevronRight,
  BookOpen,
  Calendar,
  CreditCard,
  UserCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const INITIAL_STUDENTS = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    password: 'password123',
    rollNumber: 'CS2023001',
    branch: 'Computer Science',
    yearBatch: '2023',
    phoneNumber: '555-0101',
    admissionType: 'Merit',
    parentDetails: 'Robert Johnson',
    address: '123 Baker St, London',
    photo: null,
    marks: {},
    attendance: {},
    fees: {}
  }
];

// --- Sub-components ---

const StudentCard = ({ student, selected, onClick, key }) => (
  <motion.div 
    whileHover={{ y: -4 }}
    onClick={onClick}
    className={`p-4 bg-white border cursor-pointer transition-all rounded-xl ${selected ? 'border-blue-500 ring-2 ring-blue-50' : 'border-slate-200 hover:border-blue-200'}`}
  >
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden border border-slate-100">
        {student.photo ? <img src={student.photo} alt={student.name} className="w-full h-full object-cover" /> : <UserCircle size={32} />}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-slate-900 truncate">{student.name}</h3>
        <p className="text-sm text-slate-500 truncate">{student.rollNumber}</p>
      </div>
      <ChevronRight size={16} className="text-slate-300" />
    </div>
  </motion.div>
);


function QuickActionCard({ icon, title, label, onClick }) {
  return (
    <motion.button 
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="p-4 bg-white border border-slate-200 rounded-2xl text-left hover:shadow-md hover:border-blue-100 transition-all group"
    >
      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-3 group-hover:bg-blue-50 transition-colors">
        {icon}
      </div>
      <p className="text-xs text-slate-400 font-medium mb-0.5">{label}</p>
      <p className="font-bold text-slate-900">{title}</p>
    </motion.button>
  );
}

function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-sm font-medium text-slate-900">{value || 'Not provided'}</p>
    </div>
  );
}

function FormInput({ label, placeholder, required = false, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{label} {required && '*'}</label>
      <input 
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}

// --- Main App ---

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [view, setView] = useState('overview');
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const savedStudents = localStorage.getItem('edu_students');
    if (savedStudents) setStudents(JSON.parse(savedStudents));
    else setStudents(INITIAL_STUDENTS);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (students.length > 0) localStorage.setItem('edu_students', JSON.stringify(students));
  }, [students]);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setView('overview');
  };

  const logout = () => {
    setIsAuthenticated(false);
    setView('overview');
    setSelectedStudent(null);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <div key="auth" className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200 overflow-hidden"
            >
              <div className="p-8">
                <div className="text-center mb-10">
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">EduStream Pro</h1>
                  <p className="text-slate-500">Management Information System</p>
                </div>

                <AnimatePresence mode="wait">
                  {authMode === 'forgot' ? (
                    <motion.div 
                      key="forgot"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h2 className="text-xl font-semibold mb-6">Reset Password</h2>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                              type="email" 
                              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                              placeholder="your@email.com"
                            />
                          </div>
                        </div>
                        <button 
                          onClick={() => alert('Reset link sent to your email!')}
                          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                        >
                          Send Reset Link
                        </button>
                        <button 
                          onClick={() => setAuthMode('signin')}
                          className="w-full text-sm text-slate-500 hover:text-slate-700"
                        >
                          Back to Sign In
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form 
                      key={authMode}
                      initial={{ opacity: 0, x: authMode === 'signup' ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: authMode === 'signup' ? -20 : 20 }}
                      onSubmit={handleLogin}
                      className="space-y-4"
                    >
                      <h2 className="text-xl font-semibold mb-6">{authMode === 'signin' ? 'Sign In' : 'Create Account'}</h2>
                      
                      {authMode === 'signup' && (
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                              type="text" 
                              required
                              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                              placeholder="John Doe"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email / Username</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input 
                            type="email" 
                            required
                            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            placeholder="admin@edu.pro"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input 
                            type="password" 
                            required
                            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            placeholder="••••••••"
                          />
                        </div>
                      </div>

                      {authMode === 'signup' && (
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                              type="password" 
                              required
                              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                              placeholder="••••••••"
                            />
                          </div>
                        </div>
                      )}

                      {authMode === 'signin' && (
                        <div className="text-right">
                          <button 
                            type="button"
                            onClick={() => setAuthMode('forgot')}
                            className="text-sm text-blue-600 hover:underline"
                          >
                            Forgot password?
                          </button>
                        </div>
                      )}

                      <button 
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                      >
                        {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
                      </button>

                      <p className="text-center text-sm text-slate-600 mt-4">
                        {authMode === 'signin' ? "Don't have an account?" : "Already have an account?"}
                        {' '}
                        <button 
                          type="button"
                          onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
                          className="text-blue-600 font-semibold hover:underline"
                        >
                          {authMode === 'signin' ? 'Sign Up' : 'Sign In'}
                        </button>
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col min-h-screen"
          >
            {/* Header / Nav */}
            <nav className="bg-white border-bottom border-slate-100 sticky top-0 z-30 shadow-sm">
              <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-8">
                  <div 
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => { setView('overview'); setSearchQuery(''); }}
                  >
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
                    <span className="font-bold text-lg hidden sm:block">EduStream</span>
                  </div>
                  <div className="flex gap-1">
                    <button 
                      onClick={() => { setView('students'); setSearchQuery(''); }}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${view === 'students' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
                    >
                      Students
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden md:block text-right mr-2">
                    <p className="text-xs font-semibold text-slate-900">Admin User</p>
                    <p className="text-[10px] text-slate-400">Administrator</p>
                  </div>
                  <button 
                    onClick={logout}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              </div>
            </nav>

            <main className="flex-1 bg-slate-50/50">
              <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
                {view === 'overview' ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-center py-12"
                  >
                    <button 
                      onClick={() => setView('students')}
                      className="group p-10 bg-white border border-slate-200 rounded-3xl text-left hover:shadow-2xl hover:shadow-blue-100 hover:border-blue-200 transition-all max-w-xl w-full"
                    >
                      <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                        <GraduationCap size={40} />
                      </div>
                      <h2 className="text-3xl font-bold text-slate-900 mb-2">Student Management</h2>
                      <p className="text-slate-500 text-lg">Create profiles, manage attendance, marks, and track fee records.</p>
                      <div className="mt-8 flex items-center text-blue-600 font-bold gap-2">
                        <span>Get Started</span>
                        <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  </motion.div>
                ) : (
                  <>
                    {/* Search Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                          Student Management
                        </h1>
                        <p className="text-slate-500 text-sm">Welcome back to the admin portal.</p>
                      </div>
                      <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="text" 
                          placeholder="Search by name or roll number..."
                          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                      {/* Student List */}
                      <div className="lg:col-span-1 space-y-4">
                        <button 
                          onClick={() => { setModalType('createStudent'); setIsModalOpen(true); }}
                          className="w-full bg-blue-600 text-white p-3 rounded-xl font-medium hover:bg-blue-700 flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-100"
                        >
                          <Plus size={18} />
                          Add New Student
                        </button>
                        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                          {students
                            .filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()))
                            .map(s => (
                              <StudentCard 
                                key={s.id} 
                                student={s} 
                                selected={selectedStudent?.id === s.id}
                                onClick={() => setSelectedStudent(s)}
                              />
                            ))
                          }
                        </div>
                      </div>

                      {/* Student Details */}
                      <div className="lg:col-span-3 space-y-6">
                        {!selectedStudent ? (
                          <div className="h-full min-h-[400px] bg-white border border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center text-slate-400 text-center p-8">
                            <GraduationCap size={48} className="mb-4 opacity-20" />
                            <p className="text-lg font-medium">Select a student to manage details</p>
                            <p className="text-sm">View attendance, marks, and fee status here.</p>
                          </div>
                        ) : (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-6"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                              <QuickActionCard 
                                icon={<BookOpen className="text-blue-600" />} 
                                title="Student Marks" 
                                onClick={() => { setModalType('marks'); setIsModalOpen(true); }}
                                label="Academic Performance"
                              />
                              <QuickActionCard 
                                icon={<Calendar className="text-orange-600" />} 
                                title="Attendance" 
                                onClick={() => { setModalType('attendance'); setIsModalOpen(true); }}
                                label="Monthly Tracking"
                              />
                              <QuickActionCard 
                                icon={<CreditCard className="text-green-600" />} 
                                title="Fee Details" 
                                onClick={() => { setModalType('fees'); setIsModalOpen(true); }}
                                label="Financial Status"
                              />
                              <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-col justify-center">
                                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Status</p>
                                <p className="text-lg font-bold">Enrolled</p>
                              </div>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                              <div className="flex items-center gap-6 mb-8">
                                <div className="w-24 h-24 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden border border-slate-100">
                                  {selectedStudent.photo ? <img src={selectedStudent.photo} alt={selectedStudent.name} className="w-full h-full object-cover" /> : <UserCircle size={64} />}
                                </div>
                                <div>
                                  <h2 className="text-2xl font-bold text-slate-900">{selectedStudent.name}</h2>
                                  <p className="text-slate-500 font-medium">{selectedStudent.rollNumber} • {selectedStudent.branch}</p>
                                  <div className="flex gap-2 mt-2">
                                    <span className="text-[11px] font-bold bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full uppercase">{selectedStudent.yearBatch} Batch</span>
                                    <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full uppercase">{selectedStudent.admissionType}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                                <DetailItem label="Email Address" value={selectedStudent.email} />
                                <DetailItem label="Phone Number" value={selectedStudent.phoneNumber} />
                                <DetailItem label="Parent / Guardian" value={selectedStudent.parentDetails} />
                                <DetailItem label="Batch/Year" value={selectedStudent.yearBatch} />
                                <DetailItem label="Address" value={selectedStudent.address} />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  {modalType === 'createStudent' && 'Create New Student'}
                  {modalType === 'marks' && `Academic Marks - ${selectedStudent?.name}`}
                  {modalType === 'attendance' && `Monthly Attendance - ${selectedStudent?.name}`}
                  {modalType === 'fees' && `Fee Details - ${selectedStudent?.name}`}
                </h2>
                <button onClick={() => { setIsModalOpen(false); setModalType(null); }} className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                  <Plus className="rotate-45" size={24} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
                {modalType === 'createStudent' && <CreateStudentForm onClose={() => setIsModalOpen(false)} onSave={(s) => setStudents(prev => [...prev, s])} />}
                {modalType === 'marks' && selectedStudent && <MarksTable student={selectedStudent} onUpdate={(updated) => setStudents(prev => prev.map(s => s.id === updated.id ? updated : s))} />}
                {modalType === 'attendance' && selectedStudent && <AttendanceTable student={selectedStudent} onUpdate={(updated) => setStudents(prev => prev.map(s => s.id === updated.id ? updated : s))} />}
                {modalType === 'fees' && selectedStudent && <FeesTable student={selectedStudent} onUpdate={(updated) => setStudents(prev => prev.map(s => s.id === updated.id ? updated : s))} />}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Forms & Detailed View Components ---

function CreateStudentForm({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    rollNumber: '',
    branch: '',
    yearBatch: '',
    phoneNumber: '',
    admissionType: 'Regular',
    parentDetails: '',
    address: '',
    photo: null
  });

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newStudent = {
      ...formData,
      id: Date.now().toString(),
      marks: {},
      attendance: {},
      fees: {}
    };
    onSave(newStudent);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col items-center mb-6">
        <label className="relative cursor-pointer group">
          <div className="w-28 h-28 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:border-blue-200 transition-all overflow-hidden">
            {formData.photo ? (
              <img src={formData.photo} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <>
                <Camera size={28} className="mb-1 group-hover:text-blue-500" />
                <span className="text-[10px] font-bold group-hover:text-blue-600">STUDENT PHOTO</span>
              </>
            )}
          </div>
          <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
          {formData.photo && <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[10px] font-bold transition-opacity">CHANGE</div>}
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput label="Full Name" placeholder="Student's name" required value={formData.name} onChange={v => setFormData(f => ({...f, name: v}))} />
        <FormInput label="Email Address" placeholder="student@example.com" required type="email" value={formData.email} onChange={v => setFormData(f => ({...f, email: v}))} />
        <FormInput label="Password" placeholder="••••••••" required type="password" value={formData.password} onChange={v => setFormData(f => ({...f, password: v}))} />
        <FormInput label="Roll Number" placeholder="e.g. CS2023001" required value={formData.rollNumber} onChange={v => setFormData(f => ({...f, rollNumber: v}))} />
        <FormInput label="Branch" placeholder="e.g. Computer Science" value={formData.branch} onChange={v => setFormData(f => ({...f, branch: v}))} />
        <FormInput label="Year / Batch" placeholder="e.g. 2023" value={formData.yearBatch} onChange={v => setFormData(f => ({...f, yearBatch: v}))} />
        <FormInput label="Phone Number" placeholder="555-0000" value={formData.phoneNumber} onChange={v => setFormData(f => ({...f, phoneNumber: v}))} />
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Admission Type</label>
          <select 
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.admissionType}
            onChange={e => setFormData(f => ({...f, admissionType: e.target.value}))}
          >
            <option>Regular</option>
            <option>Merit</option>
            <option>Management</option>
            <option>Scholarship</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <FormInput label="Parent / Guardian Details" placeholder="Parent name and contact" value={formData.parentDetails} onChange={v => setFormData(f => ({...f, parentDetails: v}))} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Permanent Address</label>
          <textarea 
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
            placeholder="Complete address..."
            value={formData.address}
            onChange={e => setFormData(f => ({...f, address: e.target.value}))}
          ></textarea>
        </div>
      </div>
      <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
        Create Student Profile
      </button>
    </form>
  );
}

function MarksTable({ student, onUpdate }) {
  const [step, setStep] = useState('years');
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSem, setSelectedSem] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  
  const [editingMarks, setEditingMarks] = useState(student.marks || {});
  const [newSubject, setNewSubject] = useState('');

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
  const semesters = ['Semester 1', 'Semester 2'];
  const types = ['Internal', 'External'];

  const handleUpdateMark = (subject, val) => {
    if (!selectedYear || !selectedSem || !selectedType) return;

    setEditingMarks(prev => {
      const yearData = prev[selectedYear] || {};
      const semData = yearData[selectedSem] || { internal: {}, external: {} };
      const typeData = { ...semData[selectedType], [subject]: val };
      
      return {
        ...prev,
        [selectedYear]: {
          ...yearData,
          [selectedSem]: {
            ...semData,
            [selectedType]: typeData
          }
        }
      };
    });
  };

  const addSubject = () => {
    if (!newSubject.trim() || !selectedYear || !selectedSem || !selectedType) return;
    handleUpdateMark(newSubject.trim(), '');
    setNewSubject('');
  };

  const removeSubject = (subject) => {
    if (!selectedYear || !selectedSem || !selectedType) return;
    setEditingMarks(prev => {
      const yearData = prev[selectedYear] || {};
      const semData = yearData[selectedSem] || { internal: {}, external: {} };
      const typeData = { ...semData[selectedType] };
      delete typeData[subject];
      
      return {
        ...prev,
        [selectedYear]: {
          ...yearData,
          [selectedSem]: {
            ...semData,
            [selectedType]: typeData
          }
        }
      };
    });
  };

  const save = () => {
    onUpdate({ ...student, marks: editingMarks });
    alert('Academic records updated successfully!');
  };

  const goBack = () => {
    if (step === 'entry') setStep('types');
    else if (step === 'types') setStep('semesters');
    else if (step === 'semesters') setStep('years');
  };

  const currentMarks = (selectedYear && selectedSem && selectedType) 
    ? editingMarks[selectedYear]?.[selectedSem]?.[selectedType] || {} 
    : {};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <button 
            onClick={() => setStep('years')} 
            className={`hover:text-blue-600 transition-colors ${step === 'years' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            Marks
          </button>
          {selectedYear && (
            <>
              <ChevronRight size={14} className="text-slate-300" />
              <button 
                onClick={() => setStep('semesters')}
                className={`hover:text-blue-600 transition-colors ${step === 'semesters' ? 'text-blue-600' : 'text-slate-400'}`}
              >
                {selectedYear}
              </button>
            </>
          )}
          {selectedSem && (
            <>
              <ChevronRight size={14} className="text-slate-300" />
              <button 
                onClick={() => setStep('types')}
                className={`hover:text-blue-600 transition-colors ${step === 'types' ? 'text-blue-600' : 'text-slate-400'}`}
              >
                {selectedSem}
              </button>
            </>
          )}
          {selectedType && (
            <>
              <ChevronRight size={14} className="text-slate-300" />
              <span className="text-blue-600 capitalize">{selectedType}</span>
            </>
          )}
        </div>
        {step !== 'years' && (
          <button 
            onClick={goBack}
            className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1 transition-colors bg-slate-100 px-3 py-1.5 rounded-full"
          >
            ← Back
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {step === 'years' && (
          <motion.div 
            key="years"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {years.map(year => (
              <Box 
                key={year}
                title={year}
                icon={<GraduationCap size={32} />}
                onClick={() => { setSelectedYear(year); setStep('semesters'); }}
              />
            ))}
          </motion.div>
        )}

        {step === 'semesters' && (
          <motion.div 
            key="semesters"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {semesters.map(sem => (
              <Box 
                key={sem}
                title={sem}
                subtitle={`Academic Year: ${selectedYear}`}
                icon={<BookOpen size={32} />}
                onClick={() => { setSelectedSem(sem); setStep('types'); }}
              />
            ))}
          </motion.div>
        )}

        {step === 'types' && (
          <motion.div 
            key="types"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {types.map(type => (
              <Box 
                key={type}
                title={type}
                subtitle={`${selectedYear} • ${selectedSem}`}
                icon={type === 'Internal' ? <Calendar size={32} /> : <CreditCard size={32} />}
                onClick={() => { setSelectedType(type.toLowerCase()); setStep('entry'); }}
              />
            ))}
          </motion.div>
        )}

        {step === 'entry' && (
          <motion.div 
            key="entry"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 uppercase tracking-tight text-sm">
                  {selectedYear} • {selectedSem} • <span className="text-blue-600">{selectedType}</span>
                </h3>
                <p className="text-xs text-slate-500">Add or edit marks for each subject below.</p>
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="New Subject..."
                  className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none w-40"
                  value={newSubject}
                  onChange={e => setNewSubject(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addSubject()}
                />
                <button 
                  onClick={addSubject}
                  className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {Object.keys(currentMarks).length === 0 ? (
                <div className="py-12 text-center text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl">
                  <p className="text-sm">No subjects added yet.</p>
                  <p className="text-xs">Add a subject above to start entering marks.</p>
                </div>
              ) : (
                Object.entries(currentMarks).map(([subject, mark]) => (
                  <div key={subject} className="flex items-center gap-4 bg-white p-3 rounded-xl border border-slate-200 hover:border-blue-200 transition-all">
                    <div className="flex-1">
                      <p className="text-xs font-bold text-slate-400 uppercase mb-0.5">Subject</p>
                      <p className="font-semibold text-slate-900">{subject}</p>
                    </div>
                    <div className="w-32">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-0.5 text-center">Marks</p>
                      <input 
                        type="text" 
                        placeholder="—"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-center font-bold text-blue-600 focus:ring-2 focus:ring-blue-500 outline-none"
                        value={mark}
                        onChange={e => handleUpdateMark(subject, e.target.value)}
                      />
                    </div>
                    <button 
                      onClick={() => removeSubject(subject)}
                      className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Plus className="rotate-45" size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <button 
              onClick={save} 
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
            >
              Update Academic Repository
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Box({ title, subtitle, icon, onClick }) {
  return (
    <motion.button
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="p-6 md:p-8 bg-white border border-slate-200 rounded-3xl text-center hover:shadow-xl hover:border-blue-200 transition-all group flex flex-col items-center justify-center gap-4 min-h-[160px]"
    >
      <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
        {icon}
      </div>
      <div>
        <h3 className="text-lg md:text-xl font-bold text-slate-900">{title}</h3>
        {subtitle && <p className="text-slate-500 text-xs mt-1">{subtitle}</p>}
      </div>
    </motion.button>
  );
}

function AttendanceTable({ student, onUpdate }) {
  const [editingAttendance, setEditingAttendance] = useState(student.attendance || {});

  const handleUpdate = (month, field, val) => {
    setEditingAttendance(prev => ({
      ...prev,
      [month]: {
        ...(prev[month] || { present: 0, total: 25 }),
        [field]: parseInt(val) || 0
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {MONTHS.map(month => (
          <div key={month} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">{month}</p>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-blue-600"
                value={editingAttendance[month]?.present || 0}
                onChange={e => handleUpdate(month, 'present', e.target.value)}
              />
              <span className="text-slate-300">/</span>
              <input 
                type="number" 
                className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-500"
                value={editingAttendance[month]?.total || 25}
                onChange={e => handleUpdate(month, 'total', e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>
      <button 
        onClick={() => { onUpdate({...student, attendance: editingAttendance}); alert('Attendance saved!'); }}
        className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl"
      >
        Save Attendance Records
      </button>
    </div>
  );
}

function FeesTable({ student, onUpdate }) {
  const years = ['Year 1', 'Year 2', 'Year 3', 'Year 4'];
  const [editingFees, setEditingFees] = useState(student.fees || {});

  const handleUpdate = (year, field, val) => {
    setEditingFees(prev => ({
      ...prev,
      [year]: {
        ...(prev[year] || { total: 0, paid: 0 }),
        [field]: parseInt(val) || 0
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {years.map(year => {
          const total = editingFees[year]?.total || 0;
          const paid = editingFees[year]?.paid || 0;
          const balance = total - paid;

          return (
            <div key={year} className="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-6">
              <p className="font-bold text-slate-700 min-w-[80px]">{year}</p>
              <div className="flex-1 grid grid-cols-2 gap-4">
                <FormInput label="Total Fee" placeholder="0" value={total} onChange={v => handleUpdate(year, 'total', v)} />
                <FormInput label="Paid Amount" placeholder="0" value={paid} onChange={v => handleUpdate(year, 'paid', v)} />
              </div>
              <div className="text-right min-w-[100px]">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-0.5">Balance</p>
                <p className={`font-bold ${balance > 0 ? 'text-red-500' : 'text-green-500'}`}>${balance}</p>
              </div>
            </div>
          );
        })}
      </div>
      <button 
        onClick={() => { onUpdate({...student, fees: editingFees}); alert('Financial records updated!'); }}
        className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl"
      >
        Update Fee Structure
      </button>
    </div>
  );
}

