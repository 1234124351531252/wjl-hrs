<template>
  <div class="post-container">
    <el-row :gutter="20">
      <!-- 左侧岗位列表 -->
      <el-col :span="5">
        <div class="category-panel">
          <div class="panel-header">
            <span class="panel-title">岗位列表</span>
            <div class="panel-actions">
              <el-button size="mini" icon="el-icon-refresh" @click="loadFamilyList"></el-button>
            </div>
          </div>
          <el-menu
            :default-active="activeFamily"
            class="family-menu"
            @select="handleFamilySelect"
          >
            <el-menu-item index="">全部</el-menu-item>
            <el-menu-item v-for="item in familyList" :key="item.id" :index="item.id.toString()">
              {{ item.name }}
            </el-menu-item>
          </el-menu>
        </div>
      </el-col>

      <!-- 右侧岗位列表 -->
      <el-col :span="19">
        <div class="content-panel">
          <!-- 操作栏 -->
          <div class="toolbar">
            <div class="toolbar-left">
              <el-button type="primary" size="small" icon="el-icon-plus" @click="handleCreate">新增</el-button>
            </div>
            <div class="toolbar-right">
              <el-input
                v-model="searchName"
                placeholder="名称|KEY"
                size="small"
                clearable
                @keyup.enter.native="handleSearch"
                style="width: 200px; margin-right: 10px;"
              >
              </el-input>
              <el-button type="primary" size="small" icon="el-icon-search" @click="handleSearch">搜索</el-button>
            </div>
          </div>

          <!-- 表格 -->
          <el-table
            :data="postList"
            v-loading="loading"
            @selection-change="handleSelectionChange"
            style="width: 100%"
          >
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column prop="name" label="名称" width="200" />
            <el-table-column prop="code" label="编码" width="150" />
            <el-table-column prop="sequenceName" label="职级序列" width="150" />
            <el-table-column prop="familyName" label="岗位族" width="120" />
            <el-table-column prop="headcount" label="编制人数" width="100" />
            <el-table-column label="操作" width="250" fixed="right">
              <template slot-scope="scope">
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
      width="700px"
      @close="handleDialogClose"
    >
      <el-form ref="postForm" :model="postForm" :rules="postRules" label-width="120px">
        <el-form-item label="岗位名称" prop="name">
          <el-input v-model="postForm.name" placeholder="请输入岗位名称" />
        </el-form-item>
        <el-form-item label="岗位编码" prop="code">
          <el-input v-model="postForm.code" placeholder="请输入岗位编码" />
        </el-form-item>
        <el-form-item label="岗位族" prop="familyId">
          <el-select v-model="postForm.familyId" placeholder="请选择岗位族" style="width: 100%;">
            <el-option
              v-for="item in familyList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="职级序列" prop="sequence">
          <el-select v-model="postForm.sequence" placeholder="请选择职级序列" style="width: 100%;">
            <el-option label="管理序列" value="MANAGEMENT" />
            <el-option label="专业/技术序列" value="TECHNICAL" />
            <el-option label="业务/销售序列" value="SALES" />
            <el-option label="职能支持序列" value="SUPPORT" />
          </el-select>
        </el-form-item>
        <el-form-item label="默认职级" prop="defaultGradeId">
          <el-select v-model="postForm.defaultGradeId" placeholder="请选择默认职级" style="width: 100%;">
            <el-option
              v-for="grade in gradeList"
              :key="grade.id"
              :label="grade.name"
              :value="grade.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="编制人数" prop="headcount">
          <el-input-number v-model="postForm.headcount" :min="1" :max="999" />
        </el-form-item>
        <el-form-item label="岗位职责" prop="description">
          <el-input
            v-model="postForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入岗位职责"
          />
        </el-form-item>
        <el-form-item label="任职要求" prop="requirement">
          <el-input
            v-model="postForm.requirement"
            type="textarea"
            :rows="3"
            placeholder="请输入任职要求"
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="postForm.status">
            <el-radio :label="1">可用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitLoading">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  getPostPage,
  getPostList,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  batchDeletePost,
  getFamilyList
} from '@/api/post'
import { getAllGrades } from '@/api/grade'

