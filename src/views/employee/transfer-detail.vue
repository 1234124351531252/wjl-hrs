<template>
  <div class="transfer-detail-container">
    <!-- 返回按钮 -->
    <div class="back-button-bar">
      <el-button icon="el-icon-arrow-left" size="small" @click="handleBack">返回变动记录</el-button>
    </div>

    <!-- 顶部变动信息栏 -->
    <div class="transfer-header">
      <div class="header-left">
        <div class="header-icon">
          <i :class="getTransferIcon(transfer.transferType)"></i>
        </div>
        <div class="header-info">
          <div class="header-title">
            <span class="title">{{ transfer.employeeName }}</span>
            <el-tag :type="getTransferTypeTag(transfer.transferType)" size="medium" class="type-tag">
              {{ getTransferTypeName(transfer.transferType) }}
            </el-tag>
          </div>
          <div class="header-meta">
            <span class="meta-item">
              <i class="el-icon-user"></i>
              {{ transfer.employeeNo }}
            </span>
            <span class="meta-divider">|</span>
            <span class="meta-item">
              <i class="el-icon-phone"></i>
              {{ transfer.phone }}
            </span>
            <span class="meta-divider">|</span>
            <span class="meta-item">
              <i class="el-icon-date"></i>
              生效日期：{{ transfer.effectiveDate }}
            </span>
          </div>
        </div>
      </div>

    </div>

    <!-- 主要内容区域 -->
    <div class="detail-content">
      <!-- 基本信息卡片 -->
      <div class="detail-card">
        <div class="card-header">
          <i class="el-icon-document card-icon"></i>
          <span class="card-title">变动信息</span>
        </div>
        <div class="card-body">
          <el-row :gutter="40">
            <el-col :span="12">
              <div class="info-item">
                <span class="info-label">变动类型</span>
                <span class="info-value">
                  <el-tag :type="getTransferTypeTag(transfer.transferType)">
                    {{ getTransferTypeName(transfer.transferType) }}
                  </el-tag>
                </span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="info-item">
                <span class="info-label">生效日期</span>
                <span class="info-value">{{ transfer.effectiveDate || '-' }}</span>
              </div>
            </el-col>
          </el-row>
          <el-row :gutter="40">
            <el-col :span="24">
              <div class="info-item">
                <span class="info-label">变动原因</span>
                <span class="info-value">{{ transfer.transferReason || '-' }}</span>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>

      <!-- 变动前后对比 -->
      <div class="detail-card comparison-card">
        <div class="card-header">
          <i class="el-icon-s-operation card-icon"></i>
          <span class="card-title">变动前后对比</span>
        </div>
        <div class="card-body">
          <div class="comparison-table">
            <div class="comparison-header">
              <div class="col-label">变动项</div>
              <div class="col-before">变动前</div>
              <div class="col-after">变动后</div>
            </div>
            
            <div class="comparison-row">
              <div class="col-label">所属公司</div>
              <div class="col-before">{{ transfer.originalCompanyName || '-' }}</div>
              <div class="col-after highlight">{{ transfer.newCompanyName || '-' }}</div>
            </div>

            <div class="comparison-row">
              <div class="col-label">所属部门</div>
              <div class="col-before">{{ transfer.originalDepartmentName || '-' }}</div>
              <div class="col-after highlight">{{ transfer.newDepartmentName || '-' }}</div>
            </div>

            <div class="comparison-row">
              <div class="col-label">岗位</div>
              <div class="col-before">{{ transfer.originalPositionName || '-' }}</div>
              <div class="col-after highlight">{{ transfer.newPositionName || '-' }}</div>
            </div>

            <div class="comparison-row">
              <div class="col-label">职级</div>
              <div class="col-before">{{ transfer.originalGradeName || '-' }}</div>
              <div class="col-after highlight">{{ transfer.newGradeName || '-' }}</div>
            </div>

            <div class="comparison-row">
              <div class="col-label">职务</div>
              <div class="col-before">{{ transfer.originalJobTitle || '-' }}</div>
              <div class="col-after highlight">{{ transfer.newJobTitle || '-' }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 审批信息卡片 -->
      <div class="detail-card">
        <div class="card-header">
          <i class="el-icon-s-check card-icon"></i>
          <span class="card-title">审批信息</span>
        </div>
        <div class="card-body">
          <el-row :gutter="40">
            <el-col :span="12">
              <div class="info-item">
                <span class="info-label">审批人</span>
                <span class="info-value">{{ transfer.approverName || '待审批' }}</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="info-item">
                <span class="info-label">创建时间</span>
                <span class="info-value">{{ transfer.createTime || '-' }}</span>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getTransferById } from '@/api/transfer'

