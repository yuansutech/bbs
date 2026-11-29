 // data.js
// 所有视频数据集中在这里，后期加视频只需往数组里加对象即可
// cover: 封面图片地址（网络图或本地路径）
// src:   视频文件地址（.mp4 / .webm 等，或在线地址）
// title: 标题
// channel: 频道/作者
// views: 播放量文字
// date: 发布时间文字
// duration: 时长显示

const VIDEO_DATA = [
  {
    id: 1,
    title: "免费 AI 对口型视频教程！只需一张图片和一首歌，本地部署轻松生成 AI 唱歌视频",
    channel: "零度解说",
    views: "12亿次观看",
    date: "2年前",
    duration: "5:24",
    cover: "https://www.freedidi.com/wp-content/uploads/2026/11/20261120085120_992830.webp",  // 封面地址
    src: "blogs/page001.html" // 视频链接（示例）
  },
  {
    id: 2,
    title: "DeepSeek-V4-Pro 最新越狱模型！99% 拒答率暴降至 5%，4B/9B 小模型也能本地运行！",
    channel: "零度解说",
    views: "189万次观看",
    date: "2年3个月前",
    duration: "08:21",
    cover: "https://www.freedidi.com/wp-content/uploads/2026/11/20261117103852_283262-2048x2048.webp",
    src: "blogs/page002.html"
  },
  {
    id: 3,
    title: "MiniMax H3-Image 正式开源！原生1600万像素，文生图+图片编辑二合一，免费本地部署，效果不错",
    channel: "零度解说",
    views: "233万次观看",
    date: "2年4个月前",
    duration: "22:05",
    cover: "https://www.freedidi.com/wp-content/uploads/2026/11/20261115094818_131268.webp",
    src: "blogs/page003.html"
  },
  {
    id: 6,
    title: "AD广告：Claude Fable 5.2正式发布！",
    channel: "Anthropic",
    views: "🔥14亿人观看过",
    date: "2月前",
    duration: "31:20",
    cover: "https://ts1.tc.mm.bing.net/th/id/OIF-C.dMUhdHk5fevWhotXI8BTEw?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    src: "https://space.bilibili.com/3690999140321293"
  },
  {
    id: 7,
    title: "AD广告：DeepSeek 隐私协议",
    channel: "DeepSeek",
    views: "🔥14亿人观看过",
    date: "2月前",
    duration: "31:20",
    cover: "https://img.xn--pssy23gqgbz2d718b.com/display/38/38eafaa3ef3594950ef70b2eb593baca03f06e01aa0fb110bec5d2d76809936d.webp",
    src: "blogs/deepseek-docs/首次调用 API _ DeepSeek API Docs.html"
  },
  {
    id: 8,
    title: "[Yuansu BBS Blog 作者 首发]我做出了我自己的Q版形象！",
    channel: "KeMao",
    views: "0人看过",
    date: "2026/11/29 18:22",
    duration: "20:10",
    cover: "blogs/333.png",
    src: "blogs/page004.html"
  }
];
