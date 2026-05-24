<template>
  <div class="image-upload">
    <!-- 上传区域 -->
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
      drag
      class="upload-dragger"
    >
      <!-- 已上传图片预览 -->
      <div v-if="imageUrl" class="image-preview">
        <img :src="imageUrl" class="uploaded-image" alt="已上传的图片" />
        <div class="image-mask">
          <el-button 
            type="primary" 
            size="mini" 
            icon="el-icon-view" 
            circle
            @click.stop="handlePreview"
          />
          <el-button 
            type="danger" 
            size="mini" 
            icon="el-icon-delete" 
            circle
            @click.stop="handleRemove"
          />
        </div>
      </div>
      
      <!-- 未上传时的提示 -->
      <div v-else class="upload-placeholder">
        <i class="el-icon-upload"></i>
        <div class="el-upload__text">
          将文件拖到此处，或<em>点击上传</em>
        </div>
        <div class="el-upload__tip">
          {{ tipText }}
        </div>
      </div>
    </el-upload>

    <!-- 图片预览对话框 -->
    <el-dialog :visible.sync="previewVisible" title="图片预览" width="800px">
      <img :src="imageUrl" class="preview-image" alt="图片预览" />
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'ImageUpload',
  props: {
    // 当前图片 URL（支持 v-model）
    value: {
      type: String,
      default: ''
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false
    },
    // 文件大小限制（MB）
    maxSize: {
      type: Number,
      default: 5
    },
    // 允许的文件类型
    accept: {
      type: String,
      default: 'image/*'
    },
    // 上传接口地址
    uploadUrl: {
      type: String,
      default: '/user/file/upload/image'
    },
    // 自定义提示文字
    tipText: {
      type: String,
      default: '只能上传图片文件，且不超过 5MB'
    }
  },
  data() {
    return {
      imageUrl: this.value,
      previewVisible: false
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
  watch: {
    value(val) {
      this.imageUrl = val
    }
  },
  methods: {
    // 上传前验证
    beforeUpload(file) {
      // 检查文件大小
      const isLimitSize = file.size / 1024 / 1024 < this.maxSize
      if (!isLimitSize) {
        this.$message.error(`上传图片大小不能超过 ${this.maxSize}MB!`)
        return false
      }
      
      // 检查文件类型
      const isImage = file.type.startsWith('image/')
      if (!isImage) {
        this.$message.error('只能上传图片文件!')
        return false
      }
      
      this.$emit('loading', true)
      return true
    },

    // 上传成功回调
    handleSuccess(response, file) {
      this.$emit('loading', false)
      
      if (response.code === 1 || response.code === 200) {
        this.imageUrl = response.data.url
        this.$emit('input', this.imageUrl)
        this.$message.success('上传成功')
        this.$emit('change', this.imageUrl)
      } else {
        this.$message.error(response.msg || '上传失败')
      }
    },

    // 上传失败回调
    handleError(error) {
      this.$emit('loading', false)
      console.error('上传失败:', error)
      this.$message.error('上传失败，请重试')
    },

    // 预览图片
    handlePreview() {
      this.previewVisible = true
    },

    // 删除图片
    handleRemove() {
      this.$confirm('确认删除该图片吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.imageUrl = ''
        this.$emit('input', '')
        this.$emit('change', '')
        this.$refs.uploadRef.clearFiles()
      }).catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.image-upload {
  .upload-dragger {
    width: 100%;
    
    ::v-deep .el-upload {
      width: 100%;
    }
    
    ::v-deep .el-upload-dragger {
      width: 100%;
      padding: 20px;
      border-radius: 6px;
      border: 1px dashed #d9d9d9;
      transition: all 0.3s;
      
      &:hover {
        border-color: #409EFF;
      }
    }
  }

  .image-preview {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;
    border-radius: 6px;
    border: 1px solid #e6e6e6;
    
    .uploaded-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .image-mask {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 0;
      transition: opacity 0.3s;
      
      .el-button {
        margin: 0 10px;
      }
      
      &:hover {
        opacity: 1;
      }
    }
  }

  .upload-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    
    i {
      font-size: 67px;
      color: #8c939d;
      margin-bottom: 16px;
    }
    
    .el-upload__text {
      color: #606266;
      font-size: 14px;
      text-align: center;
      
      em {
        color: #409EFF;
        font-style: normal;
      }
    }
    
    .el-upload__tip {
      color: #909399;
      font-size: 12px;
      margin-top: 8px;
    }
  }

  .preview-image {
    width: 100%;
    max-height: 600px;
    object-fit: contain;
  }
}
</style>
