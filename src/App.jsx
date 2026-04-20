import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home/Home.jsx'
import Products from './Pages/Products/Products.jsx'
import Testimonials from './Pages/Testimonials/Testimonials.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Posts from './Pages/Posts/Posts.jsx'
import SignIn from "./Pages/SignIn/SignIn.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import PostsQuery from "./Pages/PostsQuery/PostsQuery.jsx";

function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route
            path="/posts"
            element={
              <ProtectedRoute>
                <Posts />
              </ProtectedRoute>
            }
          />
          <Route path="/posts-query" element={<PostsQuery />} />
      </Routes>
      <Footer
      email="refasetyagama@gmail.com"
      address="Ketintang, Gayungan, Surabaya"
      aboutText="InnoTees is a t-shirt design and printing platform that helps you realize your creative imagination. With InnoTees, every idea you have can be a unique and attractive t-shirt design."
      newestText="Stay Connected. Receive the latest news, events, and updates directly to your inbox."
      />
    </BrowserRouter>
  )
}

export default App
