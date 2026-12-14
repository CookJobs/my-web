/*
  这是网站的「内容数据文件」。
  你不需要手动改这个文件 —— 打开「更新内容.html」,在里面填好内容,
  点一下「生成并下载」按钮,把下载到的新文件覆盖掉本文件即可。

  下面这些是示例内容,请全部替换成你自己的。

  关于「小图 / 大图」:
  - 每张图可以填两个链接:thumb = 小图(列表里显示)、url = 大图(点开后放大)。
  - 如果只填一个链接,小图大图就用同一张,不影响使用。
  - 想省流量,就把图床生成的缩略图链接填到「小图」,原图链接填到「大图」。
*/
window.SITE_DATA = {
  /* ===== 1. 个人资料(头像卡 + 自动轮播图) ===== */
  profile: {
    name: "林小满",
    avatar: "",                 // 头像图片链接(图床),留空则显示文字头像
    signature: "慢慢生活,认真记录。",
    cover: "",                  // 头像卡顶部背景图链接(图床),可留空
    interests: ["旅行", "摄影", "看展", "手冲咖啡", "独立音乐", "画画"]
  },

  /* ===== 2. 自动轮播图(资料页,每 4 秒切换下一张;点图看大图) ===== */
  carousel: [
    { thumb: "https://picsum.photos/seed/car1/480/280", url: "https://picsum.photos/seed/car1/1200/700", caption: "山里的清晨" },
    { thumb: "https://picsum.photos/seed/car2/480/280", url: "https://picsum.photos/seed/car2/1200/700", caption: "海边的傍晚" },
    { thumb: "https://picsum.photos/seed/car3/480/280", url: "https://picsum.photos/seed/car3/1200/700", caption: "城市的夜色" }
  ],

  /* ===== 3. 照片墙(缩略图来自图床,点开放大原图) ===== */
  photos: [
    { thumb: "https://picsum.photos/seed/travel1/300/400", url: "https://picsum.photos/seed/travel1/900/1200", caption: "山里的清晨" },
    { thumb: "https://picsum.photos/seed/coffee1/300/300", url: "https://picsum.photos/seed/coffee1/900/900", caption: "周末的咖啡" },
    { thumb: "https://picsum.photos/seed/city1/300/375", url: "https://picsum.photos/seed/city1/900/1125", caption: "城市一角" },
    { thumb: "https://picsum.photos/seed/flower1/300/300", url: "https://picsum.photos/seed/flower1/900/900", caption: "路边的花" },
    { thumb: "https://picsum.photos/seed/sea1/300/400", url: "https://picsum.photos/seed/sea1/900/1200", caption: "去看海" },
    { thumb: "https://picsum.photos/seed/book1/300/325", url: "https://picsum.photos/seed/book1/900/975", caption: "下午的书" }
  ],

  /* ===== 4. 朋友圈(文字 + 图床图片,无点赞留言) ===== */
  moments: [
    {
      time: "2024-06-08 18:20",
      text: "周末去了植物园,阳光刚好,风也温柔。带着相机走了两个小时,拍到几张很喜欢的照片。",
      images: [
        { thumb: "https://picsum.photos/seed/moment1a/200/200", url: "https://picsum.photos/seed/moment1a/900/900" },
        { thumb: "https://picsum.photos/seed/moment1b/200/200", url: "https://picsum.photos/seed/moment1b/900/900" },
        { thumb: "https://picsum.photos/seed/moment1c/200/200", url: "https://picsum.photos/seed/moment1c/900/900" }
      ]
    },
    {
      time: "2024-05-30 09:15",
      text: "新买的手冲壶到了,今天的咖啡格外香。生活里的小确幸,值得慢慢品味。",
      images: [{ thumb: "https://picsum.photos/seed/moment2/240/180", url: "https://picsum.photos/seed/moment2/1080/810" }]
    },
    {
      time: "2024-05-21 21:40",
      text: "看了一场很棒的展览。有些画,看第一眼就很喜欢;有些画,要站很久才慢慢懂。都是很好的体验。",
      images: []
    }
  ],

  /* ===== 5. 文章(cover = 点开后的大图,coverThumb = 列表缩略图) ===== */
  articles: [
    {
      title: "把日子过成喜欢的样子",
      date: "2024-06-01",
      cover: "https://picsum.photos/seed/art1/1200/700",
      coverThumb: "https://picsum.photos/seed/art1/400/240",
      summary: "关于慢下来、关于记录、关于如何在一成不变里找到属于自己的节奏。",
      content: "写在前面的话\n\n我们总在赶路,赶着上班,赶着回家,赶着成为别人期待的样子。可有的时候,慢一点,反而走得更远。\n\n我开始记录生活,是从一台旧相机开始的。每天下班后,我会绕一段远路回家,只为拍下天边那几分钟的晚霞。慢慢地,我发现那些曾经被忽略的细节,其实一直都在。\n\nhttps://picsum.photos/seed/art1a/1000/600\n\n一、留一点时间给自己\n\n忙碌不是生活的全部。给自己留一段什么都不做的时间,发发呆、喝杯茶、看看云,这些看似浪费的时刻,恰恰是生活最珍贵的部分。\n\n二、记录,是为了更好地记住\n\n照片和文字,都是和时间对话的方式。当我们回头翻看,那些模糊的记忆会重新变得清晰。\n\n三、不必和别人比较\n\n每个人的节奏都不一样。找到适合自己的步调,认真地过好每一天,就已经很好了。"
    },
    {
      title: "一个人的周末,也可以很丰盛",
      date: "2024-05-18",
      cover: "",
      coverThumb: "",
      summary: "独处不是孤独,而是一种和自己相处的能力。分享我喜欢的几个周末小仪式。",
      content: "独处是一门需要练习的功课。\n\n以前我总怕一个人待着,觉得那是孤单。后来慢慢发现,一个人也可以把日子过得热气腾腾。\n\n早上去逛逛菜市场,买一把新鲜的花;中午给自己做一顿简单的饭;下午泡一壶茶,读一本一直想读的书;傍晚戴上耳机去散步。\n\n![周末的窗边](https://picsum.photos/seed/art2a/1000/600)\n\n这些小事,拼凑出一个完整的、只属于自己的周末。\n\n愿你也能享受独处的时光。"
    }
  ],

  /* ===== 6. 更多(跳转到其他网站的链接:name=显示的名字, url=网址) ===== */
  links: [
    { name: "我的微博", url: "https://weibo.com", desc: "日常碎碎念" },
    { name: "小红书", url: "https://www.xiaohongshu.com", desc: "生活分享" },
    { name: "我的邮箱", url: "mailto:hello@example.com", desc: "给我写信" }
  ]
};
