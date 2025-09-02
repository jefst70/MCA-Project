import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AuthPage  from './pages/AuthPage';
//import FeeManagement from './pages/admin/FeeManagement';

import AdminHome from './pages/Admin/AdminHome';

//import TeacherHome from './pages/Teacher/TeacherHome';
import FeeManagement from './pages/Admin/FeeManagement'
import TeacherDashboard from './pages/Teacher/TeacherDashboard';
import TeacherLayout from './pages/Teacher/TeacherLayout';



import AdminLayout from './pages/Admin/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import Users from './pages/Admin/Users';
import ManageBatches from './pages/Admin/ManageBatches';
import EventsPage from './pages/Admin/EventsPage';
import AchievementsPage from './pages/Admin/AchievementsPage';
import AnnouncementsPage from './pages/Admin/AnnouncementsPage';

import UploadAssignment from './pages/Student/UploadAssignment';
import StudyMaterials from './pages/Student/StudyMaterials';
import AssessmentWeakness from './pages/Student/AssessmentWeakness';
import AssessmentResult from './pages/Student/AssessmentResult';
import AssessmentLevel from './pages/Student/AssessmentLevel';
import AchievementStudentPage from './pages/Student/AchievementStudentPage';
import AnnouncementStudentPage from './pages/Student/AnnouncementStudentPage';
import EventStudentPage from './pages/Student/EventStudentPage';


import StudentLayout from './pages/Student/StudentLayout';
import StudentDashboard from './pages/Student/StudentDashboard';





import BatchDashboard     from './pages/Teacher/BatchDashboard';
import UploadStudyMaterial from './pages/Teacher/UploadStudyMaterial';
import InternalMarks      from './pages/Teacher/InternalMarks';
import AssignmentsDashboard from './pages/Teacher/AssignmentsDashboard';
import PlacementDashboard from './pages/Teacher/PlacementDashboard';
import StudentChat from './pages/Teacher/StudentChat';

import ParentHome from './pages/Parent/ParentHome';
import ParentDashboard from './pages/Parent/ParentDashboard';
import ParentLayout from './pages/Parent/ParentLayout';


import MyBatches from './pages/Teacher/MyBatches';
import UploadInternalMarks from './pages/Teacher/UploadInternalMarks';
import ViewInternalMarks from './pages/Teacher/ViewInternalMarks';
import ViewAssignments from './pages/Teacher/ViewAssignment';
import QuestionBank from './pages/Teacher/QuestionBank';





import CreateAssignment from './pages/Teacher/CreateAssignment';



import AchievementPage from './pages/common/AchievementsPage';
import EventPage from './pages/common/EventsPage';
import AnnouncementPage from './pages/common/AnnouncementsPage';
// …inside <Routes>
import MarksReport from './components/MarksReport';
import MarksReportParent from './components/MarksReportParent';
import MarksChart from './components/MarksChart';
  import TeacherChat from './pages/Student/TeacherChat';
import TeacherParentChat from './pages/Teacher/ParentChat';  // 👨‍🏫 Teacher-side chat with parent
import ParentChat from './pages/Parent/TeacherChat';   // 👨‍👩 Parent-side chat with teacher
import AIChat from './pages/Student/AIChat';

import ParentFeeCard from './components/ParentFeeCard';

// Inside your <Routes>
<Route path="/student/ai-chat" element={<AIChat />} />

// Inside your routes:



function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
     
        <div className="flex-grow">
          <Routes>
            
            <Route path="/" element={<Home />} />
         
            <Route path="/auth" element={<AuthPage />} />
            
            
           
          
             


      <Route path="/admin/home" element={<AdminLayout />}>
  <Route index element={<ManageBatches />} /> {/* 👈 Default landing page */}
  <Route path="batches" element={<ManageBatches />} />
  <Route path="users" element={<Users />} />
  <Route path="events" element={<EventsPage />} />
  <Route path="announcements" element={<AnnouncementsPage />} />
  <Route path="achievements" element={<AchievementsPage />} />
</Route>

            
<Route path="/parent/home" element={<ParentLayout />}>
  <Route index element={<EventPage />} />
  <Route path="fees" element={<ParentFeeCard />} />
  <Route path="analytics" element={<MarksReportParent />} />
  <Route path="announcements" element={<AnnouncementPage />} />
  <Route path="events" element={<EventPage />} />
  <Route path="achievements" element={<AchievementPage />} />
  <Route path="chat" element={<ParentChat />} />
  
</Route>

