import Home from "./pages/home.jsx";
import Explore from "./pages/explore.jsx";
import Menu from "./pages/restaurantMenu.jsx";
import RegisterForm from "./pages/registerRestaurant.jsx";
import LogIn from "./pages/logIn.jsx";
import SignUp from "./pages/signUp.jsx";
import RestaurantDash from "./pages/restaurantDash.jsx";
import RootLayout from "./layout/rootLayout.jsx";
import Overview from "./components/dashboardComponents/restaurantOverview.jsx";
import DashMenu from "./components/dashboardComponents/restaurantMenu.jsx";
import DashAnalytics from "./components/dashboardComponents/restaurantAnalytics.jsx";
import DashReview from "./components/dashboardComponents/restaurantReview.jsx";
import RegStep3 from "./components/restaurantRegStep3.jsx";
import RegStep2 from "./components/restaurantRegStep2.jsx";
import RegStep1 from "./components/restaurantRegStep1.jsx";
import AddMenu from "./components/dashboardComponents/addMenuForm.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
  RouterProvider,
} from "react-router-dom";
import Profile from "./pages/profile.jsx";
import { UserContextProvider } from "./context_API/userContextProvider.jsx";
import { RestaurantContextProvider } from "./context_API/restaurantContextProvider.jsx";
import { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
function app() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="menu/:restaurantId/:restaurant" element={<Menu />} />
        <Route path="register" element={<RegisterForm />}>
          <Route index element={<Navigate to="step1" />} />
          <Route path="step1" element={<RegStep1 />} />
          <Route path="step2" element={<RegStep2 />} />
          <Route path="step3" element={<RegStep3 />} />
        </Route>
        <Route path="login" element={<LogIn />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="dashboard" element={<RestaurantDash />}>
          <Route index element={<Navigate to="overview" />} />
          <Route path="overview" element={<Overview />} />
          <Route path="menu" element={<DashMenu />} />
          <Route path="analytics" element={<DashAnalytics />} />
          <Route path="review" element={<DashReview />} />
          <Route path="addMenu" element={<AddMenu />} />
        </Route>
        <Route path="profile" element={<Profile />} />
      </Route>,
    ),
  );
  return (
    <UserContextProvider>
      <RestaurantContextProvider>
        <SkeletonTheme baseColor="#dbdad9" highlightColor="#fbf9f9">
          <RouterProvider router={router} />
        </SkeletonTheme>
      </RestaurantContextProvider>
    </UserContextProvider>
  );
}

export default app;
