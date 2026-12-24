# Ushin · 专属圣诞树

Ushin 的专属 3D 互动圣诞树贺卡。

## 访问

部署后：<https://ushinxyc.github.io/christmas-tree/>

## 这一版改了什么

- 页面标题与右下角署名改为 **Ushin**。
- 主标题下的小字改为「Ushin 的专属圣诞树 · 点亮冬日心愿」。
- 原本悬浮在树周围的 8 张 `CHRISTMAS 01–08` 占位卡，换成了 8 张个人照片。
- 圣诞树主体全部自托管在本仓库的 `tree/` 目录中，不再依赖他人的 iframe 地址。
- 保留了原版的金色粒子、飘雪、礼物盒、彩球、音乐、倒计时、手势控制与「回忆相册」。

照片是为树梢相框重新处理的 1024×1024 方形 JPEG：完整保留原图不裁切，用原图自身的虚化背景补成方形，并去除了 EXIF 信息。

## 目录结构

- `index.html`：外层全屏页面、署名水印、iframe。
- `tree/`：圣诞树主体。
  - `assets/`：构建后的 3D 场景脚本与样式。
  - `audio/`：默认背景音乐 *Christmas by Ikson*。
  - `mediapipe/`：手势识别模型与资源。
  - `photos/01.jpg` – `08.jpg`：默认悬浮相框照片。
- `.nojekyll`：让 GitHub Pages 原样发布静态文件。

## 自己再改

- 换署名：修改外层 `index.html` 里的 `<title>` 与 `ushin-watermark` 文本。
- 换照片：替换 `tree/photos/01.jpg` – `08.jpg` 即可，文件名保持不变。
- 换默认音乐：替换 `tree/audio/christmas-by-ikson.mp3`（或同时修改脚本中的曲目名）。
- 打开页面后点右上角齿轮，可以调粒子数量、颜色、礼物盒和彩球数量、展示模式，也可上传临时本地音乐；左上角「回忆相册」可以再上传自己浏览器里的照片。

## 致谢与来源

- 3D 圣诞树原作者：[nobody-r/christmas-tree](https://github.com/nobody-r/christmas-tree)
- 外层页面来源：[AIGCKAI/aigc-kai-tree](https://github.com/AIGCKAI/aigc-kai-tree)
- 默认音乐：*Christmas by Ikson*

原始仓库未声明开源许可证；本仓库仅作为个人纪念页面使用，公开传播或商用前请先取得原作者授权。页面中的个人照片属于 Ushin，请勿另行转载或使用。
