#!/bin/bash

# 情绪追踪 APP - 鸿蒙编译脚本
# 使用系统 Node.js 进行编译，避免 HBuilderX 内置 Node 版本问题

echo "开始编译鸿蒙版本..."
echo "Node 版本: $(node --version)"
echo ""

# 清理之前的编译产物
if [ -d "dist/build/app-harmony" ]; then
  echo "清理旧的编译产物..."
  rm -rf dist/build/app-harmony
fi

# 开始编译
echo "正在编译..."
npm run build:app-harmony

# 检查编译结果
if [ $? -eq 0 ]; then
  echo ""
  echo "✅ 编译成功！"
  echo ""
  echo "编译产物位置："
  echo "  📁 dist/build/app-harmony"
  echo ""
  echo "后续步骤："
  echo "  1. 用 DevEco Studio 打开上述目录"
  echo "  2. 配置签名证书"
  echo "  3. 打包生成 .app 文件"
else
  echo ""
  echo "❌ 编译失败，请检查错误信息"
fi
