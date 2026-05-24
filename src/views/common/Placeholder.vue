<template>
  <div class="page-container">
    <el-card>
      <div slot="header">
        <span>{{ pageTitle }}</span>
      </div>
      <el-empty :description="pageTitle + '页面开发中...'" />
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'CommonPage',
  data() {
    return {
      pageTitle: ''
    }
  },
  mounted() {
    const pathMap = {
      'position': '岗位管理',
      'level': '职级管理',
      'archive': '员工档案',
      'onboard': '入职管理',
      'regularization': '转正管理',
      'transfer': '调岗管理',
      'resignation': '离职管理',
      'record': '打卡记录',
      'schedule': '排班管理',
      'overtime': '加班登记',
      'leave': '请假审批',
      'business-trip': '出差审批',
      'go-out': '外出审批',
      'structure': '工资结构',
      'social-security': '社保公积金',
      'calculate': '自动算薪',
      'template': '考核模板',
      'target': '指标设定',
      'self-review': '员工自评',
      'manager-review': '上级评分',
      'approval-leave': '请假审批',
      'approval-overtime': '加班审批',
      'reimbursement': '报销审批',
      'approval-resignation': '离职审批',
      'cost': '人力成本',
      'turnover': '离职率分析',
      'recruitment': '招聘效率',
      'structure-analysis': '员工结构',
      'analysis-attendance': '考勤统计',
      'analysis-salary': '薪酬汇总'
    }
    const path = this.$route.path.split('/').pop()
    this.pageTitle = pathMap[path] || '页面'
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  padding: 20px;
}
</style>
