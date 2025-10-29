#!/usr/bin/env python3
"""
生成 TabBar 图标
"""

from PIL import Image, ImageDraw
import os

# 颜色定义
NORMAL_COLOR = '#7A7E83'
ACTIVE_COLOR = '#42A5F5'

# 图标尺寸
SIZE = 81
HALF = SIZE // 2

# 输出目录
OUTPUT_DIR = 'src/static/tabbar'

def draw_home(draw, color):
    """绘制首页图标（房子）"""
    # 屋顶
    draw.polygon([(HALF, 20), (15, 40), (65, 40)], fill=color)
    # 房子主体
    draw.rectangle([20, 38, 60, 68], fill=color)
    # 门
    draw.rectangle([32, 50, 48, 68], fill='white')

def draw_analysis(draw, color):
    """绘制分析图标（柱状图）"""
    # 三个柱子
    draw.rectangle([18, 45, 30, 68], fill=color)
    draw.rectangle([34, 30, 46, 68], fill=color)
    draw.rectangle([50, 38, 62, 68], fill=color)

def draw_tools(draw, color):
    """绘制工具图标（齿轮）"""
    # 外圈
    draw.ellipse([20, 20, 60, 60], fill=color)
    # 中心圆（白色）
    draw.ellipse([30, 30, 50, 50], fill='white')
    # 齿（四个方向）
    draw.rectangle([38, 15, 42, 25], fill=color)
    draw.rectangle([38, 55, 42, 65], fill=color)
    draw.rectangle([15, 38, 25, 42], fill=color)
    draw.rectangle([55, 38, 65, 42], fill=color)

def draw_history(draw, color):
    """绘制记录图标（列表）"""
    # 三条横线
    draw.rectangle([20, 25, 60, 28], fill=color)
    draw.rectangle([20, 38, 60, 41], fill=color)
    draw.rectangle([20, 51, 60, 54], fill=color)
    # 圆点
    draw.ellipse([12, 23, 18, 29], fill=color)
    draw.ellipse([12, 36, 18, 42], fill=color)
    draw.ellipse([12, 49, 18, 55], fill=color)

def create_icon(name, draw_func, color):
    """创建单个图标"""
    # 创建透明背景图片
    img = Image.new('RGBA', (SIZE, SIZE), (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)

    # 绘制图标
    draw_func(draw, color)

    return img

def main():
    """生成所有图标"""
    # 确保输出目录存在
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    icons = [
        ('home', draw_home),
        ('analysis', draw_analysis),
        ('tools', draw_tools),
        ('history', draw_history)
    ]

    for name, draw_func in icons:
        # 生成普通版本（灰色）
        icon_normal = create_icon(name, draw_func, NORMAL_COLOR)
        icon_normal.save(f'{OUTPUT_DIR}/{name}.png')
        print(f'✓ 生成 {name}.png')

        # 生成激活版本（蓝色）
        icon_active = create_icon(name, draw_func, ACTIVE_COLOR)
        icon_active.save(f'{OUTPUT_DIR}/{name}-active.png')
        print(f'✓ 生成 {name}-active.png')

    print(f'\n🎉 所有图标已生成到 {OUTPUT_DIR}/ 目录！')

if __name__ == '__main__':
    main()
