import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import Workshops from "./pages/Workshop/Workshops";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import Createform from "./pages/Workshop/Createform";
import Events from "./pages/Events/Events";
import FormPage from "./pages/Events/FormPage";
import Books from "./pages/Books/Books";
import PlacementsForm from "./pages/Placements/PlacementsForm2";
import Department from "./pages/Department/Department";
import Placements from "./pages/Placements/Placements";
import WorkshopRegistration from "./pages/Workshop/WorkshopRegistration";
import AdmissionRegistration from "./pages/AdmissionRegistration";
import Enquiry from "./pages/Enquiry";
import ProtectRoute from "./components/auth/ProtectRoute";

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Dashboard Layout */}
          <Route
            element={
              <ProtectRoute>
                <AppLayout />
              </ProtectRoute>
            }
          >
            <Route index path="/" element={<Home />} />
            <Route path="/courses" element={<Department />} />
            <Route path="/workshops" element={<Workshops />} />
            <Route path="/create-workshop" element={<Createform />} />
            <Route path="/edit-workshop/:id" element={<Createform />} />
            <Route
              path="/workshop-registrations"
              element={<WorkshopRegistration />}
            />
            <Route path="/events" element={<Events />} />
            <Route path="/create-event" element={<FormPage />} />
            <Route path="/edit-event/:id" element={<FormPage />} />
            <Route path="/books" element={<Books />} />
            <Route path="/add-placements" element={<PlacementsForm />} />
            <Route path="/edit-placements/:id" element={<PlacementsForm />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/admissions" element={<AdmissionRegistration />} />
            <Route path="/contact" element={<Enquiry />} />
          </Route>

          {/* Auth Layout */}
          <Route path="/login" element={<SignIn />} />

          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}
