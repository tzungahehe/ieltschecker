import React, { useState, useEffect } from 'react';
import { 
  User, 
  GraduationCap, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Award, 
  BarChart3, 
  BookOpen, 
  Send, 
  RefreshCw, 
  Search, 
  Check, 
  Lock, 
  Key, 
  Plus, 
  FolderOpen, 
  FileText, 
  Filter, 
  ArrowRight, 
  Eye, 
  BookMarked, 
  Layers,
  Sparkles
} from 'lucide-react';

// Key IELTS Reading Answers with flexible matching options
const ANSWER_KEY = {
  1: { type: 'tfng', answer: 'TRUE', note: 'a teacher or course tutor will not tell students what to do but will give them options...' },
  2: { type: 'tfng', answer: 'NOT GIVEN', note: 'There is a reference to teachers, students... but no mention of whether teachers show an interest...' },
  3: { type: 'tfng', answer: 'TRUE', note: 'Australians are uncomfortable with differences in status and hence idealise treating everyone equally.' },
  4: { type: 'tfng', answer: 'FALSE', note: 'some students may be critical of others who they perceive as doing nothing but study.' },
  5: { type: 'tfng', answer: 'FALSE', note: 'Australian notions of privacy mean that areas such as financial matters are only discussed with close friends.' },
  6: { type: 'tfng', answer: 'NOT GIVEN', note: 'There is mention of Australians, friendship... but no comparison is made regarding friendliness.' },
  7: { type: 'fill', answer: ['honeymoon'], label: 'Honeymoon' },
  8: { type: 'fill', answer: ['similarities'], label: 'similarities' },
  9: { type: 'fill', answer: ['a month', 'one month', 'a/one month', '1 month'], label: 'a/one month' },
  10: { type: 'fill', answer: ['enthusiasm'], label: 'enthusiasm' },
  11: { type: 'fill', answer: ['cultural clues', 'cutural clues', 'clues'], label: '(cultural) clues' },
  12: { type: 'fill', answer: ['problem-solving skills', 'skills', 'problem solving skills'], label: '(problem-solving) skills' },
  13: { type: 'fill', answer: ['adaptation'], label: 'Adaptation' }
};

// Initial Library / Materials Database
const INITIAL_LIBRARY = [
  {
    id: 'lib-1',
    title: 'IELTS Reading Passage 1: Cultural Adaptation & Student Life',
    category: 'Reading',
    description: 'Bài tập 13 câu gồm True/False/Not Given và Short Answers về đời sống sinh viên tại Úc.',
    questionCount: 13,
    status: 'active',
    author: 'Giáo viên IELTS',
    dateAdded: '2025-02-15'
  },
  {
    id: 'lib-2',
    title: 'IELTS Reading Passage 2: The History of Australian Education',
    category: 'Reading',
    description: 'Luyện tập dạng Matching Headings và Multiple Choice cho trình độ Target 6.5+.',
    questionCount: 14,
    status: 'coming_soon',
    author: 'Giáo viên IELTS',
    dateAdded: '2025-02-18'
  },
  {
    id: 'lib-3',
    title: 'IELTS Listening Practice - Section 1: Course Registration',
    category: 'Listening',
    description: 'Luyện kỹ năng nghe chép chính tả điền Form và Số điện thoại / Địa chỉ.',
    questionCount: 10,
    status: 'coming_soon',
    author: 'Giáo viên IELTS',
    dateAdded: '2025-02-20'
  },
  {
    id: 'lib-4',
    title: 'Academic Vocabulary Builder - Unit 1: Higher Education',
    category: 'Vocabulary',
    description: '50 từ vựng ăn điểm chủ đề Education & Campus Life kèm bài tập tự ôn.',
    questionCount: 20,
    status: 'active',
    author: 'Giáo viên IELTS',
    dateAdded: '2025-02-10'
  }
];

// Smart Answer Matching Function
const checkAnswer = (qNum, studentAns) => {
  if (!studentAns || !studentAns.trim()) return false;
  const key = ANSWER_KEY[qNum];
  const cleanInput = studentAns.trim().toLowerCase();

  if (key.type === 'tfng') {
    return cleanInput === key.answer.toLowerCase();
  } else if (key.type === 'fill') {
    return key.answer.some(validAns => validAns.toLowerCase() === cleanInput);
  }
  return false;
};

