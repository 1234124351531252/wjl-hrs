<template>
  <div class="register-container">
    <div class="register-box">
      <!-- 左侧图片区域 -->
      <div class="register-left">
        <div class="left-content">
          <div class="illustration">
            <img src="@/assets/login-image.svg" alt="人力资源管理" class="register-illustration" />
          </div>
          <div class="left-text">
            <div class="system-name">
              <i class="el-icon-user-solid"></i> 人力资源管理
            </div>
            <h1 class="main-title">助力企业精准管理人力，提升效率，优化团队协作。</h1>
            <p class="sub-title">高效人力管理平台</p>
          </div>
        </div>
      </div>

      <!-- 右侧注册表单区域 -->
      <div class="register-right">
        <div class="right-content">
          <div class="register-header">
            <h2 class="register-title">免费注册</h2>
          </div>

          <el-form
            ref="registerForm"
            :model="registerForm"
            :rules="registerRules"
            class="register-form"
            size="medium"
          >
            <el-form-item prop="phone">
              <div class="form-label">
                <span class="required">*</span> 手机号
              </div>
              <el-input
                v-model="registerForm.phone"
                placeholder="请输入手机号"
                prefix-icon="el-icon-mobile-phone"
                clearable
              />
            </el-form-item>

            <el-form-item prop="code">
              <div class="form-label">
                <span class="required">*</span> 验证码
              </div>
              <div class="code-input-wrapper">
                <el-input
                  v-model="registerForm.code"
                  placeholder="请输入验证码"
                  prefix-icon="el-icon-key"
                  clearable
                />
                <el-button 
                  type="primary" 
                  class="get-code-btn"
                  :disabled="countdown > 0"
                  @click="getCode"
                >
                  {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
                </el-button>
              </div>
            </el-form-item>

            <el-form-item prop="password">
              <div class="form-label">
                <span class="required">*</span> 设置密码
              </div>
              <el-input
                v-model="registerForm.password"
                type="password"
                placeholder="6-16位字符，包含字母和数字"
                prefix-icon="el-icon-lock"
                show-password
                clearable
              />
            </el-form-item>

            <el-form-item prop="confirmPassword">
              <div class="form-label">
                <span class="required">*</span> 确认密码
              </div>
              <el-input
                v-model="registerForm.confirmPassword"
                type="password"
                placeholder="请再次输入密码"
                prefix-icon="el-icon-lock"
                show-password
                clearable
              />
            </el-form-item>



            <el-form-item>
              <el-button
                type="primary"
                class="register-btn"
                :loading="loading"
                @click="handleRegister"
                size="medium"
              >
                {{ loading ? '注册中...' : '注册账号' }}
              </el-button>
            </el-form-item>
          </el-form>

          <div class="register-footer">
            <span>已有账号？</span>
            <el-link type="primary" :underline="false" @click="goToLogin">马上登录</el-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Form, Input, Button, Checkbox, Link } from "element-ui";
import { sendCaptcha, verifyCaptcha, register } from "@/api/captcha";

export default {
  name: "Register",
  components: {
    ElForm: Form,
    ElFormItem: Form.Item,
    ElInput: Input,
    ElButton: Button,
    ElCheckbox: Checkbox,
    ElLink: Link
  },
  data() {
    // 自定义验证规则
    const validatePhone = (rule, value, callback) => {
      const phoneReg = /^1[3-9]\d{9}$/;
      if (!value) {
        callback(new Error("请输入手机号"));
      } else if (!phoneReg.test(value)) {
        callback(new Error("请输入正确的手机号"));
      } else {
        callback();
      }
    };

    const validatePassword = (rule, value, callback) => {
      const passwordReg = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,16}$/;
      if (!value) {
        callback(new Error("请设置密码"));
      } else if (!passwordReg.test(value)) {
        callback(new Error("密码应为6-16位字符，包含字母和数字"));
      } else {
        callback();
      }
    };

    const validateConfirmPassword = (rule, value, callback) => {
      if (!value) {
        callback(new Error("请确认密码"));
      } else if (value !== this.registerForm.password) {
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    };

    const validateAgreement = (rule, value, callback) => {
      if (!value) {
        callback(new Error("请阅读并同意服务协议和隐私政策"));
      } else {
        callback();
      }
    };

    return {
      registerForm: {
        phone: "",
        code: "",
        password: "",
        confirmPassword: "",
        agreement: false
      },
      registerRules: {
        phone: [
          { required: true, validator: validatePhone, trigger: "blur" }
        ],
        code: [
          { required: true, message: "请输入验证码", trigger: "blur" },
          { min: 4, max: 6, message: "验证码长度在 4 到 6 个字符", trigger: "blur" }
        ],
        password: [
          { required: true, validator: validatePassword, trigger: "blur" }
        ],
        confirmPassword: [
          { required: true, validator: validateConfirmPassword, trigger: "blur" }
        ],
        agreement: [
          { required: true, validator: validateAgreement, trigger: "change" }
        ]
      },
      loading: false,
      countdown: 0,
      timer: null
    };
  },
  beforeDestroy() {
    // 清除定时器
    if (this.timer) {
      clearInterval(this.timer);
    }
  },
  methods: {
    getCode() {
      if (!this.registerForm.phone) {
        this.$message.warning("请先输入手机号");
        return;
      }
      
      const phoneReg = /^1[3-9]\d{9}$/;
      if (!phoneReg.test(this.registerForm.phone)) {
        this.$message.warning("请输入正确的手机号");
        return;
      }

      // 调用后端API发送验证码
      sendCaptcha({ phone: this.registerForm.phone })
        .then(response => {
          if (response.code === 1) {
            this.$message.success(response.msg || "验证码已发送");
            // 开始倒计时
            this.countdown = 60;
            this.timer = setInterval(() => {
              this.countdown--;
              if (this.countdown <= 0) {
                clearInterval(this.timer);
                this.timer = null;
              }
            }, 1000);
          } else {
            this.$message.error(response.msg || "验证码发送失败");
          }
        })
        .catch(error => {
          console.error('发送验证码失败:', error);
          this.$message.error(error.message || "验证码发送失败");
        });
    },

    async handleRegister() {
      try {
        await this.$refs.registerForm.validate();
        this.loading = true;
        
        const registerData = {
          phone: this.registerForm.phone,
          password: this.registerForm.password,
          captcha: this.registerForm.code
        };
        
        // 直接调用注册API（后端会验证验证码）
        const response = await register(registerData);
        if (response.code === 1) {
          this.$message.success("注册成功");
          this.$router.push({ path: "/login" });
        } else {
          this.$message.error(response.msg || "注册失败");
        }
        
      } catch (error) {
        if (error.message) {
          console.log(error);
          this.$message.error(error.message || "注册失败");
        }
      } finally {
        this.loading = false;
      }
    },

    goToLogin() {
      this.$router.push({ path: "/login" });
    }
  }
};
</script>

