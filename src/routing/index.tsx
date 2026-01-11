import { createBrowserRouter } from "react-router-dom";
import FullLayout from '@/widgets/FullLayout';
import AuthWrapper from "@/processes/auth/AuthWrapper";
import AdminAuthWrapper from "@/processes/auth/AdminAuthWrapper";

import Registration from '@/pages/Registration';
import Login from '@/pages/Login';
import Account from '@/pages/Account'
import Home from '@/pages/Home';
import Projects from '@/pages/Projects'
import Project from "@/pages/Project";
import Admin from "@/pages/Admin";
import AdminLayout from "@/widgets/AdminLayout";
import UserRequest from "@/pages/Admin/components/UserRequest";
import UserManage from "@/pages/Admin/components/UserManage";
import AdminLogin from "@/pages/Admin/components/AdminLogin";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <FullLayout />,
    children: [
      // 🔒 защищённые страницы
      {
        index: true,
        element: (
          <AuthWrapper>
            {(infoToken) => <Home infoToken={infoToken} />}
          </AuthWrapper>
        ),
      },
      {
        path: 'account',
        element: (
          <AuthWrapper>
            {(infoToken) => <Account infoToken={infoToken} />}
          </AuthWrapper>
        ),
      },
      {
        path: 'projects',
        element: (
          <AuthWrapper>
            {(infoToken) => <Projects infoToken={infoToken} />}
          </AuthWrapper>
        ),
      },
      {
        path: 'project/:id',
        element: (
          <AuthWrapper>
            {(infoToken) => <Project infoToken={infoToken} />}
          </AuthWrapper>
        ),
      },
      // 🔓 публичные страницы
      {
        path: 'login',
        element: (
          <Login />
        ),
      },
      {
        path: 'registration',
        element: (
          <Registration />
        ),
      },
    ],
  },

  {
    path: '/admin',
    element: (<AdminLayout />),
    children: [
      {
        index: true,
        element: (
          <AdminAuthWrapper>
            {(checkAdmin) => <Admin checkAdmin={checkAdmin} />}
          </AdminAuthWrapper>
        )
      },
      {
        path: '/admin/login',
        element: <AdminLogin />,
      },
      {
        path: '/admin/user-request',
        element: (
          <AdminAuthWrapper>
            {(checkAdmin) => <UserRequest checkAdmin={checkAdmin} />}
          </AdminAuthWrapper>
        ),
      },
      {
        path: '/admin/users',
        element: (
          <AdminAuthWrapper>
            {(checkAdmin) => <UserManage checkAdmin={checkAdmin} />}
          </AdminAuthWrapper>
        ),
      },
    ]
  }
],
  // {
  //   basename: "/EcoBuild-FrontEnd",
  // }
);