export default {
  name: 'Post',
  data() {
    return {
      familyList: [],
      postList: [],
      loading: false,
      selectedIds: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      searchName: '',
      activeFamily: '',
      dialogVisible: false,
      dialogTitle: '',
      submitLoading: false,
      postForm: {
        id: null,
        name: '',
        code: '',
        familyId: null,
        sequence: '',
        defaultGradeId: null,
        headcount: 1,
        description: '',
        requirement: '',
        status: 1
      },
      postRules: {
        name: [{ required: true, message: '请输入岗位名称', trigger: 'blur' }],
        code: [{ required: true, message: '请输入岗位编码', trigger: 'blur' }],
        familyId: [{ required: true, message: '请选择岗位列表', trigger: 'change' }],
        sequence: [{ required: true, message: '请选择职级序列', trigger: 'change' }]
      },
      gradeList: []
    }
  },
  mounted() {
    this.loadFamilyList()
    this.loadGradeList()
    this.loadPostList()
  },
  methods: {
    async loadFamilyList() {
      try {
        const res = await getFamilyList()
        this.familyList = res.data || []
      } catch (error) {
        this.$message.error('加载岗位列表失败')
      }
    },

    async loadGradeList() {
      try {
        const res = await getAllGrades()
        this.gradeList = res.data || []
      } catch (error) {
        this.$message.error('加载职级列表失败')
      }
    },

    async loadPostList() {
      this.loading = true
      try {
        const params = {
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          familyId: this.activeFamily || null,
          name: this.searchName
        }
        const res = await getPostPage(params)
        this.postList = res.data.list
        this.pagination.total = res.data.total
      } catch (error) {
        this.$message.error('加载岗位列表失败')
      } finally {
        this.loading = false
      }
    },

    handleFamilySelect(familyId) {
      this.activeFamily = familyId ? parseInt(familyId) : ''
      this.pagination.pageNum = 1
      this.loadPostList()
    },

    handleSearch() {
      this.pagination.pageNum = 1
      this.loadPostList()
    },

    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },

    handleCreate() {
      this.dialogTitle = '创建岗位'
      this.postForm = {
        id: null,
        name: '',
        code: '',
        familyId: null,
        sequence: '',
        defaultGradeId: null,
        headcount: 1,
        description: '',
        requirement: '',
        status: 1
      }
      this.dialogVisible = true
    },

    async handleEdit(row) {
      this.dialogTitle = '编辑岗位'
      try {
        const res = await getPostById(row.id)
        this.postForm = { ...res.data }
        this.dialogVisible = true
      } catch (error) {
        this.$message.error('获取岗位详情失败')
      }
    },

    handleDelete(row) {
      this.$confirm('确认删除该岗位吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deletePost(row.id)
          this.$message.success('删除成功')
          this.loadPostList()
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },

    handleBatchDelete() {
      this.$confirm(`确认删除选中的 ${this.selectedIds.length} 条记录吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await batchDeletePost(this.selectedIds)
          this.$message.success('批量删除成功')
          this.selectedIds = []
          this.loadPostList()
        } catch (error) {
          this.$message.error('批量删除失败')
        }
      }).catch(() => {})
    },

    handleViewUsers(row) {
      this.$message.info(`查看岗位用户功能待开发，当前用户数：${row.currentHeadcount || 0}`)
    },

    handleViewPermissions(row) {
      this.$message.info('查看权限功能待开发')
    },

    handleSubmit() {
      this.$refs.postForm.validate(async (valid) => {
        if (!valid) return

        this.submitLoading = true
        try {
          if (this.postForm.id) {
            await updatePost(this.postForm)
            this.$message.success('更新成功')
          } else {
            await createPost(this.postForm)
            this.$message.success('创建成功')
          }
          this.dialogVisible = false
          this.loadPostList()
        } catch (error) {
          this.$message.error(error.message || '操作失败')
        } finally {
          this.submitLoading = false
        }
      })
    },

    handleDialogClose() {
      this.$refs.postForm.resetFields()
    },

    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadPostList()
    },

    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadPostList()
    }
  }
}
</script>

<style lang="scss" scoped>
.post-container {
  padding: 20px;
  background: #f0f2f5;
  min-height: calc(100vh - 84px);
}

.category-panel,
.family-panel {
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

    .panel-actions {
      display: flex;
      gap: 5px;
    }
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

.family-menu {
  border-right: none;
}
</style>
