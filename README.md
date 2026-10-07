# 未读 · UNREAD

一个以数字遗产与家庭牵挂为主题的网页 ARG。当前修改版位于 `1.0/`，包含两条 MiniMax 生成语音和十张 AI 生成真实感家庭照片。

## 本地运行

```sh
python3 -m http.server 8000 --directory 1.0
```

游戏：`http://localhost:8000/`；素材审阅：`http://localhost:8000/media-review.html`。

## Netlify 发布

连接此仓库后，Netlify 自动读取 `netlify.toml`：构建命令 `node tools/build-site.mjs`，发布目录 `dist`。无需安装项目依赖。

构建仅复制 HTML、CSS、JavaScript、照片和音频。本地密钥、原版备份、生成脚本、开发配置和生成记录不会发布到网站。

## 隐私与素材

游戏资料保存在玩家浏览器的 localStorage。运行时仅城市天气查询需要外部网络。照片与音频全部随站点部署，不在玩家访问时调用生成 API。

详细剧情、修改说明和语音参数参见 [1.0/README.md](1.0/README.md)。照片提示词记录在 `1.0/assets/photos/prompts.json`；生成素材为虚构剧情用途。
