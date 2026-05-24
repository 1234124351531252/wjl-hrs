<template>
  <div class="leave-approval-container">
    <!-- 顶部提示 -->
    <el-alert
      title="待审批的请假申请"
      type="info"
      :closable="false"
      show-icon
      style="margin-bottom: 20px;"
    ></el-alert>

    <!-- 表格 -->
    <el-table
      :data="leaveList"
      v-loading="loading"
      style="width: 100%; margin-top: 20px;"
    >
      <el-table-column label="申请人" width="200">
        <template slot-scope="scope">
          <div class="employee-info">
            <div>
              <div class="employee-name">{{ scope.row.employeeName || '员工' + scope.row.userId }}</div>
              <div class="department-name">{{ scope.row.departmentName || '-' }}</div>
              <div class="company-name">{{ scope.row.companyName || '-' }}</div>
            </div>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column prop="leaveType" label="请假类型" width="120">
        <template slot-scope="scope">
          {{ getLeaveTypeText(scope.row.leaveType) }}
        </template>
      </el-table-column>
      
      <el-table-column label="请假时间" width="350">
        <template slot-scope="scope">
          <div>
            <div>开始：{{ formatDateTime(scope.row.startDate) }}</div>
            <div>结束：{{ formatDateTime(scope.row.endDate) }}</div>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column prop="duration" label="时长 (天)" width="100" />
      
      <el-table-column prop="reason" label="请假事由" min-width="200" show-overflow-tooltip />
      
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

    <!-- 分页 -->
    <div class="pagination-container" style="margin-top: 20px; display: flex; justify-content: flex-end;">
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

    <!-- 空状态 -->
    <el-empty 
      v-if="!loading && leaveList.length === 0" 
      description="暂无待审批的请假申请"
      style="margin-top: 40px;"
    />

    <!-- 审批对话框 -->
    <el-dialog
      title="审批请假申请"
      :visible.sync="approveDialogVisible"
      width="500px"
      @close="handleCloseDialog"
    >
      <el-form :model="currentLeave" label-width="100px">
        <el-descriptions :column="1" border size="small">
          <el-descriptions-item label="申请人">
            {{ currentLeave.employeeName || '员工' + currentLeave.userId }}
          </el-descriptions-item>
          <el-descriptions-item label="所属部门">
            {{ currentLeave.departmentName || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="所属公司">
            {{ currentLeave.companyName || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="请假类型">
            {{ getLeaveTypeText(currentLeave.leaveType) }}
          </el-descriptions-item>
          <el-descriptions-item label="请假时间">
            {{ formatDateTime(currentLeave.startDate) }} 至 {{ formatDateTime(currentLeave.endDate) }}
          </el-descriptions-item>
          <el-descriptions-item label="时长">
            {{ currentLeave.duration }} 天
          </el-descriptions-item>
          <el-descriptions-item label="请假事由">
            {{ currentLeave.reason }}
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">
            {{ formatDateTime(currentLeave.createTime) }}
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
      title="请假申请详情"
      :visible.sync="detailDialogVisible"
      width="600px"
    >
      <el-descriptions :column="2" border>
        <el-descriptions-item label="申请人">
          {{ currentLeave.employeeName || '员工' + currentLeave.userId }}
        </el-descriptions-item>
        <el-descriptions-item label="所属部门">
          {{ currentLeave.departmentName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="所属公司">
          {{ currentLeave.companyName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="请假类型">
          {{ getLeaveTypeText(currentLeave.leaveType) }}
        </el-descriptions-item>
        <el-descriptions-item label="开始时间">
          {{ formatDateTime(currentLeave.startDate) }}
        </el-descriptions-item>
        <el-descriptions-item label="结束时间">
          {{ formatDateTime(currentLeave.endDate) }}
        </el-descriptions-item>
        <el-descriptions-item label="时长">
          {{ currentLeave.duration }} 天
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag v-if="currentLeave.status === 0" type="warning" size="small">待审批</el-tag>
          <el-tag v-else-if="currentLeave.status === 1" type="success" size="small">已通过</el-tag>
          <el-tag v-else-if="currentLeave.status === 2" type="danger" size="small">已拒绝</el-tag>
          <el-tag v-else-if="currentLeave.status === 3" type="info" size="small">已撤销</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="请假事由" :span="2">
          {{ currentLeave.reason }}
        </el-descriptions-item>
        <el-descriptions-item label="审批人" v-if="currentLeave.approverId">
          管理员{{ currentLeave.approverId }}
        </el-descriptions-item>
        <el-descriptions-item label="审批时间" v-if="currentLeave.approveTime">
          {{ formatDateTime(currentLeave.approveTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="审批意见" :span="2" v-if="currentLeave.approveRemark">
          {{ currentLeave.approveRemark }}
        </el-descriptions-item>
        <el-descriptions-item label="申请时间">
          {{ formatDateTime(currentLeave.createTime) }}
        </el-descriptions-item>
      </el-descriptions>
      
      <span slot="footer" class="dialog-footer">
        <el-button @click="detailDialogVisible = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getPendingLeavesPage, adminApproveLeave } from '@/api/leave'

export default {
  name: 'LeaveApproval',
  data() {
    return {
      leaveList: [],
      loading: false,
      approveDialogVisible: false,
      detailDialogVisible: false,
      currentLeave: {},
      approveRemark: '',
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      }
    }
  },
  mounted() {
    this.loadPendingLeaves()
  },
  methods: {
    async loadPendingLeaves() {
      this.loading = true
      try {
        const res = await getPendingLeavesPage({
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize
        })
        if (res.data && res.data.list) {
          this.leaveList = res.data.list
          this.pagination.total = res.data.total
        } else {
          this.leaveList = []
          this.pagination.total = 0
        }
      } catch (error) {
        this.$message.error('加载请假列表失败')
        this.leaveList = []
        this.pagination.total = 0
      } finally {
        this.loading = false
      }
    },

    handleApprove(row) {
      this.currentLeave = { ...row }
      this.approveRemark = ''
      this.approveDialogVisible = true
    },

    handleViewDetail(row) {
      this.currentLeave = { ...row }
      this.detailDialogVisible = true
    },

    handleCloseDialog() {
      this.currentLeave = {}
      this.approveRemark = ''
    },

    async handlePass() {
      try {
        await adminApproveLeave(this.currentLeave.id, 1, this.approveRemark)
        this.$message.success('审批通过')
        this.approveDialogVisible = false
        this.loadPendingLeaves()
      } catch (error) {
        this.$message.error(error.message || '审批失败')
      }
    },

    async handleReject() {
      try {
        await adminApproveLeave(this.currentLeave.id, 2, this.approveRemark)
        this.$message.success('已拒绝')
        this.approveDialogVisible = false
        this.loadPendingLeaves()
      } catch (error) {
        this.$message.error(error.message || '操作失败')
      }
    },

    getLeaveTypeText(type) {
      const typeMap = {
        'ANNUAL': '年假',
        'SICK': '病假',
        'PERSONAL': '事假',
        'MARRIAGE': '婚假',
        'MATERNITY': '产假',
        'PATERNITY': '陪产假',
        'BEREAVEMENT': '丧假',
        'ADJUSTMENT': '调休'
      }
      return typeMap[type] || type || '-'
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

    // 分页大小变化
    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadPendingLeaves()
    },

    // 页码变化
    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadPendingLeaves()
    }
  }
}
</script>

<style lang="scss" scoped>
.leave-approval-container {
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
