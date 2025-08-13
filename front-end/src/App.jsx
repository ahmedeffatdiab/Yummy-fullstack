import React from 'react'
import { createBrowserRouter, Route, createRoutesFromElements , RouterProvider} from 'react-router-dom'
import Layout from './Pages/Layout/Layout'
import Search from './Pages/Search/Search'
import Category from './Pages/Category/Category'
import Area from './Pages/Area/Area'
import Ingredient from './Pages/Ingredient/Ingredient'
import NetworkWrapper from './components/NetworkWrapper'
import MainList from './Pages/MainList/MainList';
import CardDetails from './components/CardDetails'
import NotFound from './Pages/NotFound/NotFound'
import Login from './Pages/Login/Login'
import Register from './Pages/Register/Register'
import Subscription from './Pages/Subscription/Subscription'
import { AuthProvider } from './Context/AuthProvider'
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './Pages/AdminDashboard/AdminDashboard'
import SubscriptionSuccess from './Pages/SubscriptionSuccess/SubscriptionSuccess'
const App = () => {
  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout/>}>
        <Route index element={<MainList />} />
        <Route path="home/:mealId" element={<CardDetails />} />
        <Route path="search" element={<Search />} />
        <Route path="search/:mealId" element={<ProtectedRoute><CardDetails /></ProtectedRoute>} />
        <Route path="category" element={<Category />} />
        <Route path="category/:categoryName" element={<MainList />} />
        <Route path="category/:categoryName/details/:mealId" element={<ProtectedRoute><CardDetails /></ProtectedRoute>} />
        <Route path="area" element={<Area />} />
        <Route path="area/:areaName" element={<MainList />} />
        <Route path="area/:areaName/details/:mealId" element={<ProtectedRoute><CardDetails /></ProtectedRoute>} />
        <Route path="ingredient" element={<Ingredient />} />
        <Route path="integredent/:integredentName" element={<MainList />} />
        <Route path="integredent/:integredentName/details/:mealId" element={<ProtectedRoute><CardDetails/></ProtectedRoute>} />
        <Route path='login' element={<Login/>}/>
        <Route path='register' element={<Register/>}/>
        <Route path='subscription' element={<Subscription/>}/>
        <Route path='/adminDashboard' element={<AdminDashboard/>}/>
        <Route path='/subscriptionSucess' element={<SubscriptionSuccess/>}/>
        <Route path="*" element={<NotFound />} />
      </Route>
    ))  
  return (
          <NetworkWrapper>
            <AuthProvider>
              <RouterProvider router={router} />
            </AuthProvider>
          </NetworkWrapper>
  )}
export default App