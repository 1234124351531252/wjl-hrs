<template>
  <div class="dashboard-container">
    <!-- 顶部欢迎区域 -->
    <div class="dashboard-header">
      <h2>嗨，管理员</h2>
      <p>欢迎使用人力资源管理系统</p>
    </div>

    <!-- 员工数据统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <div class="stat-card">
          <div class="stat-icon total">
            <i class="el-icon-s-custom"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ employeeStats.total || 0 }}</div>
            <div class="stat-label">员工总数</div>
            <el-tag size="mini" type="success" class="stat-trend">
              <i class="el-icon-top"></i> {{ employeeStats.trend || '+0%' }}
            </el-tag>
          </div>
        </div>
      </el-col>

      <el-col :span="6">
        <div class="stat-card">
          <div class="stat-icon position">
            <i class="el-icon-s-order"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ employeeStats.onJob || 0 }}</div>
            <div class="stat-label">在职员工</div>
            <el-tag size="mini" type="success" class="stat-trend">
              <i class="el-icon-top"></i> {{ onJobRate || '0%' }}
            </el-tag>
          </div>
        </div>
      </el-col>

      <el-col :span="6">
        <div class="stat-card">
          <div class="stat-icon join">
            <i class="el-icon-circle-plus"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ employeeStats.entry || 0 }}</div>
            <div class="stat-label">入职人数</div>
            <el-tag size="mini" type="success" class="stat-trend">
              <i class="el-icon-top"></i> {{ entryRate || '0%' }}
            </el-tag>
          </div>
        </div>
      </el-col>

      <el-col :span="6">
        <div class="stat-card">
          <div class="stat-icon leave">
            <i class="el-icon-remove"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ employeeStats.resign || 0 }}</div>
            <div class="stat-label">离职人数</div>
            <el-tag size="mini" type="danger" class="stat-trend">
              <i class="el-icon-bottom"></i> {{ resignRate || '0%' }}
            </el-tag>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 图表区域 -->
    <el-row :gutter="20" class="charts-row">
      <!-- 性别占比饼图 -->
      <el-col :span="8">
        <div class="chart-card">
          <div class="chart-header">
            <h3>性别占比</h3>
          </div>
          <div class="pie-chart-content" ref="genderPieChart"></div>
        </div>
      </el-col>

      <!-- 部门人数柱状图 -->
      <el-col :span="10">
        <div class="chart-card">
          <div class="chart-header">
            <h3>部门人数分布</h3>
          </div>
          <div class="bar-chart-content" ref="deptBarChart"></div>
        </div>
      </el-col>

      <!-- 最近公告和待办事项 -->
      <el-col :span="6">
        <div class="info-card">
          <div class="card-header">
            <h3>最近公告</h3>
            <el-button type="text" size="small" @click="$router.push('/system/announcement')">查看更多</el-button>
          </div>
          <div class="announcement-list">
            <div class="announcement-item" v-for="(item, index) in announcements" :key="index">
              <div class="announcement-title">{{ item.title }}</div>
              <div class="announcement-meta">
                <el-tag size="mini" :type="getTypeTag(item.type)">{{ item.typeText }}</el-tag>
                <span class="announcement-date">{{ item.date }}</span>
              </div>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>


  </div>
</template>

<script>
import * as echarts from 'echarts'
import {
  getEmployeeStats,
  getGenderRatio,
  getDeptStats,
  getRecentAnnouncements,
  getTodos,
  getEmployeeList
} from '@/api/dashboard'

