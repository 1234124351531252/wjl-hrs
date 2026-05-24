<template>
  <div class="overtime-approval-container">
    <!-- 顶部提示 -->
    <el-alert
      title="待审批的加班申请"
      type="info"
      :closable="false"
      show-icon
      style="margin-bottom: 20px;"
    ></el-alert>

    <!-- 表格 -->
    <el-table
      :data="overtimeList"
      v-loading="loading"
      style="width: 100%; margin-top: 20px;"
    >
      <el-table-column label="申请人" width="200">
        <template slot-scope="scope">
          <div class="employee-info">
            <div>
              <div class="employee-name">{{ scope.row.username || '员工' + scope.row.userId }}</div>
              <div class="department-name">{{ scope.row.departmentName || '-' }}</div>
              <div class="company-name">{{ scope.row.companyName || '-' }}</div>
            </div>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column label="加班时间" width="350">
        <template slot-scope="scope">
          <div>
            <div>开始：{{ scope.row.startTime || '-' }}</div>
            <div>结束：{{ scope.row.endTime || '-' }}</div>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column prop="hours" label="时长 (小时)" width="120">
        <template slot-scope="scope">
          <div v-if="scope.row.startTime && scope.row.endTime && scope.row.hours">
            <div style="font-size: 14px; color: #606266;">{{ scope.row.hours }}</div>
          </div>
          <div v-else>
            <span style="color: #909399;">-</span>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column prop="reason" label="加班原因" min-width="200" show-overflow-tooltip />
      
      <el-table-column label="状态" width="100" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status === 0" type="warning" size="small">待审批</el-tag>
          <el-tag v-else-if="scope.row.status === 1" type="success" size="small">已通过</el-tag>
          <el-tag v-else-if="scope.row.status === 2" type="danger" size="small">已拒绝</el-tag>
          <el-tag v-else-if="scope.row.status === 3" type="info" size="small">已撤销</el-tag>
        </template>
      </el-table-column>
      
      <el-table-column prop="createTime" label="申请时间" width="180">
        <template slot-scope="scope">
          {{ formatDateTime(scope.row.createTime) }}
        </template>
      </el-table-column>
      
      <el-table-column label="操作" width="180" align="center" fixed="right">
        <template slot-scope="scope">
          <el-button 
            v-if="scope.row.status === 0" 
            type="primary" 
            size="small" 
            @click="handleApprove(scope.row)"
          >
            审批
          </el-button>
          <el-button 
            v-else 
            type="info" 
            size="small" 
            @click="handleViewDetail(scope.row)"
          >
            查看
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 空状态 -->
    <el-empty 
      v-if="!loading && overtimeList.length === 0" 
      description="暂无待审批的加班申请"
      style="margin-top: 40px;"
    />

    <!-- 分页 -->
    <div class="pagination-container" style="margin-top: 20px; text-align: right;">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pagination.pageNum"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pagination.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
      >
      </el-pagination>
    </div>

    <!-- 审批对话框 -->
    <el-dialog
      title="审批加班申请"
      :visible.sync="approveDialogVisible"
      width="500px"
      @close="handleCloseDialog"
    >
      <el-form :model="currentOvertime" label-width="100px">
        <el-descriptions :column="1" border size="small">
          <el-descriptions-item label="申请人">
            {{ currentOvertime.username || '员工' + currentOvertime.userId }}
          </el-descriptions-item>
          <el-descriptions-item label="所属部门">
            {{ currentOvertime.departmentName || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="所属公司">
            {{ currentOvertime.companyName || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="开始时间">
            {{ currentOvertime.startTime }}
          </el-descriptions-item>
          <el-descriptions-item label="结束时间">
            {{ currentOvertime.endTime }}
          </el-descriptions-item>
          <el-descriptions-item label="时长">
            {{ currentOvertime.hours }} 小时
          </el-descriptions-item>
          <el-descriptions-item label="加班原因">
            {{ currentOvertime.reason }}
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">
            {{ formatDateTime(currentOvertime.createTime) }}
          </el-descriptions-item>
        </el-descriptions>
        
        <el-form-item label="审批意见" style="margin-top: 20px;">
          <el-input
            v-model="approveRemark"
            type="textarea"
            :rows="3"
            placeholder="请输入审批意见（选填）"
          />
        </el-form-item>
      </el-form>
      
      <span slot="footer" class="dialog-footer">
        <el-button @click="approveDialogVisible = false">取 消</el-button>
        <el-button type="danger" @click="handleReject">拒 绝</el-button>
        <el-button type="primary" @click="handlePass">通 过</el-button>
      </span>
    </el-dialog>

    <!-- 详情对话框 -->
    <el-dialog
      title="加班申请详情"
      :visible.sync="detailDialogVisible"
      width="600px"
    >
      <el-descriptions :column="2" border>
        <el-descriptions-item label="申请人">
          {{ currentOvertime.username || '员工' + currentOvertime.userId }}
        </el-descriptions-item>
        <el-descriptions-item label="所属部门">
          {{ currentOvertime.departmentName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="所属公司">
          {{ currentOvertime.companyName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="加班日期">
          {{ currentOvertime.overtimeDate }}
        </el-descriptions-item>
        <el-descriptions-item label="开始时间">
          {{ currentOvertime.startTime }}
        </el-descriptions-item>
        <el-descriptions-item label="结束时间">
          {{ currentOvertime.endTime }}
        </el-descriptions-item>
        <el-descriptions-item label="时长">
          {{ currentOvertime.hour }} 小时
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag v-if="currentOvertime.status === 0" type="warning" size="small">待审批</el-tag>
          <el-tag v-else-if="currentOvertime.status === 1" type="success" size="small">已通过</el-tag>
          <el-tag v-else-if="currentOvertime.status === 2" type="danger" size="small">已拒绝</el-tag>
          <el-tag v-else-if="currentOvertime.status === 3" type="info" size="small">已撤销</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="加班原因" :span="2">
          {{ currentOvertime.reason }}
        </el-descriptions-item>
        <el-descriptions-item label="审批人" v-if="currentOvertime.approverId">
          管理员{{ currentOvertime.approverId }}
        </el-descriptions-item>
        <el-descriptions-item label="审批时间" v-if="currentOvertime.approvalTime">
          {{ formatDateTime(currentOvertime.approvalTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="审批意见" :span="2" v-if="currentOvertime.approvalRemark">
          {{ currentOvertime.approvalRemark }}
        </el-descriptions-item>
        <el-descriptions-item label="申请时间">
          {{ formatDateTime(currentOvertime.createTime) }}
        </el-descriptions-item>
      </el-descriptions>
      
      <span slot="footer" class="dialog-footer">
        <el-button @click="detailDialogVisible = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getPendingOvertimesPage, approveOvertime } from '@/api/overtime'

export default {
  name: 'OvertimeApproval',
  data() {
    return {
      overtimeList: [],
      loading: false,
      approveDialogVisible: false,
      detailDialogVisible: false,
      currentOvertime: {},
      approveRemark: '',
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      }
    }
  },
  mounted() {
    this.loadPendingOvertimes()
  },
  methods: {
    async loadPendingOvertimes() {
      this.loading = true
      try {
        const params = {
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize
        }
        const res = await getPendingOvertimesPage(params)
        console.log('后端返回的数据:', res.data)
        this.overtimeList = res.data.list || []
        this.pagination.total = res.data.total
      } catch (error) {
        this.$message.error('加载加班列表失败')
      } finally {
        this.loading = false
      }
    },

    handleApprove(row) {
      console.log('待审批的加班申请:', row)
      this.currentOvertime = { ...row }
      this.approveRemark = ''
      this.approveDialogVisible = true
    },

    handleViewDetail(row) {
      this.currentOvertime = { ...row }
      this.detailDialogVisible = true
    },

    handleCloseDialog() {
      this.currentOvertime = {}
      this.approveRemark = ''
    },

    async handlePass() {
      try {
        await approveOvertime(this.currentOvertime.id, 1, this.approveRemark)
        this.$message.success('审批通过')
        this.approveDialogVisible = false
        this.loadPendingOvertimes()
      } catch (error) {
        this.$message.error('审批失败')
      }
    },

    async handleReject() {
      try {
        await approveOvertime(this.currentOvertime.id, 2, this.approveRemark)
        this.$message.success('已拒绝')
        this.approveDialogVisible = false
        this.loadPendingOvertimes()
      } catch (error) {
        this.$message.error('操作失败')
      }
    },

    formatDateTime(dateTime) {
      if (!dateTime) return '-'
      const date = new Date(dateTime)
      return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    },

    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadPendingOvertimes()
    },

    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadPendingOvertimes()
    }
  }
}
</script>

<style lang="scss" scoped>
.overtime-approval-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 84px);
}

.employee-info {
  .employee-name {
    font-size: 14px;
    color: #303133;
    font-weight: 500;
  }
  
  .department-name {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
  }
  
  .company-name {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
  }
}
</style>
