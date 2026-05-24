<template>
  <div class="file-upload">
    <!-- 上传按钮 -->
    <el-upload
      ref="uploadRef"
      :action="uploadUrl"
      :headers="headers"
      :show-file-list="false"
      :on-success="handleSuccess"
      :on-error="handleError"
      :before-upload="beforeUpload"
      :accept="accept"
      :disabled="disabled"
      class="upload-btn"
    >
      <el-button type="primary" :disabled="disabled">
        <i class="el-icon-upload"></i> {{ buttonText }}
      </el-button>
    </el-upload>

    <!-- 已上传文件列表 -->
    <div v-if="fileList.length > 0" class="file-list">
      <div 
        v-for="(file, index) in fileList" 
        :key="index" 
        class="file-item"
      >
        <div class="file-info">
          <i :class="getFileIcon(file.name)" class="file-icon"></i>
          <span class="file-name">{{ file.name }}</span>
          <span class="file-size">{{ formatSize(file.size) }}</span>
        </div>
        <div class="file-actions">
          <el-button 
            type="text" 
            size="mini" 
            icon="el-icon-download"
            @click="handleDownload(file)"
          >
            下载
          </el-button>
          <el-button 
            type="text" 
            size="mini" 
            icon="el-icon-delete"
            style="color: #F56C6C;"
            @click="handleRemove(index)"
          >
            删除
          </el-button>
        </div>
      </div>
    </div>

    <!-- 上传进度 -->
    <el-progress 
      v-if="uploading" 
      :percentage="progress" 
      :status="uploadStatus"
    />
  </div>
</template>

<script>
export default {
  name: 'FileUpload',
  props: {
    // 已上传的文件列表（支持 v-model）
    value: {
      type: Array,
      default: () => []
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false
    },
    // 文件大小限制（MB）
    maxSize: {
      type: Number,
      default: 10
    },
    // 允许的文件类型
    accept: {
      type: String,
      default: '' // 不限制，如：'.pdf,.doc,.docx'
    },
    // 上传接口地址
    uploadUrl: {
      type: String,
      default: '/user/file/upload/attachment'
    },
    // 按钮文字
    buttonText: {
      type: String,
      default: '上传文件'
    },
    // 最大上传数量
    limit: {
      type: Number,
      default: 10
    }
  },
  data() {
    return {
      fileList: [...this.value],
      uploading: false,
      progress: 0,
      uploadStatus: null
    }
  },
  watch: {
    value(val) {
      this.fileList = [...val]
    }
  },
  computed: {
    // 请求头（带 token）
    headers() {
      const token = localStorage.getItem('token')
      return {
        'authentication': token || ''
      }
    }
  },
  methods: {
    // 上传前验证
    beforeUpload(file) {
      // 检查数量限制
      if (this.fileList.length >= this.limit) {
        this.$message.error(`最多只能上传 ${this.limit} 个文件`)
        return false
      }

      // 检查文件大小
      const isLimitSize = file.size / 1024 / 1024 < this.maxSize
      if (!isLimitSize) {
        this.$message.error(`上传文件大小不能超过 ${this.maxSize}MB!`)
        return false
      }

      this.uploading = true
      this.progress = 0
      this.uploadStatus = null
      return true
    },

    // 上传成功回调
    handleSuccess(response, file) {
      this.uploading = false
      
      if (response.code === 1 || response.code === 200) {
        const fileInfo = {
          name: file.name,
          url: response.data.url,
          size: file.size
        }
        
        this.fileList.push(fileInfo)
        this.$emit('input', this.fileList)
        this.$emit('change', this.fileList)
        this.$message.success('上传成功')
      } else {
        this.$message.error(response.msg || '上传失败')
        this.uploadStatus = 'exception'
      }
    },

    // 上传失败回调
    handleError(error) {
      this.uploading = false
      console.error('上传失败:', error)
      this.$message.error('上传失败，请重试')
      this.uploadStatus = 'exception'
    },

    // 删除文件
    handleRemove(index) {
      this.$confirm('确认删除该文件吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.fileList.splice(index, 1)
        this.$emit('input', this.fileList)
        this.$emit('change', this.fileList)
        this.$message.success('删除成功')
      }).catch(() => {})
    },

    // 下载文件
    handleDownload(file) {
      window.open(file.url, '_blank')
    },

    // 获取文件图标
    getFileIcon(filename) {
      const extension = filename.split('.').pop().toLowerCase()
      const iconMap = {
        pdf: 'el-icon-document',
        doc: 'el-icon-document',
        docx: 'el-icon-document',
        xls: 'el-icon-document-copy',
        xlsx: 'el-icon-document-copy',
        ppt: 'el-icon-data-analysis',
        pptx: 'el-icon-data-analysis',
        txt: 'el-icon-tickets',
        zip: 'el-icon-folder-opened',
        rar: 'el-icon-folder-opened'
      }
      return iconMap[extension] || 'el-icon-document'
    },

    // 格式化文件大小
    formatSize(size) {
      if (size < 1024) {
        return size + ' B'
      } else if (size < 1024 * 1024) {
        return (size / 1024).toFixed(2) + ' KB'
      } else if (size < 1024 * 1024 * 1024) {
        return (size / (1024 * 1024)).toFixed(2) + ' MB'
      } else {
        return (size / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.file-upload {
  width: 100%;

  .upload-btn {
    margin-bottom: 16px;
  }

  .file-list {
    .file-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      margin-bottom: 8px;
      background: #f5f7fa;
      border-radius: 4px;
      transition: all 0.3s;

      &:hover {
        background: #ecf5ff;
      }

      .file-info {
        display: flex;
        align-items: center;
        flex: 1;

        .file-icon {
          font-size: 24px;
          color: #409EFF;
          margin-right: 12px;
        }

        .file-name {
          flex: 1;
          color: #606266;
          font-size: 14px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .file-size {
          color: #909399;
          font-size: 12px;
          margin-left: 16px;
        }
      }

      .file-actions {
        display: flex;
        gap: 8px;
      }
    }
  }
}
</style>
