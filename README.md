# 像素风贪吃蛇游戏

一个使用HTML5 Canvas和JavaScript制作的经典像素风贪吃蛇游戏。

## 功能特性

🐍 **经典游戏玩法**
- 控制蛇移动收集食物
- 避免撞墙和咬到自己
- 随着得分增加，游戏速度会逐渐提升

🎮 **游戏控制**
- 方向键或WASD键控制蛇的移动方向
- 空格键暂停/继续游戏
- 点击按钮进行游戏控制

🎨 **像素风设计**
- 复古像素艺术风格
- 霓虹绿色主题配色
- 流畅的动画效果和视觉反馈
- 响应式设计，支持移动设备

🔊 **音效系统**
- 吃食物时的音效
- 游戏结束音效
- 使用Web Audio API生成复古音效

📊 **游戏功能**
- 实时得分显示
- 最高分记录（本地存储）
- 游戏暂停/继续
- 游戏结束重启

## 如何运行

### 方法一：直接打开文件
如果你的浏览器支持，可以直接双击 `index.html` 文件在浏览器中打开。

### 方法二：使用本地服务器（推荐）
为了获得最佳体验和避免CORS问题，建议使用本地服务器：

#### 使用Python（如果已安装）
```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

#### 使用Node.js（如果已安装）
```bash
# 安装http-server
npm install -g http-server

# 运行服务器
http-server -p 8080 -c-1
```

#### 使用Live Server（VSCode扩展）
如果使用VSCode，可以安装Live Server扩展，右键点击index.html选择"Open with Live Server"。

然后在浏览器中访问：`http://localhost:8080`

## 游戏规则

1. **目标**：控制蛇移动，收集橙色的食物方块
2. **移动**：蛇会持续向当前方向移动
3. **得分**：每收集一个食物获得10分
4. **死亡条件**：
   - 撞到边界墙壁
   - 咬到自己的身体
5. **速度提升**：随着得分增加，蛇的移动速度会逐渐加快

## 技术实现

- **HTML5 Canvas**：游戏渲染引擎
- **JavaScript ES6+**：游戏逻辑和类结构
- **CSS3**：像素风UI设计和动画效果
- **Web Audio API**：音效系统
- **LocalStorage**：最高分数据持久化

## 文件结构

```
├── index.html      # 游戏主页面
├── style.css       # 样式文件
├── game.js         # 游戏逻辑
└── README.md       # 说明文档
```

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

建议使用现代浏览器以获得最佳游戏体验。

## 开发说明

游戏采用面向对象设计，主要包含以下类：

- `SnakeGame`：主游戏类，处理游戏逻辑、渲染和状态管理
- `SoundManager`：音效管理类，使用Web Audio API生成音效

游戏使用requestAnimationFrame实现平滑的动画循环，确保在不同设备上都有良好的性能表现。

享受游戏吧！🎮