<template>
  <div class="attendance-record-container">
    <!-- 顶部提示 -->
    <el-alert
      title="您只能查看过去 31 天内更新考勤记录。"
      type="info"
      :closable="false"
      show-icon
      style="margin-bottom: 20px;"
    ></el-alert>

    <!-- 筛选区 -->
    <div class="filter-bar">
      <el-date-picker
        v-model="dateRange"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        value-format="yyyy-MM-dd"
        style="width: 420px; margin-right: 15px;"
        @change="handleSearch"
      />
      <el-select
        v-model="statusFilter"
        placeholder="所有状态"
        size="small"
        style="width: 150px; margin-right: 15px;"
        @change="handleSearch"
      >
        <el-option label="所有状态" value="" />
        <el-option label="正常" value="0" />
        <el-option label="迟到" value="1" />
        <el-option label="早退" value="2" />
        <el-option label="旷工" value="3" />
        <el-option label="请假" value="4" />
      </el-select>
      <el-select
        v-model="departmentFilter"
        placeholder="所有部门"
        size="small"
        style="width: 150px;"
        @change="handleSearch"
      >
        <el-option label="所有部门" value="" />
        <el-option label="技术部" value="6" />
        <el-option label="财务部" value="5" />
        <el-option label="运营部" value="8" />
        <el-option label="人事部" value="7" />
        <el-option label="行政部" value="4" />
      </el-select>
      <el-button 
        type="primary" 
        size="small" 
        icon="el-icon-download" 
        @click="handleExport"
        style="margin-left: auto;"
      >
        导出 Excel
      </el-button>
    </div>

    <!-- 表格 -->
    <el-table
      :data="attendanceList"
      v-loading="loading"
      @selection-change="handleSelectionChange"
      style="width: 100%; margin-top: 20px;"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column prop="workDate" label="日期" width="120" />
      <el-table-column label="员工姓名" width="150">
        <template slot-scope="scope">
          <div class="employee-info">
            <div>
              <div class="employee-name">{{ scope.row.username }}</div>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="deptName" label="部门" width="120">
        <template slot-scope="scope">
          {{ scope.row.deptName }}
        </template>
      </el-table-column>
      <el-table-column label="上班时间" width="160">
        <template slot-scope="scope">
          {{ scope.row.clockInTime ? formatDateTime(scope.row.clockInTime) : '-' }}
        </template>
      </el-table-column>
      <el-table-column label="上班状态" width="100" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.clockInStatus === 0" type="success" size="small">正常</el-tag>
          <el-tag v-else-if="scope.row.clockInStatus === 1" type="warning" size="small">迟到</el-tag>
          <el-tag v-else-if="scope.row.clockInStatus === 2" type="warning" size="small">早退</el-tag>
          <el-tag v-else-if="scope.row.clockInStatus === 4" type="success" size="small">请假</el-tag>
          <el-tag v-else-if="scope.row.clockInStatus === 3" type="danger" size="small">矿工</el-tag>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column label="下班时间" width="160">
        <template slot-scope="scope">
          {{ scope.row.clockOutTime ? formatDateTime(scope.row.clockOutTime) : '-' }}
        </template>
      </el-table-column>
      <el-table-column label="下班状态" width="100" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.clockOutStatus === 0" type="success" size="small">正常</el-tag>
          <el-tag v-else-if="scope.row.clockOutStatus === 1" type="warning" size="small">迟到</el-tag>
          <el-tag v-else-if="scope.row.clockOutStatus === 2" type="warning" size="small">早退</el-tag>
          <el-tag v-else-if="scope.row.clockOutStatus === 4" type="success" size="small">请假</el-tag>
          <el-tag v-else-if="scope.row.clockOutStatus === 3" type="danger" size="small">矿工</el-tag>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column prop="workHours" label="工时 (H)" width="100" align="center">
        <template slot-scope="scope">
          {{ scope.row.workHours || '-' }}
        </template>
      </el-table-column>
      <el-table-column prop="lateMinutes" label="迟到 (分钟)" width="100" align="center">
        <template slot-scope="scope">
          {{ scope.row.lateMinutes || 0 }}
        </template>
      </el-table-column>
      <el-table-column prop="earlyLeaveMinutes" label="早退 (分钟)" width="100" align="center">
        <template slot-scope="scope">
          {{ scope.row.earlyLeaveMinutes || 0 }}
        </template>
      </el-table-column>
      <el-table-column prop="remark" label="备注" min-width="150" show-overflow-tooltip />
      <el-table-column label="操作" width="100" align="center" fixed="right">
        <template slot-scope="scope">
          <el-button 
            type="primary" 
            size="mini" 
            @click="handleEdit(scope.row)"
          >
            编辑
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination-container">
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
      <span class="pagination-total">共 {{ pagination.total }} 条</span>
    </div>

    <!-- 编辑对话框 -->
    <el-dialog
      title="编辑打卡记录"
      :visible.sync="editDialogVisible"
      width="500px"
      @close="handleEditClose"
    >
      <el-form :model="editForm" :rules="editRules" ref="editFormRef" label-width="100px">
        <el-form-item label="上班状态" prop="clockInStatus">
          <el-select v-model="editForm.clockInStatus" placeholder="请选择上班状态" style="width: 100%;">
            <el-option label="正常" :value="0" />
            <el-option label="迟到" :value="1" />
            <el-option label="早退" :value="2" />
            <el-option label="旷工" :value="3" />
            <el-option label="请假" :value="4" />
          </el-select>
        </el-form-item>
        <el-form-item label="下班状态" prop="clockOutStatus">
          <el-select v-model="editForm.clockOutStatus" placeholder="请选择下班状态" style="width: 100%;">
            <el-option label="正常" :value="0" />
            <el-option label="迟到" :value="1" />
            <el-option label="早退" :value="2" />
            <el-option label="旷工" :value="3" />
            <el-option label="请假" :value="4" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input 
            v-model="editForm.remark" 
            type="textarea" 
            :rows="3" 
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="editDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleEditConfirm" :loading="editLoading">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getAttendanceRecordPage, getAttendanceRecordList, updateAttendanceRecord, exportAttendanceExcel } from '@/api/attendance-record'
import { getEmployeeByUserId } from '@/api/employee'

