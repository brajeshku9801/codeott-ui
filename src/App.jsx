import { BrowserRouter, Routes, Route } from "react-router-dom"
import { lazy, Suspense, useState } from "react"
import Loading from './components/loading'
import Context from "./components/lib/context"
import { useEffect } from "react"
import { http } from "./components/lib/http_request"

const Dashboard = lazy(()=> import("./components/admin/dashboard"))
import Courses from "./components/admin/courses"
import Category from "./components/admin/category"
import Settings from "./components/admin/settings"

import UserDashboard from './components/user/dashboard'
import UserCourses from './components/user/courses'
import UserSettings from './components/user/settings'
import ClassRoom from "./components/user/class-room"

const Home = lazy(() => import("./components/home"))
const Signup = lazy(() => import("./components/home/signup"))
const Login = lazy(() => import("./components/home/login"))
const ProductPage = lazy(() => import("./components/home/product_page"))
const PageNotFound = lazy(() => import("./components/home/page-not-found"))

const Admin = lazy(()=> import("./components/admin"))

const User = lazy(()=> import("./components/user"))

const getSuspense = (Cmp) => {
  return (
    <Suspense fallback={<Loading />}>
      <Cmp />
    </Suspense>
  )
}

const App = () => {

  const [product, setProduct] = useState(null)
  const [user, setUser] = useState(null)
  const [userErr, setUserErr] = useState(false)
  const [sessionLoading, setSessionLoading] = useState(false)

  useEffect(() => {
    const getSession = async () => {
    try {
      const { data } = await http.get('/auth/session')
      setUser(data)
    }
    catch (err) {
      
      if(err.response.staus !== 200){
        setUserErr(true)
      }

      console.log(err.response ? err.response.data.message : err.message)
    }
  }
    getSession()
  }, [sessionLoading, setSessionLoading])

  return (
    <BrowserRouter>
      <Context.Provider value={{ product, setProduct, user, setUser, userErr, setUserErr, sessionLoading, setSessionLoading }}>
        <Routes>
          <Route path="/" element={getSuspense(Home)} />
          <Route path="/signup" element={getSuspense(Signup)} />
          <Route path="/login" element={getSuspense(Login)} />
          <Route path="/product/:slug" element={getSuspense(ProductPage)} />
          <Route path="*" element={getSuspense(PageNotFound)} />

          <Route path="/admin" element={getSuspense(Admin)}>
            <Route path="dashboard" element={getSuspense(Dashboard)} />
            <Route path="courses" element={getSuspense(Courses)} />
            <Route path="category" element={getSuspense(Category)} />
            <Route path="settings" element={getSuspense(Settings)} />
          </Route>

          <Route path="/user" element={getSuspense(User)}>
            <Route path="dashboard" element={<UserDashboard />} />
            <Route path="courses" element={<UserCourses />} />
            <Route path="settings" element={<UserSettings />} />
            <Route path="class-room" element={<ClassRoom />} />
          </Route>
        </Routes>
      </Context.Provider>
    </BrowserRouter>
  )
}

export default App