
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Subscribe from './Subscribe';
import AuthWrapper from './Layouts/AuthWrapper';
import GoogleAuth from './Components/GoogleAuth';
import Home from './pages/Home';
import MultiStepForm from './pages/MultiStepForm';
import MealPlanForm from './pages/MealPlanForm';
function App() {
  return (
    <Router>
          <Routes>
            <Route path="/login" element={<GoogleAuth />} />
            <Route
              path="/subscribe"
              element={
                <AuthWrapper>
                  <Subscribe />
                </AuthWrapper>
              }
            />
         <Route
              path="/"
              element={
                <AuthWrapper>
                  <Home />
                </AuthWrapper>
              }
            />
               <Route
              path="/planner"
              element={
                <AuthWrapper>
                  <MultiStepForm />
                </AuthWrapper>
              }
            />
             <Route
              path="/meal"
              element={
                <AuthWrapper>
                  <MealPlanForm />
                </AuthWrapper>
              }
            />
          </Routes>
    </Router>
  );
}

export default App;
