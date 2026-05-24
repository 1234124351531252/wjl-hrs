import Vue from "vue";
import Router from "vue-router";
import Layout from "@/layout/index.vue";
import {
  getToken,
  setToken,
  removeToken,
  getStoreId,
  setStoreId,
  removeStoreId,
  setUserInfo,
  getUserInfo,
  removeUserInfo
} from "@/utils/cookies";

Vue.use(Router);

const router = new Router({
  scrollBehavior: (to, from, savedPosition) => {
    if (savedPosition) {
      return savedPosition;
    }
    return { x: 0, y: 0 };
  },
  base: process.env.BASE_URL,
  routes: [
    {
      path: "/login",
      component: () =>
        import(/* webpackChunkName: "login" */ "@/views/login/index.vue"),
      meta: { title: "人力资源管理", hidden: true, notNeedAuth: true }
    },
    {
      path: "/register",
      component: () =>
        import(/* webpackChunkName: "register" */ "@/views/register/index.vue"),
      meta: { title: "人力资源管理", hidden: true, notNeedAuth: true }
    },
    {
      path: "/404",
      component: () => import(/* webpackChunkName: "404" */ "@/views/404.vue"),
      meta: { title: "人力资源管理", hidden: true, notNeedAuth: true }
    },
    {
      path: "/",
      component: Layout,
      redirect: "/dashboard",
      children: [
        {
          path: "dashboard",
          component: () =>
            import(/* webpackChunkName: "dashboard" */ "@/views/dashboard/index.vue"),
          name: "Dashboard",
          meta: {
            title: "工作台",
            icon: "dashboard",
            affix: true
          }
        }
      ]
    },
    // 组织架构
    {
      path: "/organization",
      component: Layout,
      redirect: "/organization/department",
      children: [
        {
          path: "department",
          component: () => import(/* webpackChunkName: "department" */ "@/views/organization/department.vue"),
          meta: { title: "部门管理" }
        },
        {
          path: "position",
          component: () => import(/* webpackChunkName: "position" */ "@/views/organization/position.vue"),
          meta: { title: "岗位管理" }
        },
        {
          path: "level",
          component: () => import(/* webpackChunkName: "level" */ "@/views/organization/level.vue"),
          meta: { title: "职级管理" }
        }
      ]
    },
    // 员工管理
    {
      path: "/employee",
      component: Layout,
      redirect: "/employee/archive",
      children: [
        {
          path: "archive",
          component: () => import(/* webpackChunkName: "archive" */ "@/views/employee/archive.vue"),
          meta: { title: "员工信息" }
        },
        {
          path: "profile",
          component: () => import(/* webpackChunkName: "employee-profile" */ "@/views/employee/archive-new.vue"),
          meta: { title: "员工档案" }
        },
        {
          path: "transfer",
          component: () => import(/* webpackChunkName: "transfer" */ "@/views/employee/transfer.vue"),
          meta: { title: "变动记录" }
        },
        {
          path: "detail/:id",
          component: () => import(/* webpackChunkName: "employee-detail" */ "@/views/employee/detail.vue"),
          meta: { title: "员工详情", hidden: true }
        },
        {
          path: "profile-detail",
          component: () => import(/* webpackChunkName: "employee-profile-detail" */ "@/views/employee/profile-detail.vue"),
          meta: { title: "员工档案详情", hidden: true }
        }
      ]
    },
    // 考勤排班
    {
      path: "/attendance",
      component: Layout,
      redirect: "/attendance/record",
      children: [
        {
          path: "record",
          component: () => import(/* webpackChunkName: "record" */ "@/views/attendance/record.vue"),
          meta: { title: "打卡记录" }
        }
      ]
    },
    // 薪酬社保
    {
      path: "/salary",
      component: Layout,
      redirect: "/salary/list",
      children: [
        {
          path: "list",
          component: () => import(/* webpackChunkName: "salary-list" */ "@/views/salary/salary-list.vue"),
          meta: { title: "薪资管理" }
        },
        {
          path: "social-security",
          component: () => import(/* webpackChunkName: "social-security" */ "@/views/salary/social-security.vue"),
          meta: { title: "社保公积金" }
        },
        {
          path: "social-security-rate-template",
          component: () => import(/* webpackChunkName: "social-security" */ "@/views/salary/social-security-rate-template.vue"),
          meta: { title: "工资模板" }
        }
      ]
    },
    // 系统管理
    {
      path: "/system",
      component: Layout,
      redirect: "/system/announcement",
      children: [
        {
          path: "announcement",
          component: () => import(/* webpackChunkName: "announcement" */ "@/views/system/announcement.vue"),
          meta: { title: "公告管理" }
        },
        {
          path: "role",
          component: () => import(/* webpackChunkName: "role" */ "@/views/system/role.vue"),
          meta: { title: "角色管理" }
        },
        {
          path: "permission",
          component: () => import(/* webpackChunkName: "permission" */ "@/views/system/permission.vue"),
          meta: { title: "权限管理" }
        },
        {
          path: "user-permission",
          component: () => import(/* webpackChunkName: "user-permission" */ "@/views/system/user-permission.vue"),
          meta: { title: "用户权限" }
        }
      ]
    },
    // 审批流程
    {
      path: "/approval",
      component: Layout,
      redirect: "/approval/leave",
      children: [
        {
          path: "leave",
          component: () => import(/* webpackChunkName: "approval-leave" */ "@/views/approval/leave.vue"),
          meta: { title: "请假审批" }
        },
        {
          path: "overtime",
          component: () => import(/* webpackChunkName: "approval-overtime" */ "@/views/approval/overtime.vue"),
          meta: { title: "加班审批" }
        },
        {
          path: "reimbursement",
          component: () => import(/* webpackChunkName: "reimbursement" */ "@/views/common/Placeholder.vue"),
          meta: { title: "报销审批" }
        },
        {
          path: "resignation",
          component: () => import(/* webpackChunkName: "approval-resignation" */ "@/views/common/Placeholder.vue"),
          meta: { title: "离职审批" }
        }
      ]
    },
    // 数据分析
    {
      path: "/analysis",
      component: Layout,
      redirect: "/analysis/cost",
      children: [
        {
          path: "cost",
          component: () => import(/* webpackChunkName: "analysis-cost" */ "@/views/common/Placeholder.vue"),
          meta: { title: "人力成本" }
        },
        {
          path: "turnover",
          component: () => import(/* webpackChunkName: "turnover" */ "@/views/common/Placeholder.vue"),
          meta: { title: "离职率分析" }
        },
        {
          path: "recruitment",
          component: () => import(/* webpackChunkName: "recruitment" */ "@/views/common/Placeholder.vue"),
          meta: { title: "招聘效率" }
        },
        {
          path: "structure",
          component: () => import(/* webpackChunkName: "structure-analysis" */ "@/views/common/Placeholder.vue"),
          meta: { title: "员工结构" }
        },
        {
          path: "attendance",
          component: () => import(/* webpackChunkName: "analysis-attendance" */ "@/views/common/Placeholder.vue"),
          meta: { title: "考勤统计" }
        },
        {
          path: "salary",
          component: () => import(/* webpackChunkName: "analysis-salary" */ "@/views/common/Placeholder.vue"),
          meta: { title: "薪酬汇总" }
        }
      ]
    },
    // 个人中心
    {
      path: "/profile",
      component: Layout,
      redirect: "/profile/index",
      children: [
        {
          path: "index",
          component: () => import(/* webpackChunkName: "profile" */ "@/views/profile/index.vue"),
          meta: { title: "个人中心", hidden: true }
        }
      ]
    },
    {
      path: "*",
      redirect: "/404",
      meta: { hidden: true }
    }
  ]
});

export default router;
