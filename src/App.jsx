// App.jsx
import { Routes, Route } from 'react-router-dom'
import Login from './User/pages/login'
import Unauthorized from './Auth/Unauthorized'
import Home from './User/pages/Home'
import ProtectedRoute from './Auth/ProtectedRoute'
import Dashboard from './Admin/pages/Dashboard'
import AddClient from './Admin/client-master/AddClient'
import AddAmc from './Admin/amc-master/AddAmc'
import AddScheme from './Admin/scheme-master/AddScheme'
import ExcelUploadPage from './Admin/excel-upload/ExcelUploadPage'
import AllAmcManager from './Admin/amc-master/AllAmcManager'
import AllClientManager from './Admin/client-master/AllClientManager'
import AllSchemeManager from './Admin/scheme-master/AllSchemeManager'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Dashboard - all logged in users */}
      <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'USER']} />}>
      <Route path='/' element={<Home/>}/>
      </Route>

      {/* Admin-only page */}
      <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
        <Route path="/admin" element={<Dashboard/>}>
        {/* client master */}
        <Route path='add-client' element={<AddClient/>}/>
        <Route path='manage-client' element={<AllClientManager/>}/>
        {/* amc master */}
        <Route path='add-amc' element={<AddAmc/>}/>
        <Route path='manage-amc' element={<AllAmcManager/>}/>
        {/* scheme master */}
        <Route path='add-scheme' element={<AddScheme/>}/>
        <Route path='manage-scheme' element={<AllSchemeManager/>}/>
        {/* upload excel */}
        <Route path='upload-excel' element={<ExcelUploadPage/>}/>
        </Route>
     </Route>

      {/* User-only page */}
      {/* <Route element={<ProtectedRoute allowedRoles={['USER']} />}>
        <Route path="/user" element={<UserPage />} />
      </Route> */}
    </Routes>
  )
}

export default App
