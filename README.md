# OC 剧情卡盲盒 · OC Blind Box

一个可在手机端使用的 OC 双人剧情卡 H5：选择故事氛围、填写两位原创角色资料、设定双人关系，并拆出一张专属故事卡，支持保存 PNG 与分享链接。

## 体验地址

在线分享链接：https://oc-pair-settings.app-tencent.workbuddy.host/?sharecode=UEY3RTI7NY

## 页面

- `index.html` —— 完整版（故事偏好 → 主角一 → 主角二 → 关系设定 → 生成故事卡 → 结果页，可保存/分享）
- `html2.html` —— 精简版（仅四步设定，不生成故事卡）

## 本地运行

纯静态页面，无需构建。在项目目录启动一个静态服务即可：

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

然后浏览器打开 http://127.0.0.1:8765/index.html

## 技术说明

- 前端由剧情素材组合生成故事，不调用 AI 服务。
- 分享链接通过 URL 片段保存设定，打开同一链接即可还原同一张故事卡。
- 头像、插画等素材保存在 `assets/` 目录。
