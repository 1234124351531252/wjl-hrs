<template>
  <div class="login-container">
    <div class="login-box">
      <!-- 左侧图片区域 -->
      <div class="login-left">
        <div class="left-content">
          <div class="illustration">
            <img src="@/assets/login-image.svg" alt="人力资源管理" class="login-illustration" />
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

      <!-- 右侧登录表单区域 -->
      <div class="login-right">
        <div class="right-content">
          <div class="login-header">
            <h2 class="login-title">登录帐户</h2>
          </div>

          <el-form
            ref="loginForm"
            :model="loginForm"
            :rules="loginRules"
            class="login-form"
            size="medium"
          >
            <el-form-item prop="username">
              <div class="form-label">
                <span class="required">*</span> 用户名
              </div>
              <el-input
                v-model="loginForm.username"
                placeholder="请输入您的用户名"
                prefix-icon="el-icon-user"
                clearable
                @keyup.enter.native="handleLogin"
              />
            </el-form-item>

            <el-form-item prop="password">
              <div class="form-label">
                <span class="required">*</span> 密码
              </div>
              <el-input
                v-model="loginForm.password"
                type="password"
                placeholder="请输入您的密码"
                prefix-icon="el-icon-lock"
                show-password
                clearable
                @keyup.enter.native="handleLogin"
              />
            </el-form-item>

            <el-form-item>
              <div class="form-options">
                <el-checkbox v-model="loginForm.remember">记住账号</el-checkbox>
                <el-link type="primary" :underline="false">忘记密码？</el-link>
              </div>
            </el-form-item>

            <el-form-item>
              <el-button
                type="primary"
                class="login-btn"
                :loading="loading"
                @click="handleLogin"
                size="medium"
              >
                {{ loading ? '登录中...' : '登 录' }}
              </el-button>
            </el-form-item>



          </el-form>

          <div class="login-footer">
            <span>没有账号？</span>
            <el-link type="primary" :underline="false" @click="goToRegister">立即注册</el-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Form, Input, Button, Checkbox, Link } from "element-ui";
import { login } from "@/api/admin";
import { setToken, setUserInfo } from "@/utils/cookies";

export default {
  name: "Login",
  components: {
    ElForm: Form,
    ElFormItem: Form.Item,
    ElInput: Input,
    ElButton: Button,
    ElCheckbox: Checkbox,
    ElLink: Link
  },
  data() {
    return {
      loginForm: {
        username: "",
        password: "",
        remember: false
      },
      loginRules: {
        username: [
          { required: true, message: "请输入用户名", trigger: "blur" },
          { min: 3, max: 20, message: "用户名长度在 3 到 20 个字符", trigger: "blur" }
        ],
        password: [
          { required: true, message: "请输入密码", trigger: "blur" },
          { min: 6, max: 20, message: "密码长度在 6 到 20 个字符", trigger: "blur" }
        ]
      },
      loading: false
    };
  },
  mounted() {
    // 检查是否有记住的账号
    const rememberedUser = localStorage.getItem("rememberedUser");
    if (rememberedUser) {
      const userData = JSON.parse(rememberedUser);
      this.loginForm.username = userData.username;
      this.loginForm.remember = true;
    }
  },
  methods: {
    async handleLogin() {
      try {
        await this.$refs.loginForm.validate();
        this.loading = true;
        const loginData = {
          username: this.loginForm.username,
          password: this.loginForm.password
        };
        const response = await login(loginData);
        if (response.code === 1) {
          const { token, id, username, name, avatar, permissions } = response.data;
          // 保存 token
          setToken(token);
          // 保存用户信息（包括权限）
          setUserInfo({
            id,
            username,
            name,
            avatar,
            permissions: permissions || []
          });
          //如果记住账号，保存到 localStorage
          if (this.loginForm.remember) {
            localStorage.setItem(
              "rememberedUser",
              JSON.stringify({ username: this.loginForm.username })
            );
          } else {
            localStorage.removeItem("rememberedUser");
          }
          this.$message.success("登录成功");
          // 跳转到首页
          this.$router.push({ path: "/" });
        } else {
          this.$message.error(response.msg || "登录失败");
        }
      } catch (error) {
        if (error.response && error.response.data) {
          this.$message.error(error.response.data.msg || "登录失败，请检查用户名和密码");
        } else if (error.message) {
          console.log(error);
        }
      } finally {
        this.loading = false;
      }
    },
    goToRegister() {
      this.$router.push({ path: "/register" });
    }
  }
};
</script>

<style lang="scss" scoped>
.login-container {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%);
  overflow: hidden;
}

.login-box {
  width: 1200px;
  height: 700px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  display: flex;
  overflow: hidden;
}

.login-left {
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

.login-illustration {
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

.login-right {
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

.login-header {
  text-align: center;
  margin-bottom: 40px;

  .login-icon {
    font-size: 40px;
    color: #909399;
    margin-bottom: 15px;
    display: block;
  }

  .login-title {
    font-size: 24px;
    font-weight: bold;
    color: #303133;
    margin: 0;
  }
}

.login-form {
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
    margin-bottom: 24px;
    margin-top: 24px;
  }

  .el-input__inner {
    height: 45px;
    line-height: 45px;
    border-radius: 8px;
    border: 1px solid #dcdfe6;
    transition: all 0.3s;

    &:focus {
      border-color: #409EFF;
      box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
    }
  }

  .form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-top: 10px;
  }

  .login-btn {
    width: 100%;
    height: 45px;
    font-size: 16px;
    font-weight: bold;
    border-radius: 8px;
    background: #00C853;
    border: none;
    transition: all 0.3s;
    margin-top: 10px;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }

    &:active {
      transform: translateY(0);
    }
  }

  .divider {
    text-align: center;
    position: relative;
    margin: 20px 0;

    &::before,
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      width: 45%;
      height: 1px;
      background: #dcdfe6;
    }

    &::before {
      left: 0;
    }

    &::after {
      right: 0;
    }

    span {
      background: #fff;
      padding: 0 10px;
      color: #909399;
      font-size: 14px;
      position: relative;
    }
  }

  .other-login {
    display: flex;
    justify-content: space-between;
    gap: 15px;

    .other-btn {
      flex: 1;
      height: 45px;
      border: 1px solid #dcdfe6;
      border-radius: 8px;
      color: #606266;
      transition: all 0.3s;

      &:hover {
        border-color: #409EFF;
        color: #409EFF;
        background: #f5f7fa;
      }

      .wechat-icon {
        color: #07c160;
        margin-right: 5px;
      }
    }
  }

  .footer-links {
    text-align: center;
    font-size: 14px;
    color: #909399;

    span {
      margin-right: 5px;
    }
  }
}

.login-footer {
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
  .login-box {
    width: 90%;
    height: auto;
    min-height: 600px;
  }

  .login-left {
    display: none;
  }

  .login-right {
    width: 100%;
    padding: 40px;
  }
}
</style>
