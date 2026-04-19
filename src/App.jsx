import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MainPage from "./pages/MainPage";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/layout";
import { ToastContainer, toast, Bounce } from "react-toastify";
import MyTask from "./pages/MyTasks/MyTask";
import MyProject from "./pages/Projects/MyProjects";
const App = () => {
  return (
    <Router>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />
        <Route
          path="/tasks/:projectId"
          element={
            <Layout>
              <MyTask />
            </Layout>
          }
        />
        <Route
          path="/myproject"
          element={
            <Layout>
              <MyProject />
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
