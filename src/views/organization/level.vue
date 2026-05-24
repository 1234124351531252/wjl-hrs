<template>
  <div class="grade-container">
    <el-row :gutter="20">
      <!-- 左侧序列分类 -->
      <el-col :span="4">
        <div class="sequence-panel">
          <div class="panel-header">
            <span class="panel-title">岗位类别</span>
            <el-button size="small" @click="loadGradeList" icon="el-icon-refresh">刷新</el-button>
          </div>
          <el-menu
            :default-active="activeSequence"
            class="sequence-menu"
            @select="handleSequenceSelect"
          >
            <el-menu-item index="">全部</el-menu-item>
            <el-menu-item index="MANAGEMENT">管理序列</el-menu-item>
            <el-menu-item index="TECHNICAL">专业/技术序列</el-menu-item>
            <el-menu-item index="SALES">业务/销售序列</el-menu-item>
            <el-menu-item index="SUPPORT">职能序列</el-menu-item>
          </el-menu>
        </div>
      </el-col>

      <!-- 右侧职级列表 -->
      <el-col :span="20">
        <div class="content-panel">
          <!-- 操作栏 -->
          <div class="toolbar">
            <div class="toolbar-left">
              <el-button type="primary" size="small" icon="el-icon-plus" @click="handleCreate">新增</el-button>
            </div>
            <div class="toolbar-right">
              <el-input
                v-model="searchName"
                placeholder="名称"
                size="small"
                clearable
                @keyup.enter.native="handleSearch"
                style="width: 200px; margin-right: 10px;"
              >
              </el-input>
              <el-button type="primary" size="small" icon="el-icon-search" @click="handleSearch">搜索</el-button>
              <el-button size="small" icon="el-icon-refresh" @click="resetSearch">重置</el-button>
            </div>
          </div>

          <!-- 表格 -->
          <el-table
            :data="gradeList"
            v-loading="loading"
            @selection-change="handleSelectionChange"
            style="width: 100%"
          >
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column prop="name" label="名称" width="150" />
            <el-table-column prop="code" label="编码" width="100" />
            <el-table-column prop="sequenceName" label="序列类型" width="150" />
            <el-table-column prop="levelName" label="级别" width="100" />
            <el-table-column prop="sort" label="排序" width="80" />
            <el-table-column prop="minSalary" label="最低工资" width="120" />
            <el-table-column prop="status" label="状态" width="80" align="center">
              <template slot-scope="scope">
                <el-tag :type="scope.row.status === 1 ? 'success' : 'danger'">
                  {{ scope.row.status === 1 ? '启用' : '禁用' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" size="small" icon="el-icon-view" @click="handleView(scope.row)">查看</el-button>
                <el-button type="text" size="small" icon="el-icon-edit" @click="handleEdit(scope.row)">修改</el-button>
                <el-button type="text" size="small" icon="el-icon-delete" @click="handleDelete(scope.row)" style="color: #F56C6C;">删除</el-button>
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
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 创建/编辑对话框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="600px"
      @close="handleDialogClose"
    >
      <el-form ref="gradeForm" :model="gradeForm" :rules="gradeRules" label-width="100px">
        <el-form-item label="职级名称" prop="name">
          <el-input v-model="gradeForm.name" placeholder="请输入职级名称" />
        </el-form-item>
        <el-form-item label="职级编码" prop="code">
          <el-input v-model="gradeForm.code" placeholder="请输入职级编码 (如 T1, M2)" />
        </el-form-item>
        <el-form-item label="序列类型" prop="sequence">
          <el-select v-model="gradeForm.sequence" placeholder="请选择序列类型" style="width: 100%;">
            <el-option label="管理序列" value="MANAGEMENT" />
            <el-option label="专业/技术序列" value="TECHNICAL" />
            <el-option label="业务/销售序列" value="SALES" />
            <el-option label="职能支持序列" value="SUPPORT" />
          </el-select>
        </el-form-item>
        <el-form-item label="级别" prop="level">
          <el-select v-model="gradeForm.level" placeholder="请选择级别" style="width: 100%;">
            <el-option label="初级" :value="1" />
            <el-option label="中级" :value="2" />
            <el-option label="高级" :value="3" />
            <el-option label="资深" :value="4" />
            <el-option label="专家" :value="5" />
            <el-option label="首席" :value="6" />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="gradeForm.sort" :min="1" :max="999" />
        </el-form-item>
        <el-form-item label="最低工资" prop="minSalary">
          <el-input-number v-model="gradeForm.minSalary" :min="0" :precision="2" />
        </el-form-item>
        <el-form-item label="最高工资" prop="maxSalary">
          <el-input-number v-model="gradeForm.maxSalary" :min="0" :precision="2" />
        </el-form-item>
        <el-form-item label="职级描述" prop="description">
          <el-input
            v-model="gradeForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入职级描述"
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="gradeForm.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitLoading">确定</el-button>
      </span>
    </el-dialog>

    <!-- 查看详情对话框 -->
    <el-dialog
      title="职级详情"
      :visible.sync="viewDialogVisible"
      width="600px"
    >
      <el-descriptions :column="2" border>
        <el-descriptions-item label="职级名称">{{ viewData.name }}</el-descriptions-item>
        <el-descriptions-item label="职级编码">{{ viewData.code }}</el-descriptions-item>
        <el-descriptions-item label="序列类型">{{ viewData.sequenceName }}</el-descriptions-item>
        <el-descriptions-item label="级别">{{ viewData.levelName }}</el-descriptions-item>
        <el-descriptions-item label="排序">{{ viewData.sort }}</el-descriptions-item>
        <el-descriptions-item label="最低工资">{{ viewData.minSalary }}</el-descriptions-item>
        <el-descriptions-item label="最高工资">{{ viewData.maxSalary }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="viewData.status === 1 ? 'success' : 'danger'">
            {{ viewData.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="职级描述" :span="2">{{ viewData.description }}</el-descriptions-item>
      </el-descriptions>
      <span slot="footer">
        <el-button @click="viewDialogVisible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  getGradePage,
  getGradeListBySequence,
  getGradeById,
  createGrade,
  updateGrade,
  deleteGrade,
  batchDeleteGrade
} from '@/api/grade'

export default {
  name: 'Grade',
  data() {
    return {
      activeSequence: '',
      gradeList: [],
      loading: false,
      selectedIds: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      searchName: '',
      searchSequence: '',
      dialogVisible: false,
      dialogTitle: '',
      submitLoading: false,
      gradeForm: {
        id: null,
        name: '',
        code: '',
        sequence: '',
        level: null,
        sort: 1,
        minSalary: 0,
        maxSalary: 0,
        description: '',
        status: 1
      },
      gradeRules: {
        name: [{ required: true, message: '请输入职级名称', trigger: 'blur' }],
        code: [{ required: true, message: '请输入职级编码', trigger: 'blur' }],
        sequence: [{ required: true, message: '请选择序列类型', trigger: 'change' }],
        level: [{ required: true, message: '请选择级别', trigger: 'change' }]
      },
      viewDialogVisible: false,
      viewData: {}
    }
  },
  mounted() {
    this.loadGradeList()
  },
  methods: {
    // 加载职级列表
    async loadGradeList() {
      this.loading = true
      try {
        const params = {
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          sequence: this.searchSequence,
          name: this.searchName,
          status: null
        }
        const res = await getGradePage(params)
        this.gradeList = res.data.list
        this.pagination.total = res.data.total
      } catch (error) {
        this.$message.error('加载职级列表失败')
      } finally {
        this.loading = false
      }
    },

    // 选择序列
    handleSequenceSelect(sequence) {
      this.activeSequence = sequence
      this.searchSequence = sequence
      this.pagination.pageNum = 1
      this.loadGradeList()
    },

    // 搜索
    handleSearch() {
      this.pagination.pageNum = 1
      this.loadGradeList()
    },

    // 重置搜索
    resetSearch() {
      this.searchName = ''
      this.searchSequence = ''
      this.activeSequence = ''
      this.pagination.pageNum = 1
      this.loadGradeList()
    },

    // 选择变化
    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },

    // 创建
    handleCreate() {
      this.dialogTitle = '创建职级'
      this.gradeForm = {
        id: null,
        name: '',
        code: '',
        sequence: '',
        level: null,
        sort: 1,
        minSalary: 0,
        maxSalary: 0,
        description: '',
        status: 1
      }
      this.dialogVisible = true
    },

    // 编辑
    async handleEdit(row) {
      this.dialogTitle = '编辑职级'
      try {
        const res = await getGradeById(row.id)
        this.gradeForm = { ...res.data }
        this.dialogVisible = true
      } catch (error) {
        this.$message.error('获取职级详情失败')
      }
    },

    // 查看
    async handleView(row) {
      try {
        const res = await getGradeById(row.id)
        this.viewData = res.data
        this.viewDialogVisible = true
      } catch (error) {
        this.$message.error('获取职级详情失败')
      }
    },

    // 删除
    handleDelete(row) {
      this.$confirm('确认删除该职级吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteGrade(row.id)
          this.$message.success('删除成功')
          this.loadGradeList()
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },

    // 批量删除
    handleBatchDelete() {
      this.$confirm(`确认删除选中的 ${this.selectedIds.length} 条记录吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await batchDeleteGrade(this.selectedIds)
          this.$message.success('批量删除成功')
          this.selectedIds = []
          this.loadGradeList()
        } catch (error) {
          this.$message.error('批量删除失败')
        }
      }).catch(() => {})
    },

    // 提交表单
    handleSubmit() {
      this.$refs.gradeForm.validate(async (valid) => {
        if (!valid) return

        this.submitLoading = true
        try {
          if (this.gradeForm.id) {
            await updateGrade(this.gradeForm)
            this.$message.success('更新成功')
          } else {
            await createGrade(this.gradeForm)
            this.$message.success('创建成功')
          }
          this.dialogVisible = false
          this.loadGradeList()
        } catch (error) {
          this.$message.error(error.message || '操作失败')
        } finally {
          this.submitLoading = false
        }
      })
    },

    // 关闭对话框
    handleDialogClose() {
      this.$refs.gradeForm.resetFields()
    },

    // 分页大小变化
    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadGradeList()
    },

    // 页码变化
    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadGradeList()
    }
  }
}
</script>

<style lang="scss" scoped>
.grade-container {
  padding: 20px;
  background: #f0f2f5;
  min-height: calc(100vh - 84px);
}

.sequence-panel {
  background: #fff;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);

  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;

    .panel-title {
      font-size: 16px;
      font-weight: bold;
      color: #303133;
    }
  }

  .sequence-menu {
    border-right: none;
  }
}

.content-panel {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  .toolbar-left,
  .toolbar-right {
    display: flex;
    gap: 10px;
  }
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
