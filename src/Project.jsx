import { Route, Routes } from 'react-router-dom';
import Home from './ComponentP/home';
import Login from './ComponentP/login';
import Jobs from './ComponentP/jobs';
import ProtectedRoute from './ComponentP/protectedRoute';
import JobsItemsDetails from './ComponentP/jobsitemDetails';
import NotFound from './ComponentP/notFound';


const Project = () => {

  return (
    <Routes>

      <Route path="/" element={<ProtectedRoute Component={Home} />}></Route>
      <Route path="/jobs" element={<ProtectedRoute Component={Jobs} />}></Route>
      <Route path="/jobs/:id" element={<ProtectedRoute Component={JobsItemsDetails} />}></Route>

      <Route path="/login" element={<Login />}></Route>

      <Route path='/*' element={<NotFound />}></Route>

    </Routes>
  )
}

export default Project;