const sizeMap = {
  "头条": "1024x1024",
  "今日头条": "1024x1024",
  "小红书": "1024x1365",
  "百家号": "1500x1000",
  "知乎": "1500x1000",
  "公众号": "1880x800",
  "抖音": "1080x1920",
  "视频号": "1080x1920",
  "视频封面": "1920x1080",
  "朋友圈": "1080x1080"
};

const templateMap = {
  "赚钱": "Professional financial cover. Warm golden gradient background, stacks of gold coins and Chinese yuan bills artfully arranged, soft bokeh, clean top third space for title, editorial photography style, cinematic lighting, 8K detail, rich amber and gold color palette, National Geographic photography quality, premium financial magazine aesthetic",
  "副业": "Modern business opportunity cover. Split composition: warm orange-gold on right, cool blue on left, abstract upward arrows or growth chart, inspirational mood, professional business magazine aesthetic, clean typography space, cinematic lighting, 8K detail",
  "逆袭": "Dramatic transformation concept. Split composition: left side dark desaturated blue tones, right side warm golden sunlight breaking through clouds, a determined silhouette ascending, cinematic lighting, high contrast, inspirational mood, premium magazine cover quality",
  "干货": "Clean modern educational design. Minimalist composition with geometric shapes, soft blue and white gradient background, knowledge symbol floating, subtle shadow play, professional editorial design, modern magazine aesthetic, premium feel",
  "职场": "Professional corporate aesthetic. Deep navy blue background with subtle geometric pattern, soft golden accent lines, abstract professional silhouettes, clean sophisticated, Fortune magazine cover quality, cinematic lighting",
  "科技": "Futuristic tech aesthetic. Deep space blue to purple gradient, glowing neon circuit patterns in cyan and magenta, abstract neural network visualization, cyberpunk meets clean corporate, holographic light effects, Wired magazine cover quality, 8K detail",
  "生活": "Soft elegant lifestyle aesthetic. Warm pink-peach gradient with cream white overlay, dried flowers or botanical in soft focus, delicate gold foil accents, luxury lifestyle magazine quality, romantic soft lighting, dreamy atmosphere",
  "教育": "Academic excellence design. Deep royal blue background with subtle gold lines, graduation cap or book icon floating, clean geometric composition, Harvard Business Review aesthetic, premium educational feel, sophisticated lighting"
};

function matchTemplate(topic) {
  for (const [key, template] of Object.entries(templateMap)) {
    if (topic.includes(key)) return template;
  }
  return "Professional magazine cover design, clean composition with ample negative space for title, premium aesthetic, cinematic lighting, rich color palette, editorial photography quality, 8K detail";
}

nodeRepl.write(JSON.stringify({ sizes: Object.keys(sizeMap), templates: Object.keys(templateMap) }, null, 2));
