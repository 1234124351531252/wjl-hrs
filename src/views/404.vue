<template>
  <div class="wscn-http404-container">
    <div class="wscn-http404">
      <div class="pic-404">
        <p class="pic-404__title">404</p>
      </div>
      <div class="bullshit">
        <p class="bullshit__subtitle">页面不存在</p>
        <p class="bullshit__info">抱歉，您访问的页面不存在</p>
        <router-link to="/" class="bullshit__return-home">返回首页</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Page404'
}
</script>

<style lang="scss" scoped>
.wscn-http404-container {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.wscn-http404 {
  display: flex;
  align-items: center;
  
  .pic-404 {
    width: 500px;
    text-align: center;
    
    &__title {
      font-size: 120px;
      font-weight: bold;
      color: #409EFF;
    }
  }
  
  .bullshit {
    margin-left: 50px;
    
    &__subtitle {
      font-size: 32px;
      font-weight: bold;
      color: #303133;
    }
    
    &__info {
      font-size: 16px;
      color: #909399;
      margin: 20px 0;
    }
    
    &__return-home {
      display: inline-block;
      padding: 10px 20px;
      background: #409EFF;
      color: #fff;
      border-radius: 4px;
      text-decoration: none;
      
      &:hover {
        background: #66b1ff;
      }
    }
  }
}
</style>
