<template>
  <div class="announcement-container">
    <!-- 头部 -->
    <div class="page-header">
      <div class="header-left">
        <h2 class="page-title">公告管理</h2>
        <p class="page-subtitle">管理系统公告、通知</p>
      </div>
      <div class="header-right">
        <el-button type="primary" size="medium" icon="el-icon-plus" @click="handleAdd">新增公告</el-button>
      </div>
    </div>

    <!-- 筛选区 -->
    <div class="filter-bar">
      <el-input
        v-model="titleFilter"
        placeholder="请输入公告标题"
        size="small"
        style="width: 200px; margin-right: 15px;"
        clearable
        @keyup.enter.native="handleSearch"
      />
      <el-select
        v-model="typeFilter"
        placeholder="公告类型"
        size="small"
        style="width: 150px; margin-right: 15px;"
        clearable
      >
        <el-option
          v-for="type in typeList"
          :key="type.value"
          :label="type.label"
          :value="type.value"
        />
      </el-select>
      <el-select
        v-model="statusFilter"
        placeholder="状态"
        size="small"
        style="width: 120px; margin-right: 15px;"
        clearable
      >
        <el-option
          v-for="status in statusList"
          :key="status.value"
          :label="status.label"
          :value="status.value"
        />
      </el-select>
      <el-button type="primary" size="small" icon="el-icon-search" @click="handleSearch">查询</el-button>
      <el-button size="small" icon="el-icon-refresh" @click="handleReset">重置</el-button>
    </div>

    <!-- 表格 -->
    <el-table
      :data="announcementList"
      v-loading="loading"
      @selection-change="handleSelectionChange"
      style="width: 100%; margin-top: 20px;"
      border
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column prop="title" label="公告标题" min-width="200"/>
      <el-table-column prop="typeText" label="类型" width="100" align="center">
        <template slot-scope="scope">
          <el-tag :type="getTypeTag(scope.row.type)" size="small">
            {{ scope.row.typeText }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="priority" label="优先级" width="80" align="center" />
      <el-table-column prop="statusText" label="状态" width="100" align="center">
        <template slot-scope="scope">
          <el-tag :type="getStatusTag(scope.row.status)" size="small">
            {{ scope.row.statusText }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="publishTime" label="发布时间" width="160" align="center" />
      <el-table-column prop="createTime" label="创建时间" width="160" align="center" />
      <el-table-column prop="updateTime" label="更新时间" width="160" align="center" />
      <el-table-column label="操作" width="300" fixed="right">
        <template slot-scope="scope">
          <el-button
            v-if="scope.row.status === 0"
            type="text"
            size="small"
            icon="el-icon-upload"
            @click="handlePublish(scope.row)"
          >
            发布
          </el-button>
          <el-button
            v-if="scope.row.status === 1"
            type="text"
            size="small"
            icon="el-icon-download"
            @click="handleUnpublish(scope.row)"
          >
            下架
          </el-button>
          <el-button
            type="text"
            size="small"
            icon="el-icon-view"
            @click="handleView(scope.row)"
          >
            详情
          </el-button>
          <el-button
            type="text"
            size="small"
            icon="el-icon-edit"
            @click="handleEdit(scope.row)"
          >
            编辑
          </el-button>
          <el-button
            type="text"
            size="small"
            icon="el-icon-delete"
            style="color: #F56C6C;"
            @click="handleDelete(scope.row)"
          >
            删除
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
      />
      <span class="pagination-total">共 {{ pagination.total }} 条</span>
    </div>

    <!-- 详情对话框 -->
    <el-dialog
      title="公告详情"
      :visible.sync="detailDialogVisible"
      width="800px"
    >
      <el-descriptions :column="2" border v-if="currentRow">
        <el-descriptions-item label="公告标题" :span="2">{{ currentRow.title }}</el-descriptions-item>
        <el-descriptions-item label="公告类型">{{ currentRow.typeText }}</el-descriptions-item>
        <el-descriptions-item label="优先级">{{ currentRow.priority }}</el-descriptions-item>
        <el-descriptions-item label="发布时间">{{ currentRow.publishTime }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusTag(currentRow.status)" size="small">
            {{ currentRow.statusText }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建人">{{ currentRow.createUserId || '-' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow.createTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ currentRow.updateTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="公告内容" :span="2">
          <div style="white-space: pre-wrap; line-height: 1.8;">{{ currentRow.content }}</div>
        </el-descriptions-item>
      </el-descriptions>
      <span slot="footer">
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </span>
    </el-dialog>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="800px"
      @close="handleDialogClose"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="公告标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入公告标题" />
        </el-form-item>

        <el-form-item label="公告类型" prop="type">
          <el-select v-model="form.type" placeholder="请选择公告类型" style="width: 100%;">
            <el-option
              v-for="type in typeList"
              :key="type.value"
              :label="type.label"
              :value="type.value"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="优先级" prop="priority">
          <el-input-number v-model="form.priority" :min="0" :max="100" :step="1" style="width: 100%;" />
        </el-form-item>

        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio :label="0">草稿</el-radio>
            <el-radio :label="1">已发布</el-radio>
            <el-radio :label="2">已下架</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="公告内容" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="10"
            placeholder="请输入公告内容"
          />
        </el-form-item>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitLoading">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getAnnouncementPage,
  getAnnouncementById,
  saveAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  deleteBatchAnnouncements,
  publishAnnouncement,
  unpublishAnnouncement,
  getTypeList,
  getStatusList
} from '@/api/announcement'

export default {
  name: 'Announcement',
  data() {
    return {
      titleFilter: '',
      typeFilter: '',
      statusFilter: '',
      announcementList: [],
      loading: false,
      selectedIds: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      typeList: [],
      statusList: [],
      detailDialogVisible: false,
      dialogVisible: false,
      dialogTitle: '',
      submitLoading: false,
      currentRow: null,
      form: {
        id: null,
        title: '',
        content: '',
        type: null,
        priority: 0,
        status: 0
      },
      rules: {
        title: [{ required: true, message: '请输入公告标题', trigger: 'blur' }],
        type: [{ required: true, message: '请选择公告类型', trigger: 'change' }],
        content: [{ required: true, message: '请输入公告内容', trigger: 'blur' }]
      }
    }
  },
  mounted() {
    this.loadTypeList()
    this.loadStatusList()
    this.loadAnnouncementList()
  },
  methods: {
    async loadTypeList() {
      try {
        const { data } = await getTypeList()
        this.typeList = data || []
      } catch (error) {
        console.error('加载公告类型列表失败:', error)
      }
    },

    async loadStatusList() {
      try {
        const { data } = await getStatusList()
        this.statusList = data || []
        // 添加状态文本
        this.statusList.forEach(status => {
          status.statusText = status.label
        })
      } catch (error) {
        console.error('加载公告状态列表失败:', error)
      }
    },

    async loadAnnouncementList() {
      this.loading = true
      try {
        const res = await getAnnouncementPage({
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          title: this.titleFilter || undefined,
          type: this.typeFilter || undefined,
          status: this.statusFilter || undefined
        })

        console.log('公告列表响应:', res)

        // 后端返回格式：{ code, msg, data: { list, total, pageNum, pageSize } }
        const pageData = res.data || {}

        this.announcementList = pageData.list || []
        this.pagination.total = pageData.total || 0
        this.pagination.pageNum = pageData.pageNum || 1
        this.pagination.pageSize = pageData.pageSize || 10

        console.log('解析后的数据:', {
          list: this.announcementList.length,
          total: this.pagination.total,
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize
        })
      } catch (error) {
        console.error('加载公告列表失败:', error)
        this.$message.error('加载失败')
      } finally {
        this.loading = false
      }
    },

    handleSearch() {
      this.pagination.pageNum = 1
      this.loadAnnouncementList()
    },

    handleReset() {
      this.titleFilter = ''
      this.typeFilter = ''
      this.statusFilter = ''
      this.pagination.pageNum = 1
      this.loadAnnouncementList()
    },

    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },

    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadAnnouncementList()
    },

    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadAnnouncementList()
    },

    handleAdd() {
      this.dialogTitle = '新增公告'
      this.form = {
        id: null,
        title: '',
        content: '',
        type: null,
        priority: 0,
        status: 0
      }
      this.dialogVisible = true
    },

    handleEdit(row) {
      this.dialogTitle = '编辑公告'
      this.form = {
        id: row.id,
        title: row.title,
        content: row.content,
        type: row.type,
        priority: row.priority,
        status: row.status
      }
      this.dialogVisible = true
    },

    handleView(row) {
      this.currentRow = row
      this.detailDialogVisible = true
    },

    async handlePublish(row) {
      this.$confirm('确定要发布该公告吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await publishAnnouncement(row.id)
          this.$message.success('发布成功')
          this.loadAnnouncementList()
        } catch (error) {
          this.$message.error('发布失败')
        }
      }).catch(() => {})
    },

    async handleUnpublish(row) {
      this.$confirm('确定要下架该公告吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await unpublishAnnouncement(row.id)
          this.$message.success('下架成功')
          this.loadAnnouncementList()
        } catch (error) {
          this.$message.error('下架失败')
        }
      }).catch(() => {})
    },

    handleDelete(row) {
      this.$confirm('确定要删除该公告吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteAnnouncement(row.id)
          this.$message.success('删除成功')
          this.loadAnnouncementList()
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },

    async handleSubmit() {
      try {
        await this.$refs.formRef.validate()

        this.submitLoading = true

        if (this.form.id) {
          await updateAnnouncement(this.form)
          this.$message.success('更新成功')
        } else {
          await saveAnnouncement(this.form)
          this.$message.success('创建成功')
        }

        this.dialogVisible = false
        this.loadAnnouncementList()
      } catch (error) {
        if (error !== false) {
          this.$message.error('操作失败')
        }
      } finally {
        this.submitLoading = false
      }
    },

    handleDialogClose() {
      this.$refs.formRef.resetFields()
    },

    handleExport() {
      this.$message.info('导出功能待开发')
    },

    getTypeTag(type) {
      switch (type) {
        case 1: return 'info'
        case 2: return 'danger'
        case 3: return 'warning'
        default: return 'info'
      }
    },

    getStatusTag(status) {
      switch (status) {
        case 0: return 'info'
        case 1: return 'success'
        case 2: return 'danger'
        default: return 'info'
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.announcement-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 84px);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  .header-left {
    .page-title {
      font-size: 24px;
      font-weight: bold;
      margin: 0;
    }

    .page-subtitle {
      font-size: 14px;
      color: #909399;
      margin: 8px 0 0;
    }
  }
}

.filter-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 20px;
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