export default {
  name: 'AttendanceRecord',
  data() {
    return {
      dateRange: [],
      recordType: '',
      statusFilter: '',
      departmentFilter: '',
      attendanceList: [],
      loading: false,
      selectedIds: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 5
      },
      // 编辑相关
      editDialogVisible: false,
      editLoading: false,
      editForm: {
        id: null,
        userId: null,
        username: '',
        deptName: '',
        clockInStatus: 0,
        clockOutStatus: 0,
        remark: ''
      },
      editRules: {
        userId: [
          { required: true, message: '请输入员工 ID', trigger: 'blur' }
        ],
        clockInStatus: [
          { required: true, message: '请选择上班状态', trigger: 'change' }
        ],
        clockOutStatus: [
          { required: true, message: '请选择下班状态', trigger: 'change' }
        ]
      },
      // 部门 ID 映射关系：当选择某个部门时，实际查询的部门 ID 列表
      departmentIdMap: {
        '6': [6, 11, 16],  // 技术部 -> 包含 3 个子部门
        '5': [5,10,10],          // 财务部
        '8': [8,13,18],          // 运营部
        '7': [7,12,17],          // 人事部
        '4': [4,9,14]           // 行政部
      }
    }
  },
  mounted() {
    this.loadAttendanceList()
  },
  methods: {
    async loadAttendanceList() {
      this.loading = true
      try {
        // 根据选择的部门 ID，获取实际要查询的部门 ID 列表
        let departmentIdsParam = null
        if (this.departmentFilter) {
          // 从映射表中获取对应的部门 ID 列表
          const mappedDeptIds = this.departmentIdMap[this.departmentFilter]
          if (mappedDeptIds && mappedDeptIds.length > 0) {
            // 将数组转换为逗号分隔的字符串，避免使用 [] 格式
            departmentIdsParam = mappedDeptIds.join(',')
          }
        }
        
        const res = await getAttendanceRecordPage({
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          startDate: this.dateRange[0],
          endDate: this.dateRange[1],
          departmentIds: departmentIdsParam, // 传递逗号分隔的字符串："6,11,16"
          username: '', // 可以添加搜索框
          status: this.statusFilter ? parseInt(this.statusFilter) : null // 传递状态筛选条件，转换为数字
        })
        
        if (res.code === 1 && res.data) {
          this.attendanceList = res.data.records || res.data.list
          this.pagination.total = res.data.total
          
          // 调试：打印每条记录的状态值
          console.log('筛选结果:', this.attendanceList.map(item => ({
            username: item.username,
            workDate: item.workDate,
            clockInStatus: item.clockInStatus,
            clockOutStatus: item.clockOutStatus,
            lateMinutes: item.lateMinutes
          })))
        }
      } catch (error) {
        this.$message.error('加载打卡记录失败')
      } finally {
        this.loading = false
      }
    },

    handleSearch() {
      this.pagination.pageNum = 1
      this.loadAttendanceList()
    },

    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },

    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadAttendanceList()
    },

    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadAttendanceList()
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

    // 编辑打卡记录
    handleEdit(row) {
      this.editForm = {
        id: row.id,
        userId: row.userId,
        username: row.username,
        deptName: row.deptName,
        clockInStatus: row.clockInStatus || 0,
        clockOutStatus: row.clockOutStatus || 0,
        remark: row.remark || ''
      }
      this.editDialogVisible = true
    },

    // 员工 ID 输入框失焦时查询员工信息
    async handleUserIdBlur() {
      if (!this.editForm.userId) {
        this.editForm.username = ''
        this.editForm.deptName = ''
        return
      }

      try {
        const res = await getEmployeeByUserId(this.editForm.userId)
        if (res.code === 1 && res.data) {
          this.editForm.username = res.data.username || ''
          this.editForm.deptName = res.data.departmentName || ''
          this.$message.success('员工信息加载成功')
        } else {
          this.$message.error(res.msg || '未找到该员工')
          this.editForm.username = ''
          this.editForm.deptName = ''
        }
      } catch (error) {
        console.error('查询员工信息失败:', error)
        this.$message.error('查询员工信息失败')
        this.editForm.username = ''
        this.editForm.deptName = ''
      }
    },

    // 编辑对话框关闭
    handleEditClose() {
      this.$refs.editFormRef && this.$refs.editFormRef.resetFields()
      this.editForm = {
        id: null,
        userId: null,
        username: '',
        deptName: '',
        clockInStatus: 0,
        clockOutStatus: 0,
        remark: ''
      }
    },

    // 确认编辑
    async handleEditConfirm() {
      try {
        await this.$refs.editFormRef.validate()
        
        this.editLoading = true
        
        const res = await updateAttendanceRecord({
          id: this.editForm.id,
          userId: this.editForm.userId,
          username: this.editForm.username,
          deptId: this.editForm.deptId,
          deptName: this.editForm.deptName,
          clockInStatus: this.editForm.clockInStatus,
          clockOutStatus: this.editForm.clockOutStatus,
          remark: this.editForm.remark
        })
        
        if (res.code === 1) {
          this.$message.success('修改成功')
          this.editDialogVisible = false
          this.loadAttendanceList()
        } else {
          this.$message.error(res.msg || '修改失败')
        }
      } catch (error) {
        if (error !== 'cancel') {
          this.$message.error('修改失败')
        }
      } finally {
        this.editLoading = false
      }
    },

    async handleExport() {
      try {
        // 根据选择的部门 ID，获取实际要查询的部门 ID 列表
        let departmentIdsParam = null
        if (this.departmentFilter) {
          const mappedDeptIds = this.departmentIdMap[this.departmentFilter]
          if (mappedDeptIds && mappedDeptIds.length > 0) {
            // 将数组转换为逗号分隔的字符串
            departmentIdsParam = mappedDeptIds.join(',')
          }
        }
        
        // 检查日期范围
        if (!this.dateRange || !this.dateRange[0] || !this.dateRange[1]) {
          this.$message.warning('请选择日期范围')
          return
        }
        
        const exportLoading = this.$loading({
          lock: true,
          text: '正在导出 Excel...',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })
        
        // 调用导出接口（使用 iframe 下载）
        await exportAttendanceExcel({
          startDate: this.dateRange[0],
          endDate: this.dateRange[1],
          departmentIds: departmentIdsParam
        })
        
        this.$message.success('导出成功')
        
        // 关闭加载动画
        setTimeout(() => {
          exportLoading.close()
        }, 2000)
      } catch (error) {
        console.error('导出失败:', error)
        this.$message.error('导出失败')
        if (typeof exportLoading !== 'undefined') {
          exportLoading.close()
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.attendance-record-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 84px);
}

.filter-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.employee-info {
  display: flex;
  align-items: center;
  
  .employee-name {
    font-size: 14px;
    color: #303133;
    font-weight: 500;
  }
  
  .employee-email {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
  }
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .pagination-total {
    font-size: 14px;
    color: #606266;
  }
}
</style>