<Route path="/student" element={<StudentLayout />}>
  {/* ✅ Set EventPage as default page on /student */}
  <Route index element={<MarksReport />} /> 

  {/* ✅ Other nested routes */}
  <Route path="home" element={<MarksReport />} />
  <Route path="materials" element={<StudyMaterials />} />
  <Route path="upload-assignment" element={<UploadAssignment />} />
  <Route path="teacher-chat" element={<TeacherChat />} />
  <Route path="ai-chat" element={<AIChat />} />
  <Route path="analytics" element={<MarksReport />} />
  <Route path="achievements" element={<AchievementStudentPage />} />
  <Route path="announcements" element={<AnnouncementStudentPage />} />
  <Route path="events" element={<EventStudentPage />} />

  {/* Hidden from sidebar */}
  <Route path="assessment-result" element={<AssessmentResult />} />
</Route>


<Route path="/teacher" element={<TeacherLayout />}>
  {/* ✅ Set "my-batches" as default route using index */}
  <Route index element={<MyBatches />} /> 

  <Route path="home" element={<MyBatches />} />
  <Route path="my-batches" element={<MyBatches />} />
  <Route path="question-bank" element={<QuestionBank />} />
  <Route path="student-chat" element={<StudentChat />} />
  <Route path="parent-chat" element={<TeacherParentChat />} />
  <Route path="study-material/:batchId/:semester/:subjectId/:subjectName" element={<UploadStudyMaterial />} />
  <Route path="internal-marks/:batchId/:semester/:subjectId" element={<UploadInternalMarks />} />
  <Route path="view-internal-marks/:batchId/:semester/:subjectId" element={<ViewInternalMarks />} />
  <Route path="assignments/:batchId/:semester/:subjectId/:subjectName" element={<ViewAssignments />} />
  <Route path="create-assignment/:batchId/:semester/:subjectId/:subjectName" element={<CreateAssignment />} />
  <Route path="achievements" element={<AchievementPage />} />
  <Route path="announcements" element={<AnnouncementPage />} />
  <Route path="events" element={<EventPage />} />
</Route>

          <Route path="/teacher/assignments" element={<AssignmentsDashboard />} />
          <Route path="/teacher/student-chat" element={<StudentChat />} />
            {/* Future pages like /dashboard, /parent-signup, etc. can be added here */}




           <Route path="/student/upload-assignment" element={<UploadAssignment />} />
          <Route path="/student/materials" element={<StudyMaterials />} />
          <Route path="/student/analytics" element={<MarksReport />} />
          <Route path="/student/teacher-chat" element={<TeacherChat />} />
          <Route path="/student/weakness-assessment" element={<AssessmentWeakness />} />
          <Route path="/student/level-assessment" element={<AssessmentLevel />} />
          <Route path="/assessment-result" element={<AssessmentResult />} />

<Route path="/teacher/parent-chat" element={<TeacherParentChat />} />
<Route path="/parent/chat" element={<ParentChat />} />
<Route path="/student/ai-chat" element={<AIChat />} />




           /* Teacher area */
 {/* ── Teacher area ── */}
 <Route path="/teacher/study-material" element={<UploadStudyMaterial />} />
<Route
  path="/teacher/study-material/:batchId/:semester/:subjectId/:subjectName"
  element={<UploadStudyMaterial />}
/>
<Route path="/teacher/question-bank" element={<QuestionBank />} />
 <Route
  path="/teacher/internal-marks/:batchId/:semester/:subjectId"
  element={<UploadInternalMarks />}

/>
<Route
  path="/teacher/view-internal-marks/:batchId/:semester/:subjectId"
  element={<ViewInternalMarks />}
/>
<Route
          path="/teacher/assignments/:batchId/:semester/:subjectId/:subjectName"
          element={<ViewAssignments />}
        />
<Route
  path="/teacher/create-assignment/:batchId/:semester/:subjectId/:subjectName"
  element={<CreateAssignment />}
/>


      

        <Route path="/teacher/b/:batchId" element={<BatchDashboard />} />

        
        <Route
          path="/teacher/b/:batchId/marks"
          element={<InternalMarks />}
        />
        <Route
          path="/teacher/b/:batchId/assignments"
          element={<AssignmentsDashboard />}
        />
        <Route
          path="/teacher/b/:batchId/placement"
          element={<PlacementDashboard />}
        />



        <Route path="/parent/home" element={<ParentHome />} />
        <Route path="/parent/fees" element={<ParentFeeCard />} />
        

        <Route path="/achievements" element={<AchievementPage />} />
        <Route path="/events" element={<EventPage />} />
        <Route path="/announcements" element={<AnnouncementPage />} />


          </Routes>
        </div>
    
      </div>
    </Router>
  );
}

export default App;
