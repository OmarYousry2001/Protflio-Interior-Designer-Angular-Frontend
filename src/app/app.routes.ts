import { Routes } from "@angular/router";
import { PortfolioLayout } from "./components/portfolio-layout/portfolio-layout";
import { AdminLayout } from "./components/admin-layout/admin-layout";
import { Dashboard } from "./components/admin-layout/dashboard/dashboard";
import { Category } from "./components/admin-layout/categoryComponent/category/category";
import { AddCategory } from "./components/admin-layout/categoryComponent/Add-Update/add-category";
import { Settings } from "./components/admin-layout/settingsComponent/settings/settings";
import { UpdateSettings } from "./components/admin-layout/settingsComponent/Add-Update/update-settings";
import { Project } from "./components/admin-layout/projectComponent/project/project";
import { AddProject } from "./components/admin-layout/projectComponent/Add-Update/add-project";
import { Login } from "./components/admin-layout/identityComponent/login/login";
import { authGuard } from "./guard/auth-guard";
import { ChangePassword } from "./components/admin-layout/identityComponent/change-password/change-password";
import { ResetPassword } from "./components/admin-layout/identityComponent/reset-password/reset-password";
import { AddComment } from "./components/admin-layout/CommentComponent/add-update/add-comment";
import { Comment } from "./components/admin-layout/CommentComponent/comment/comment";
import { Slider } from "./components/admin-layout/SliderComponent/slider/slider";
import { AddSlider } from "./components/admin-layout/SliderComponent/Add-Update/add-slider";




export const routes: Routes = [
  { path: "", component: PortfolioLayout },
  {
    path: "admin",
    component: AdminLayout,
    children: [
      { path: "", component: Dashboard , canActivate :[authGuard] }, //,
      { path: "category", component: Category , canActivate :[authGuard]  }, //,
      { path: "addCategory/:id", component: AddCategory , canActivate :[authGuard] }, //,
      { path: "addCategory", component: AddCategory , canActivate :[authGuard] }, //,
      { path: "settings", component: Settings , canActivate :[authGuard] }, //,
      { path: "updateSettings/:id", component: UpdateSettings, canActivate :[authGuard]  }, //,
      { path: "project", component: Project , canActivate :[authGuard] }, //,
      { path: "addProject", component: AddProject , canActivate :[authGuard] }, //,
      { path: "addProject/:id", component: AddProject, canActivate :[authGuard]  }, //,
      { path: "account/Login", component: Login }, //,
      { path: "account/ChangePassword", component: ChangePassword }, //,
      { path: "account/ResetPassword", component: ResetPassword }, //,
      { path: "comment", component: Comment , canActivate :[authGuard] }, //,
      { path: "addComment", component: AddComment , canActivate :[authGuard] }, //,
      { path: "addComment/:id", component: AddComment , canActivate :[authGuard] }, //,
      { path: "slider", component: Slider , canActivate :[authGuard] }, //,
      { path: "addSlider", component: AddSlider , canActivate :[authGuard] }, //,
      { path: "addSlider/:id", component: AddSlider , canActivate :[authGuard] }, //,











    ],
  },
  { path: "**", redirectTo: "" }, // Wildcard route for a 404 page ,
];
