<template>
  <view class="tabbar-icon" :class="{ active: isActive }">
    <text class="icon-text">{{ iconText }}</text>
  </view>
</template>

<script setup>
defineProps({
  iconText: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: false
  }
})
</script>

<style lang="scss" scoped>
.tabbar-icon {
  font-size: 22px;
  color: #7A7E83;
  transition: all 0.3s;

  &.active {
    color: #42A5F5;
  }
}

.icon-text {
  display: block;
  line-height: 1;
}
</style>