export default {
  name: 'Dashboard',
  data() {
    return {
      employeeList: [], // 修复：缺少员工列表定义
      searchText: '',
      employeeStats: {
        total: 0,
        onJob: 0,
        entry: 0,
        resign: 0,
        trend: '+0%'
      },
      genderData: [],
      deptData: [],
      announcements: [],
      todos: [],
      genderPieChart: null,
      deptBarChart: null
    }
  },
  computed: {
    onJobRate() {
      if (!this.employeeStats.total) return '0%'
      const rate = (this.employeeStats.onJob / this.employeeStats.total) * 100
      return rate.toFixed(1) + '%'
    },
    entryRate() {
      if (!this.employeeStats.total) return '0%'
      const rate = (this.employeeStats.entry / this.employeeStats.total) * 100
      return rate.toFixed(1) + '%'
    },
    resignRate() {
      if (!this.employeeStats.total) return '0%'
      const rate = (this.employeeStats.resign / this.employeeStats.total) * 100
      return rate.toFixed(1) + '%'
    }
  },
  mounted() {
    this.loadEmployeeStats()
    this.loadGenderRatio()
    this.loadDeptStats()
    this.loadAnnouncements()
    this.loadEmployeeList()
  },
  methods: {
    async loadEmployeeStats() {
      try {
        const { data } = await getEmployeeStats()
        this.employeeStats = data || {}
      } catch (error) {
        console.error('加载员工统计数据失败:', error)
      }
    },
    async loadGenderRatio() {
      try {
        const { data } = await getGenderRatio()
        this.genderData = data || []
        this.initGenderPieChart()
      } catch (error) {
        console.error('加载性别占比数据失败:', error)
      }
    },
    async loadDeptStats() {
      try {
        const { data } = await getDeptStats()
        this.deptData = data || []
        this.initDeptBarChart()
        console.log('deptData:', this.deptData)
      } catch (error) {
        console.error('加载部门人数数据失败:', error)
      }
    },
    async loadAnnouncements() {
      try {
        const { data } = await getRecentAnnouncements()
        this.announcements = data || []
      } catch (error) {
        console.error('加载公告列表失败:', error)
      }
    },
    async loadEmployeeList() {
      try {
        const { data } = await getEmployeeList({ limit: 2 })
        this.employeeList = data || []
        console.log('员工列表数据:', this.employeeList)
      } catch (error) {
        console.error('加载员工列表失败:', error)
        this.$message.error('加载员工列表失败')
      }
    },
    async loadTodos() {
      try {
        const { data } = await getTodos()
        this.todos = data || []
      } catch (error) {
        console.error('加载待办事项失败:', error)
      }
    },
    initGenderPieChart() {
      if (!this.genderData.length) return
      this.genderPieChart = echarts.init(this.$refs.genderPieChart)
      const option = {
        tooltip: { trigger: 'item', formatter: '{b}: {c}人 ({d}%)' },
        legend: { orient: 'vertical', left: 'left', top: 'middle', textStyle: { fontSize: 12 } },
        series: [{
          name: '性别分布',
          type: 'pie',
          radius: ['40%', '70%'],
          center: ['65%', '50%'],
          label: { show: true, position: 'outside', formatter: '{b}\n{c}人' },
          data: this.genderData
        }]
      }
      this.genderPieChart.setOption(option)
    },
    initDeptBarChart() {
      if (!this.deptData.length) return
      this.deptBarChart = echarts.init(this.$refs.deptBarChart)
      const option = {
        legend: {},
        tooltip: {},
        dataset: {
          dimensions: ['product', '总公司', '上海分公司', '北京分公司'],
          source: this.deptData
        },
        xAxis: { type: 'category' },
        yAxis: {},
        series: [
          { 
            type: 'bar',
          },
          { 
            type: 'bar',
          },
          { 
            type: 'bar',
          }
        ]
      }
      this.deptBarChart.setOption(option)
    },
    getTypeTag(type) {
      switch (type) {
        case 1: return 'info'
        case 2: return 'danger'
        case 3: return 'warning'
        default: return 'info'
      }
    },
    viewDetail(id) {
      this.$router.push(`/employee/detail?id=${id}`)
    }
  },
  beforeDestroy() {
    if (this.genderPieChart) this.genderPieChart.dispose()
    if (this.deptBarChart) this.deptBarChart.dispose()
  }
}
</script>

<style lang="scss" scoped>
.dashboard-container {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 84px);
}

.dashboard-header {
  margin-bottom: 24px;

  h2 {
    font-size: 24px;
    color: #303133;
    margin: 0 0 8px 0;
  }

  p {
    font-size: 14px;
    color: #909399;
    margin: 0;
  }
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);

  .stat-icon {
    width: 60px;
    height: 60px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16px;
    font-size: 28px;

    &.total {
      background: #ecf5ff;
      color: #409EFF;
    }

    &.position {
      background: #f0f9eb;
      color: #67C23A;
    }

    &.join {
      background: #fdf6ec;
      color: #E6A23C;
    }

    &.leave {
      background: #fef0f0;
      color: #F56C6C;
    }
  }

  .stat-info {
    flex: 1;

    .stat-value {
      font-size: 28px;
      font-weight: bold;
      color: #303133;
      margin-bottom: 4px;
    }

    .stat-label {
      font-size: 14px;
      color: #909399;
      margin-bottom: 8px;
    }

    .stat-trend {
      border: none;
      padding: 2px 8px;
      font-size: 12px;

      i {
        font-size: 12px;
        margin-right: 2px;
      }
    }
  }
}

.charts-row {
  margin-bottom: 20px;
}

.chart-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);

  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    h3 {
      font-size: 18px;
      color: #303133;
      margin: 0;
    }
  }

  .pie-chart-content {
    height: 280px;
  }

  .bar-chart-content {
    height: 280px;
  }
}

.employee-section {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    h3 {
      font-size: 18px;
      color: #303133;
      margin: 0;
    }

    .search-box {
      width: 240px;
    }
  }

  .employee-name {
    display: flex;
    align-items: center;
    gap: 12px;

    .employee-avatar {
      flex-shrink: 0;
    }

    .name {
      font-size: 14px;
      color: #303133;
      font-weight: 500;
    }

    .email {
      font-size: 12px;
      color: #909399;
      margin-top: 4px;
    }
  }
}

.info-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
  height: 360px;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;

    h3 {
      font-size: 16px;
      color: #303133;
      margin: 0;
    }
  }

  .announcement-list {
    .announcement-item {
      padding: 12px 0;
      border-bottom: 1px solid #f0f0f0;

      &:last-child {
        border-bottom: none;
      }

      .announcement-title {
        font-size: 14px;
        color: #303133;
        margin-bottom: 8px;
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .announcement-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .announcement-date {
          font-size: 12px;
          color: #909399;
        }
      }
    }
  }
}

</style>