export default {
  name: 'TransferDetail',
  data() {
    return {
      transferId: null,
      transfer: {
        id: null,
        employeeId: null,
        employeeName: '',
        employeeNo: '',
        phone: '',
        transferType: '',
        transferTypeName: '',
        transferReason: '',
        originalDepartmentId: null,
        originalDepartmentName: '',
        originalPositionId: null,
        originalPositionName: '',
        originalGradeId: null,
        originalGradeName: '',
        originalJobTitle: '',
        originalCompanyId: null,
        originalCompanyName: '',
        newDepartmentId: null,
        newDepartmentName: '',
        newPositionId: null,
        newPositionName: '',
        newGradeId: null,
        newGradeName: '',
        newJobTitle: '',
        newCompanyId: null,
        newCompanyName: '',
        effectiveDate: '',
        approverId: null,
        approverName: '',
        createTime: ''
      }
    }
  },
  created() {
    this.transferId = this.$route.params.id
    this.loadTransferDetail()
  },
  methods: {
    async loadTransferDetail() {
      try {
        const res = await getTransferById(this.transferId)
        if (res.code === 1 && res.data) {
          this.transfer = res.data
        } else {
          this.$message.error('加载变动记录详情失败')
        }
      } catch (error) {
        console.error('加载变动记录详情失败:', error)
        this.$message.error('加载变动记录详情失败')
      }
    },

    handleBack() {
      this.$router.go(-1)
    },

    handlePrint() {
      window.print()
    },

    getTransferTypeName(type) {
      const typeMap = {
        'TRANSFER': '调岗',
        'PROMOTION': '晋升',
        'DEMOTION': '降级',
        'CONFIRM': '转正'
      }
      return typeMap[type] || type
    },

    getTransferTypeTag(type) {
      const tagMap = {
        'TRANSFER': 'info',
        'PROMOTION': 'success',
        'DEMOTION': 'warning',
        'CONFIRM': ''
      }
      return tagMap[type] || 'info'
    },

    getTransferIcon(type) {
      const iconMap = {
        'TRANSFER': 'el-icon-s-operation',
        'PROMOTION': 'el-icon-top',
        'DEMOTION': 'el-icon-bottom',
        'CONFIRM': 'el-icon-circle-check'
      }
      return iconMap[type] || 'el-icon-document'
    }
  }
}
</script>

<style lang="scss" scoped>
.transfer-detail-container {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 84px);
}

.back-button-bar {
  margin-bottom: 20px;
}

.transfer-header {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;

  .header-left {
    display: flex;
    align-items: center;
    gap: 20px;

    .header-icon {
      width: 64px;
      height: 64px;
      border-radius: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;

      i {
        font-size: 32px;
        color: #fff;
      }
    }

    .header-info {
      .header-title {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 12px;

        .title {
          font-size: 24px;
          font-weight: 600;
          color: #303133;
        }

        .type-tag {
          font-size: 14px;
        }
      }

      .header-meta {
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 14px;
        color: #606266;

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .meta-divider {
          color: #dcdfe6;
        }
      }
    }
  }
}

.detail-content {
  .detail-card {
    background: #fff;
    border-radius: 12px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);

    .card-header {
      padding: 20px 24px;
      border-bottom: 1px solid #e8eaed;
      display: flex;
      align-items: center;
      gap: 10px;

      .card-icon {
        font-size: 20px;
        color: #409EFF;
      }

      .card-title {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }
    }

    .card-body {
      padding: 24px;
    }
  }

  .info-item {
    display: flex;
    align-items: flex-start;
    margin-bottom: 20px;

    &:last-child {
      margin-bottom: 0;
    }

    .info-label {
      min-width: 120px;
      font-size: 14px;
      color: #909399;
    }

    .info-value {
      flex: 1;
      font-size: 14px;
      color: #303133;
      font-weight: 500;
    }
  }

  .comparison-card {
    .comparison-table {
      border: 1px solid #e8eaed;
      border-radius: 8px;
      overflow: hidden;

      .comparison-header {
        display: flex;
        background: #f5f7fa;
        border-bottom: 1px solid #e8eaed;

        .col-label {
          flex: 1;
          padding: 14px 20px;
          font-size: 14px;
          font-weight: 600;
          color: #303133;
        }

        .col-before,
        .col-after {
          flex: 1;
          padding: 14px 20px;
          font-size: 14px;
          font-weight: 600;
          color: #303133;
          text-align: center;
        }

        .col-before {
          border-right: 1px solid #e8eaed;
        }
      }

      .comparison-row {
        display: flex;
        border-bottom: 1px solid #e8eaed;

        &:last-child {
          border-bottom: none;
        }

        .col-label {
          flex: 1;
          padding: 14px 20px;
          font-size: 14px;
          color: #606266;
          background: #fafafa;
          display: flex;
          align-items: center;
        }

        .col-before,
        .col-after {
          flex: 1;
          padding: 14px 20px;
          font-size: 14px;
          color: #303133;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .col-before {
          border-right: 1px solid #e8eaed;
          background: #fff;
        }

        .col-after {
          background: #fff;

          &.highlight {
            color: #409EFF;
            font-weight: 600;
          }
        }
      }
    }
  }
}

@media print {
  .back-button-bar,
  .header-right {
    display: none;
  }

  .transfer-detail-container {
    background: #fff;
    padding: 0;
  }

  .detail-card {
    box-shadow: none;
    border: 1px solid #e8eaed;
  }
}
</style>
