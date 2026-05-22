# 嘆嘆手作糖水铺｜探店打卡中心

## 独立部署版（纯静态站点）

### 功能
- 小红书打卡：自动复制随机文案 + 可选择店铺图片
- 抖音打卡：引导页 + 门店二维码扫码
- 大众点评打卡：复制店名快速发布
- 推荐文案随机生成（30+ 条文案池）
- 上传截图领取好礼

### 部署方式

#### Vercel 部署（推荐）
1. 将本项目上传到 GitHub
2. 在 Vercel 中导入该仓库
3. Framework Preset 选择 "Other"
4. 输出目录设为根目录（.）
5. 无需构建命令

#### 其他静态托管
直接将所有文件上传到任意静态文件服务器即可

### 微信内访问
如需在微信内打开，请：
1. 使用已备案域名
2. 将域名提交微信解封申请
3. 在根目录放置微信域名验证文件

### 文件结构
```
├── index.html     # 主页面
├── style.css      # 样式表
├── script.js      # 交互逻辑
├── assets/        # 图片素材
│   ├── dessert-opt.jpg
│   ├── storefront-opt.jpg
│   ├── interior-opt.jpg
│   ├── douyin-qrcode.jpg
│   └── ...
├── package.json
├── vercel.json
└── README.md
```

### 自定义配置
- 替换 `assets/douyin-qrcode.jpg` 为真实抖音门店二维码
- 添加 `assets/xhs-1.jpg` ~ `assets/xhs-4.jpg` 为小红书图片素材
- 修改 `script.js` 中的 `COPY_POOL` 可自定义文案池
