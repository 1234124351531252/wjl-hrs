<template>
  <div class="avatar-upload">
    <!-- 头像显示区域 -->
    <div class="avatar-container">
      <el-avatar 
        :src="avatarUrl" 
        :size="size"
        shape="circle"
        class="avatar"
      >
        <span v-if="!avatarUrl">{{ defaultText }}</span>
      </el-avatar>
      
      <!-- 上传按钮覆盖层 -->
      <div class="avatar-overlay" @click="triggerUpload">
        <i class="el-icon-camera"></i>
        <span>{{ disabled ? '不可修改' : '更换头像' }}</span>
      </div>
      
      <!-- 隐藏的上传组件 -->
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        style="display: none"
        @change="handleFileChange"
      />
    </div>
  </div>
</template>

<script>
import { uploadAvatar } from '@/api/user'

export default {
  name: 'AvatarUpload',
  props: {
    // 当前头像 URL（支持 v-model）
    value: {
      type: String,
      default: ''
    },
    // 头像大小
    size: {
      type: Number,
      default: 150
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false
    },
    // 默认显示文字
    defaultText: {
      type: String,
      default: '上传头像'
    },
    // 上传接口地址
    uploadUrl: {
      type: String,
      default: '/user/file/upload/avatar'
    }
  },
  data() {
    return {
      avatarUrl: this.value,
      uploading: false
    }
  },
  watch: {
    value(val) {
      this.avatarUrl = val
    }
  },
  methods: {
    // 触发文件选择
    triggerUpload() {
      if (this.disabled) return
      this.$refs.fileInput.click()
    },

    // 文件选择回调
    handleFileChange(event) {
      const file = event.target.files[0]
      if (!file) return

      // 验证文件大小（5MB）
      if (file.size > 5 * 1024 * 1024) {
        this.$message.error('头像大小不能超过 5MB')
        return
      }

      // 验证文件类型
      if (!file.type.startsWith('image/')) {
        this.$message.error('只能上传图片文件')
        return
      }

      // 直接上传，不裁剪
      this.uploadImage(file)

      // 清空 input，允许重复选择同一文件
      event.target.value = ''
    },

    // 上传图片
    async uploadImage(file) {
      this.uploading = true
      
      try {
        const response = await uploadAvatar(file)
        
        this.uploading = false
        
        if (response.code === 1 || response.code === 200) {
          this.avatarUrl = response.data.url
          this.$emit('input', this.avatarUrl)
          this.$emit('change', this.avatarUrl)
          this.$message.success('头像上传成功')
        } else {
          this.$message.error(response.msg || '上传失败')
        }
      } catch (error) {
        this.uploading = false
        console.error('上传失败:', error)
        this.$message.error('上传失败，请重试')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.avatar-upload {
  display: inline-block;
  
  .avatar-container {
    position: relative;
    display: inline-block;
    
    .avatar {
      border: 2px solid #ebeef5;
      transition: all 0.3s;
      
      &:hover {
        border-color: #409EFF;
      }
    }
    
    .avatar-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      border-radius: 50%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      opacity: 0;
      transition: opacity 0.3s;
      cursor: pointer;
      color: #fff;
      
      i {
        font-size: 24px;
        margin-bottom: 8px;
      }
      
      span {
        font-size: 12px;
      }
      
      &:hover {
        opacity: 1;
      }
    }
  }
  
  .crop-container {
    height: 400px;
    background: #f5f5f5;
    border-radius: 4px;
  }
}
</style>