export default function App() {
  // Main Navigation Tabs: 'student' | 'teacher' | 'library'
  const [activeTab, setActiveTab] = useState('student');

  // Teacher Authentication States
  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [teacherPassword, setTeacherPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Student Flow States
  const [step, setStep] = useState('login'); // 'login' | 'exam' | 'result'
  const [studentInfo, setStudentInfo] = useState({ name: '', classCode: '' });
  const [userAnswers, setUserAnswers] = useState({});
  const [submissionTime, setSubmissionTime] = useState(null);
  const [score, setScore] = useState(0);

  // Material Library State
  const [libraryItems, setLibraryItems] = useState(() => {
    const saved = localStorage.getItem('ielts_library_items');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return INITIAL_LIBRARY; }
    }
    return INITIAL_LIBRARY;
  });
  const [libraryFilter, setLibraryFilter] = useState('ALL');
  const [showAddMaterialModal, setShowAddMaterialModal] = useState(false);
  const [newMaterial, setNewMaterial] = useState({ title: '', category: 'Reading', description: '', questionCount: 10 });

  // Global Submissions Tracked in LocalStorage
  const [allSubmissions, setAllSubmissions] = useState(() => {
    const saved = localStorage.getItem('ielts_student_tracker');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [
      { id: '1', name: 'Nguyen Van A', classCode: 'IELTS-K84', progress: 13, status: 'submitted', score: 11, submittedAt: '10:15 AM', answers: { 1: 'TRUE', 2: 'NOT GIVEN', 3: 'TRUE', 4: 'FALSE', 5: 'FALSE', 6: 'NOT GIVEN', 7: 'Honeymoon', 8: 'similarities', 9: 'one month', 10: 'enthusiasm', 11: 'clues', 12: 'skills', 13: 'Adaptation' } },
      { id: '2', name: 'Tran Thi B', classCode: 'IELTS-K84', progress: 8, status: 'in_progress', score: null, submittedAt: null, answers: { 1: 'TRUE', 2: 'FALSE', 3: 'TRUE', 7: 'Honeymoon' } }
    ];
  });

  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedClass, setSelectedClass] = useState('ALL');

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem('ielts_student_tracker', JSON.stringify(allSubmissions));
  }, [allSubmissions]);

  useEffect(() => {
    localStorage.setItem('ielts_library_items', JSON.stringify(libraryItems));
  }, [libraryItems]);

  // Handle Tab Switching & Password Verification
  const handleTabClick = (tab) => {
    if (tab === 'teacher' && !isTeacherAuthenticated) {
      setShowPasswordModal(true);
      return;
    }
    setActiveTab(tab);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    // Default Password: 123456
    if (teacherPassword === '171331') {
      setIsTeacherAuthenticated(true);
      setShowPasswordModal(false);
      setTeacherPassword('');
      setPasswordError('');
      setActiveTab('teacher');
    } else {
      setPasswordError('Mật khẩu không chính xác!');
    }
  };

  // Student Input Handlers
  const handleAnswerChange = (qNum, val) => {
    const updatedAnswers = { ...userAnswers, [qNum]: val };
    setUserAnswers(updatedAnswers);

    const completedCount = Object.keys(updatedAnswers).filter(k => updatedAnswers[k] && updatedAnswers[k].trim() !== '').length;

    if (currentSessionId) {
      setAllSubmissions(prev => prev.map(item => {
        if (item.id === currentSessionId) {
          return {
            ...item,
            progress: completedCount,
            answers: updatedAnswers,
            lastActive: new Date().toLocaleTimeString()
          };
        }
        return item;
      }));
    }
  };

  const handleStartExam = (e) => {
    e.preventDefault();
    if (!studentInfo.name.trim() || !studentInfo.classCode.trim()) return;

    const newId = Date.now().toString();
    setCurrentSessionId(newId);
    
    const newStudentEntry = {
      id: newId,
      name: studentInfo.name.trim(),
      classCode: studentInfo.classCode.trim().toUpperCase(),
      progress: 0,
      status: 'in_progress',
      score: null,
      submittedAt: null,
      answers: {}
    };

    setAllSubmissions(prev => [newStudentEntry, ...prev]);
    setStep('exam');
  };

  const handleSubmitExam = () => {
    let calculatedScore = 0;
    Object.keys(ANSWER_KEY).forEach(qNum => {
      if (checkAnswer(qNum, userAnswers[qNum])) {
        calculatedScore++;
      }
    });

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setScore(calculatedScore);
    setSubmissionTime(timeStr);

    setAllSubmissions(prev => prev.map(item => {
      if (item.id === currentSessionId) {
        return {
          ...item,
          progress: 13,
          status: 'submitted',
          score: calculatedScore,
          submittedAt: timeStr,
          answers: userAnswers
        };
      }
      return item;
    }));

    setStep('result');
  };

  const handleResetSession = () => {
    setStudentInfo({ name: '', classCode: '' });
    setUserAnswers({});
    setCurrentSessionId(null);
    setStep('login');
  };

  // Add Material Handler
  const handleAddMaterial = (e) => {
    e.preventDefault();
    if (!newMaterial.title.trim()) return;

    const itemToAdd = {
      id: `lib-${Date.now()}`,
      title: newMaterial.title,
      category: newMaterial.category,
      description: newMaterial.description || 'Chưa có mô tả chi tiết.',
      questionCount: parseInt(newMaterial.questionCount) || 10,
      status: 'active',
      author: 'Giáo viên',
      dateAdded: new Date().toISOString().split('T')[0]
    };

    setLibraryItems([itemToAdd, ...libraryItems]);
    setNewMaterial({ title: '', category: 'Reading', description: '', questionCount: 10 });
    setShowAddMaterialModal(false);
  };

  const answeredCount = Object.keys(userAnswers).filter(k => userAnswers[k] && userAnswers[k].trim() !== '').length;
  const progressPercent = Math.round((answeredCount / 13) * 100);

  const filteredSubmissions = allSubmissions.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchFilter.toLowerCase()) || 
                          item.classCode.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesClass = selectedClass === 'ALL' || item.classCode === selectedClass;
    return matchesSearch && matchesClass;
  });

  const uniqueClasses = ['ALL', ...new Set(allSubmissions.map(s => s.classCode))];

  const filteredLibrary = libraryItems.filter(item => {
    if (libraryFilter === 'ALL') return true;
    return item.category === libraryFilter;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* HEADER BAR */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-md">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 text-base sm:text-lg leading-tight">
                IELTS Reading Portal
              </h1>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                Hệ thống làm bài & Theo dõi tiến độ Real-time
              </p>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => handleTabClick('student')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'student'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Làm Bài</span>
            </button>

            <button
              onClick={() => handleTabClick('library')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'library'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FolderOpen className="w-4 h-4" />
              <span>Kho Bài Tập</span>
            </button>

            <button
              onClick={() => handleTabClick('teacher')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'teacher'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Giáo Viên</span>
              {!isTeacherAuthenticated && <Lock className="w-3 h-3 text-slate-400 ml-0.5" />}
              <span className="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full text-[10px] font-bold ml-1">
                {allSubmissions.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* ================= TAB 1: STUDENT QUIZ INTERFACE ================= */}
        {activeTab === 'student' && (
          <div>
            {step === 'login' && (
              <div className="max-w-md mx-auto my-8 sm:my-16">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-2xl -mr-10 -mt-10"></div>
                  
                  <div className="text-center mb-8 relative">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl mb-4 shadow-inner">
                      <GraduationCap className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">Bắt Đầu Bài Thi</h2>
                    <p className="text-slate-500 text-sm mt-1">
                      Nhập họ tên và mã lớp để vào làm bài thi IELTS Reading
                    </p>
                  </div>

                  <form onSubmit={handleStartExam} className="space-y-5 relative">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Họ và Tên Học Sinh <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ví dụ: Nguyễn Văn A"
                        value={studentInfo.name}
                        onChange={(e) => setStudentInfo({ ...studentInfo, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition outline-none text-slate-800 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Mã Lớp Học <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ví dụ: IELTS-K84"
                        value={studentInfo.classCode}
                        onChange={(e) => setStudentInfo({ ...studentInfo, classCode: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition outline-none text-slate-800 uppercase font-medium"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-indigo-200 transition flex items-center justify-center space-x-2 group"
                      >
                        <span>Vào Làm Bài</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {step === 'exam' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-md text-xs font-bold">
                        {studentInfo.classCode}
                      </span>
                      <h2 className="text-xl font-bold text-slate-900">{studentInfo.name}</h2>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Bài thi Reading - Section 1 (13 câu hỏi)</p>
                  </div>

                  <div className="w-full sm:w-72 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                      <span className="text-slate-600">Tiến độ làm bài:</span>
                      <span className="text-indigo-600">{answeredCount}/13 câu ({progressPercent}%)</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300" 
                        style={{ width: `${progressPercent}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: TFNG */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
                      <div className="border-b border-slate-100 pb-4 mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                          Questions 1–6
                        </span>
                        <h3 className="text-base font-bold text-slate-800 mt-2">
                          Do the following statements agree with the information given in the reading passage?
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Chọn <strong>TRUE</strong>, <strong>FALSE</strong>, hoặc <strong>NOT GIVEN</strong>.
                        </p>
                      </div>

                      <div className="space-y-6">
                        {[1, 2, 3, 4, 5, 6].map((qNum) => (
                          <div key={qNum} className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:border-indigo-200 transition">
                            <div className="flex items-start space-x-2 mb-3">
                              <span className="font-bold text-sm bg-slate-200 text-slate-700 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                                {qNum}
                              </span>
                              <p className="text-sm font-medium text-slate-800 pt-0.5">
                                {qNum === 1 && "A teacher or course tutor will not tell students what to do but will give options."}
                                {qNum === 2 && "Teachers always show an interest in students' personal circumstances."}
                                {qNum === 3 && "Australians idealise the idea of treating everyone equally and call each other by first names."}
                                {qNum === 4 && "Students are rarely critical of others who do nothing but study."}
                                {qNum === 5 && "Financial matters and relationships are freely discussed with anyone in Australia."}
                                {qNum === 6 && "Younger Australians are significantly friendlier than older people."}
                              </p>
                            </div>

                            <div className="grid grid-cols-3 gap-2 pl-8">
                              {['TRUE', 'FALSE', 'NOT GIVEN'].map((option) => (
                                <label
                                  key={option}
                                  className={`flex items-center justify-center p-2.5 rounded-lg border text-xs font-bold cursor-pointer transition ${
                                    userAnswers[qNum] === option
                                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={`question-${qNum}`}
                                    value={option}
                                    checked={userAnswers[qNum] === option}
                                    onChange={(e) => handleAnswerChange(qNum, e.target.value)}
                                    className="sr-only"
                                  />
                                  <span>{option}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Fill in the blanks */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
                      <div className="border-b border-slate-100 pb-4 mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                          Questions 7–13
                        </span>
                        <h3 className="text-base font-bold text-slate-800 mt-2">
                          Complete the answers with NO MORE THAN TWO WORDS.
                        </h3>
                      </div>

                      <div className="space-y-4">
                        {[7, 8, 9, 10, 11, 12, 13].map((qNum) => (
                          <div key={qNum} className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                              <span>Câu {qNum}</span>
                              {ANSWER_KEY[qNum].label && (
                                <span className="text-[10px] text-slate-400 font-normal">
                                  Gợi ý dạng từ: {ANSWER_KEY[qNum].label}
                                </span>
                              )}
                            </label>
                            <input
                              type="text"
                              placeholder="Nhập từ..."
                              value={userAnswers[qNum] || ''}
                              onChange={(e) => handleAnswerChange(qNum, e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 font-medium text-sm transition outline-none"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-indigo-900 text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between space-y-4">
                      <div>
                        <h4 className="font-bold text-lg">Sẵn sàng nộp bài?</h4>
                        <p className="text-indigo-200 text-xs mt-1">
                          Hãy rà soát lại bài làm trước khi xác nhận nộp.
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs font-medium text-indigo-200 pt-2 border-t border-indigo-800">
                        <span>Đã làm: {answeredCount}/13 câu</span>
                        <span>Chưa làm: {13 - answeredCount} câu</span>
                      </div>

                      <button
                        onClick={handleSubmitExam}
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center space-x-2 text-sm"
                      >
                        <Send className="w-4 h-4" />
                        <span>Nộp Bài Thi Ngay</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 'result' && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 text-center relative overflow-hidden">
                  <div className="inline-flex p-3 bg-emerald-100 text-emerald-600 rounded-full mb-3">
                    <Award className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Kết Quả Bài Làm</h2>
                  <p className="text-slate-500 text-sm">
                    Học sinh: <strong className="text-slate-800">{studentInfo.name}</strong> ({studentInfo.classCode}) - Nộp lúc: {submissionTime}
                  </p>

                  <div className="my-6 inline-flex flex-col items-center justify-center px-8 py-4 bg-slate-50 border border-slate-200 rounded-2xl">
                    <div className="text-4xl sm:text-5xl font-black text-indigo-600">
                      {score} <span className="text-2xl text-slate-400 font-semibold">/ 13</span>
                    </div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                      Tỷ lệ đúng: {Math.round((score / 13) * 100)}%
                    </div>
                  </div>

                  <div>
                    <button
                      onClick={handleResetSession}
                      className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-5 py-2.5 rounded-xl text-sm transition"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Làm Bài Khác / Học Sinh Mới</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                  <h3 className="font-bold text-lg text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center justify-between">
                    <span>Chi Tiết Đáp Án</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.keys(ANSWER_KEY).map((qNumStr) => {
                      const qNum = parseInt(qNumStr);
                      const keyInfo = ANSWER_KEY[qNum];
                      const studentVal = userAnswers[qNum] || '(Chưa làm)';
                      const isCorrect = checkAnswer(qNum, userAnswers[qNum]);

                      return (
                        <div
                          key={qNum}
                          className={`p-4 rounded-xl border ${
                            isCorrect ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/50 border-rose-200'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-xs bg-white border border-slate-200 text-slate-700 w-6 h-6 rounded-full flex items-center justify-center">
                                {qNum}
                              </span>
                              <span className="text-sm font-semibold text-slate-800">
                                {keyInfo.type === 'tfng' ? `Câu ${qNum} (TFNG)` : `Câu ${qNum} (Điền từ)`}
                              </span>
                            </div>
                            {isCorrect ? (
                              <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Đúng</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center space-x-1 text-xs font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-md">
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Sai</span>
                              </span>
                            )}
                          </div>

                          <div className="mt-3 text-xs space-y-1">
                            <p className="text-slate-600">
                              <span className="font-medium text-slate-500">Bài làm:</span>{' '}
                              <strong className={isCorrect ? 'text-emerald-800' : 'text-rose-700'}>
                                {studentVal}
                              </strong>
                            </p>
                            <p className="text-slate-700">
                              <span className="font-medium text-slate-500">Đáp án chuẩn:</span>{' '}
                              <strong className="text-slate-900">
                                {keyInfo.type === 'tfng' ? keyInfo.answer : keyInfo.label}
                              </strong>
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 2: RESOURCE & ASSIGNMENT HUB ================= */}
        {activeTab === 'library' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                    <FolderOpen className="w-5 h-5" />
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">Kho Bài Tập & Tài Liệu</h2>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Danh sách bài tập Reading, Listening & Vocabulary dành cho học sinh
                </p>
              </div>

              {isTeacherAuthenticated && (
                <button
                  onClick={() => setShowAddMaterialModal(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tạo Bài Tập Mới</span>
                </button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1">
              {['ALL', 'Reading', 'Listening', 'Vocabulary'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setLibraryFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    libraryFilter === cat
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'ALL' ? 'Tất cả tài liệu' : cat}
                </button>
              ))}
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredLibrary.map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                        item.category === 'Reading' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                        item.category === 'Listening' ? 'bg-purple-50 text-purple-700 border border-purple-100' :
                        'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        {item.category}
                      </span>
                      {item.status === 'active' ? (
                        <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center space-x-1">
                          <Check className="w-3 h-3" />
                          <span>Sẵn sàng làm</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                          Sắp ra mắt
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-slate-900 text-base mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-xs leading-relaxed mb-4">{item.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">{item.questionCount} câu hỏi</span>
                    {item.status === 'active' ? (
                      <button
                        onClick={() => {
                          setActiveTab('student');
                          setStep('login');
                        }}
                        className="bg-slate-900 hover:bg-indigo-600 text-white font-semibold px-3.5 py-1.5 rounded-lg transition flex items-center space-x-1"
                      >
                        <span>Làm Bài</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button disabled className="bg-slate-100 text-slate-400 font-semibold px-3 py-1 rounded-lg cursor-not-allowed">
                        Khóa
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: TEACHER TRACKER DASHBOARD ================= */}
        {activeTab === 'teacher' && isTeacherAuthenticated && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Tổng Học Sinh</p>
                  <p className="text-2xl font-bold text-slate-900">{allSubmissions.length}</p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-xl">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Đang Làm Bài</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {allSubmissions.filter(s => s.status === 'in_progress').length}
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
                <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Đã Hoàn Thành</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {allSubmissions.filter(s => s.status === 'submitted').length}
                  </p>
                </div>
              </div>
            </div>

            {/* Tracker Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">Theo Dõi Tiến Độ Real-time</h3>
                  <p className="text-xs text-slate-500">Giáo viên theo dõi danh sách bài nộp và số câu đã làm</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-48">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Tìm theo tên..."
                      value={searchFilter}
                      onChange={(e) => setSearchFilter(e.target.value)}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white font-medium text-slate-700"
                  >
                    {uniqueClasses.map(c => (
                      <option key={c} value={c}>{c === 'ALL' ? 'Tất cả mã lớp' : c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-slate-700 text-xs uppercase font-bold border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3.5">Họ và tên</th>
                      <th className="px-6 py-3.5">Mã Lớp</th>
                      <th className="px-6 py-3.5">Tiến độ (Số câu)</th>
                      <th className="px-6 py-3.5">Trạng thái</th>
                      <th className="px-6 py-3.5">Điểm Số</th>
                      <th className="px-6 py-3.5">Thời Gian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredSubmissions.length > 0 ? (
                      filteredSubmissions.map((student) => {
                        const studentPercent = Math.round((student.progress / 13) * 100);
                        return (
                          <tr key={student.id} className="hover:bg-slate-50 transition">
                            <td className="px-6 py-4 font-semibold text-slate-900">
                              {student.name}
                            </td>
                            <td className="px-6 py-4">
                              <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs font-bold border border-slate-200">
                                {student.classCode}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="w-36">
                                <div className="flex justify-between text-xs font-semibold mb-1">
                                  <span>{student.progress}/13 câu</span>
                                  <span className="text-slate-400">{studentPercent}%</span>
                                </div>
                                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                                  <div
                                    className={`h-1.5 rounded-full ${
                                      student.status === 'submitted' ? 'bg-emerald-500' : 'bg-indigo-600'
                                    }`}
                                    style={{ width: `${studentPercent}%` }}
                                  ></div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              {student.status === 'submitted' ? (
                                <span className="inline-flex items-center space-x-1 bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-bold">
                                  <Check className="w-3 h-3" />
                                  <span>Đã nộp bài</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center space-x-1 bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full text-xs font-bold animate-pulse">
                                  <Clock className="w-3 h-3" />
                                  <span>Đang làm...</span>
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 font-bold text-slate-900">
                              {student.score !== null ? (
                                <span className="text-base text-indigo-600">{student.score} <span className="text-xs text-slate-400 font-normal">/13</span></span>
                              ) : (
                                <span className="text-slate-400 text-xs font-normal">Chưa có</span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-xs text-slate-500">
                              {student.submittedAt || student.lastActive || '--:--'}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="6" className="px-6 py-8 text-center text-slate-400">
                          Chưa có dữ liệu học sinh nào.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ================= MODAL 1: TEACHER PASSWORD VERIFICATION ================= */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-sm w-full p-6 space-y-5 animate-in fade-in zoom-in-95">
            <div className="text-center">
              <div className="inline-flex p-3 bg-indigo-100 text-indigo-600 rounded-2xl mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Xác Nhận Quyền Giáo Viên</h3>
              <p className="text-xs text-slate-500 mt-1">
                Vui lòng nhập mật khẩu để xem danh sách bài làm & tiến độ
              </p>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Nhập mật khẩu (Mặc định: 123456)..."
                  value={teacherPassword}
                  onChange={(e) => {
                    setTeacherPassword(e.target.value);
                    setPasswordError('');
                  }}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 text-sm font-medium outline-none"
                  autoFocus
                />
                {passwordError && (
                  <p className="text-rose-500 text-xs mt-1.5 font-medium">{passwordError}</p>
                )}
              </div>

              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition"
                >
                  Xác Nhận
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL 2: ADD NEW MATERIAL (TEACHER ONLY) ================= */}
      {showAddMaterialModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-5">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Tạo Bài Tập / Tài Liệu Mới</h3>
              <button onClick={() => setShowAddMaterialModal(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMaterial} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tên bài tập / Tài liệu</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: IELTS Reading Passage 3 - Environment"
                  value={newMaterial.title}
                  onChange={(e) => setNewMaterial({ ...newMaterial, title: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kỹ năng</label>
                  <select
                    value={newMaterial.category}
                    onChange={(e) => setNewMaterial({ ...newMaterial, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium"
                  >
                    <option value="Reading">Reading</option>
                    <option value="Listening">Listening</option>
                    <option value="Vocabulary">Vocabulary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Số lượng câu hỏi</label>
                  <input
                    type="number"
                    min="1"
                    value={newMaterial.questionCount}
                    onChange={(e) => setNewMaterial({ ...newMaterial, questionCount: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mô tả vắn tắt</label>
                <textarea
                  rows="3"
                  placeholder="Mô tả nội dung bài tập..."
                  value={newMaterial.description}
                  onChange={(e) => setNewMaterial({ ...newMaterial, description: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                ></textarea>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddMaterialModal(false)}
                  className="w-1/2 py-2.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition"
                >
                  Lưu bài tập
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}