<style lang="scss" scoped>
.register-container {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%);
  overflow: hidden;
}

.register-box {
  width: 1200px;
  height: 700px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  display: flex;
  overflow: hidden;
}

.register-left {
  width: 50%;
  background-image: linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  position: relative;
}

.left-content {
  width: 100%;
  text-align: center;
  color: #fff;
}

.illustration {
  margin-bottom: 40px;
}

.register-illustration {
  width: 100%;
  max-width: 400px;
  height: auto;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3));
}

.left-text {
  .system-name {
    font-size: 18px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .main-title {
    font-size: 32px;
    font-weight: bold;
    line-height: 1.4;
    margin-bottom: 15px;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  }

  .sub-title {
    font-size: 16px;
    opacity: 0.9;
  }
}

.register-right {
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
  background: #fff;
}

.right-content {
  width: 100%;
  max-width: 400px;
}

.register-header {
  text-align: center;
  margin-bottom: 30px;

  .register-title {
    font-size: 24px;
    font-weight: bold;
    margin: 0;
    position: relative;
    display: inline-block;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 40px;
      height: 3px;

      border-radius: 2px;
    }
  }
}

.register-form {
  .form-label {
    font-size: 14px;
    color: #606266;
    margin-bottom: 8px;
    margin-top: 16px;
    
    .required {
      color: #f56c6c;
      margin-right: 4px;
    }
  }

  .el-form-item {
    margin-bottom: 20px;
    margin-top: 20px;
  }

  .el-input__inner {
    height: 45px;
    line-height: 45px;
    border-radius: 8px;
    border: 1px solid #dcdfe6;
    transition: all 0.3s;

    &:focus {
      border-color: #00C853;
      box-shadow: 0 0 0 2px rgba(0, 200, 83, 0.2);
    }
  }

  .code-input-wrapper {
    display: flex;
    gap: 10px;
    
    .el-input {
      flex: 1;
    }
    
    .get-code-btn {
      height: 45px;
      padding: 0 20px;
      border-radius: 8px;
      background: #fff;
      border: 1px solid #00C853;
      color: #00C853;
      transition: all 0.3s;
      
      &:hover:not(:disabled) {
        background: #00C853;
        color: #fff;
      }
      
      &:disabled {
        border-color: #dcdfe6;
        color: #c0c4cc;
        background: #f5f7fa;
      }
    }
  }

  .agreement-wrapper {
    display: flex;
    align-items: center;
    gap: 5px;
    
    .el-checkbox {
      margin-right: 0;
    }
    
    .el-link {
      margin: 0 2px;
    }
  }

  .register-btn {
    width: 100%;
    height: 45px;
    font-size: 16px;
    font-weight: bold;
    border-radius: 25px;
    background: #00C853;
    border: none;
    transition: all 0.3s;
    margin-top: 10px;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 200, 83, 0.4);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

.register-footer {
  text-align: center;
  margin-top: 30px;
  font-size: 14px;
  color: #000000;

  span {
    margin-right: 10px;
  }

  .el-link {
    margin: 0 5px;
  }
}

@media screen and (max-width: 1200px) {
  .register-box {
    width: 90%;
    height: auto;
    min-height: 600px;
  }

  .register-left {
    display: none;
  }

  .register-right {
    width: 100%;
    padding: 40px;
  }
}
</style>