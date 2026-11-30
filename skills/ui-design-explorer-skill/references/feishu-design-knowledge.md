# UI 设计探索 Agent 知识库

首份来源是 Eian 的《100 个提升审美的设计网站大赏》，由 WaytoAGI 转载。已阅读可访问的正文、九个资源章节及结尾练习方法，并登记全部 100 个编号。下表的「探索用途」和「观察问题」是针对设计工作的整理，可直接用作检索线索。站点当前可用性、收费、许可及其内部案例属于后续核验范围，正文里的配图未逐张分析。

[飞书转载](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh) · [作者原帖（转载所列）](https://x.com/EianLu/status/2121219503988113557)

## Agent 如何使用这份知识

1. **从任务开始。** 了解设计目标、端型、主要用户操作和实现约束。优化已有项目时，先看实际页面和关键状态，再定位路由、组件、主题与样式入口。只有截图时，基于可见信息判断并记录缺失状态。
2. **按问题探索。** 用页面类型、任务和设计问题交叉检索下列资源。例如「移动端订阅」命中 #43 的页面样式、#44 的操作路径和 #49 的平台规范。需要核对当前规则时，查对应的官方原文。
3. **实际观察并对照。** 打开最相关的具体页面、录屏、案例或示例，截取可定位的观察点。比较不同方案怎样解决同一个问题，明确各自在什么条件下适用。入口、案例页面和规范可分别记录访问状态。
4. **沉淀可复用知识。** 以「链接及位置 → 观察到什么 → 为什么适合该场景 → 移用的条件 → 验证办法」新增案例笔记。把重复出现、适用条件清楚的做法提炼为方法。规则标注来自官方指南、作者经验或案例观察。
5. **结合项目出设计。** 交付推荐布局、内容优先级、视觉样式、响应式规则和关键交互状态。每个关键决定能对应项目里的实际问题或一次具体案例观察。涉及改代码时，按项目技术栈实现，在运行页面验证布局与受影响的操作。

### 学习与记录规则

- 来源正文中完整读到的条目标记为「原文已读」。实际探访网站后添加日期、访问范围和结果。看到具体作品，才记录该作品里的设计细节。登录、付费或链接失效时，记录缺口并继续处理能读的条目。
- 资源编号沿用原文。站点改名、出现替代入口或源文档修订时，给原记录添加别名、当前地址和核验日期。一个案例可关联多条资源或多个任务标签。
- 将项目观察、案例观察、官方规范和设计建议分别注明依据。记录颜色值、动画时长和间距等数据时，说明是实测、规范值还是项目建议。
- 原文练习可以用于每次探索。选一个站专注观察，先说清一个效果成立的原因，再拆解并复做一个细节，最后用明确术语把做法写成设计要求。例如把「动效更自然」具体化为「抽屉位移跟随拖拽，松手后向最近停靠点收敛，快速反向操作时可中断」。[原文结尾](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcnlyHo1d5RVF2MtYPxzYXMBb)

### 按常见任务进入

| 任务 | 优先资源 | 带回设计决策的证据 |
|---|---|---|
| SaaS 列表、筛选、复杂表单 | #45 Refero、#46 Nicelydone、#53 The Component Gallery、#51 Vercel | 主要操作的位置、已选条件的可见性、空状态和键盘操作。 |
| 移动端注册、订阅、引导 | #43 Mobbin、#44 Page Flows、#49 Apple HIG、#50 Material Design 3 | 任务步骤、返回路径、价格与计费说明的显示时机、出错后的恢复路径。 |
| 落地页、作品集、品牌官网 | #02 Awwwards、#60 Siteinspire、#61 Land-book、#62 Landingfolio、#63 awesome-design-md | 首屏承诺与主行动、后续区块顺序、品牌表达和手机端重排。 |
| 微交互与页面过渡 | #54 60fps、#69 Codrops、#79 Motion 示例、#83 Rauno Freiberg、#84 Emil Kowalski | 触发、反馈和结束状态，快速反向操作、减少动态效果设置与性能。 |
| 排版、主题和配色 | #85 Typewolf、#86 Fonts In Use、#90 Utopia、#92 Realtime Colors、#93 Radix Colors | 字体职责、大小层级、字宽和换行、语义色、亮暗主题及状态对比。 |
| 带影像或三维的首屏 | #17 Behance、#29 80 Level、#34 Poly Haven、#38 StillsLab、#72 Three.js | 镜头构图、光材分离、场景复杂度、静态替代画面和文字可读性。 |

## 一、大赛与奖项（12 项）

[飞书章节](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcnGiHzCey5G3LrdADLP6H8Ee)

| 编号 | 资源 | 探索用途 | 到站后要观察的问题 |
|---:|---|---|---|
| 1 | [Pwnisher 3D 渲染挑战赛](https://www.youtube.com/@pwnisher) | 同一镜头约束下找三维视觉方向 | 机位和动作相近时，灯光、剪影和环境细节怎样改变情绪？ |
| 2 | [Awwwards](https://www.awwwards.com/) | 为品牌官网或作品集找获奖参照 | 首屏创意、内容组织和导航各承担什么任务？ |
| 3 | [CSS Design Awards](https://www.cssdesignawards.com/) | 对照另一组网页奖项的界面与交互 | 获奖作品在视觉和可用性上各自有什么特点？ |
| 4 | [The FWA](https://thefwa.com/) | 找实验性交互和沉浸式体验 | WebGL、声音或鼠标交互服务了哪个叙事节点？ |
| 5 | [The Motion Awards](https://motionawards.com/) | 按应用场景选片头、广告和包装参考 | 哪些运动规律让不同镜头仍像同一个品牌？ |
| 6 | [Apple Design Awards](https://developer.apple.com/design/awards/) | 找原生应用和游戏的产品级案例 | 能从官方评语和实机行为中确认哪些体验细节？ |
| 7 | [D&AD](https://www.dandad.org/) | 研究品牌、广告与编辑设计 | 一个视觉概念怎样延续到字体、图形及不同媒介？ |
| 8 | [The One Show & ADC](https://www.oneclub.org/) | 对照广告创意与视觉执行 | 传播点子如何转成可以被识别的视觉元素？ |
| 9 | [Runway AI Film Festival](https://aif.runwayml.com/) | 探索 AI 影像的叙事与美术 | 哪些镜头用光、材质或剪辑建立了连贯性？ |
| 10 | [Tokyo TDC](https://tokyotypedirectorsclub.org/) | 找实验字体和编辑排版案例 | 字体作为图形时，信息层级和阅读入口如何安排？ |
| 11 | [Annecy 安纳西国际动画节](https://www.annecyfestival.com/) | 找动画美术、视觉叙事和商业短片参考 | 角色造型、色调和运动怎样配合故事节拍？ |
| 12 | [Ciclope Festival](https://www.ciclopefestival.com/) | 按摄影、调色、剪辑或视效单独找案例 | 要借鉴的是构图、镜头时长，还是调色和合成？ |

## 二、动态设计与视频（14 项）

[飞书章节](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcnfg8L4UBKO1v0kzWXMvoF4f)

| 编号 | 资源 | 探索用途 | 到站后要观察的问题 |
|---:|---|---|---|
| 13 | [Motionographer](https://motionographer.com/) | 找动态作品和创作者的制作说明 | 制作手记能解释成片里哪个视觉决定？ |
| 14 | [STASH](https://www.stashmedia.tv/) | 按技法比较商业动态作品 | 能否从幕后资料找到实现线索？原文标注付费。 |
| 15 | [Art of the Title](https://www.artofthetitle.com/) | 研究字幕、片头和分镜发展 | 草图、风格帧到成片，各阶段怎样调整信息揭示顺序？ |
| 16 | [Vimeo Staff Picks](https://vimeo.com/channels/staffpicks) | 探索短片的节奏、声音和视觉风格 | 片子开头怎样建立预期，中段如何推进？ |
| 17 | [Behance 动态设计专区](https://www.behance.net/galleries/motion) | 寻找情绪板、风格帧和动态分镜 | 哪些视觉规则从前期一直保留到成片？ |
| 18 | [Short of the Week](https://www.shortoftheweek.com/) | 找短片叙事及编辑解读 | 哪个镜头建立了人物动机或故事转折？ |
| 19 | [Directors Notes](https://directorsnotes.com/) | 从导演访谈了解制作约束 | 拍摄资源、预算或后期条件怎样影响视觉选择？ |
| 20 | [Sakugabooru](https://www.sakugabooru.com/) | 按动作类型研究逐帧动画 | 预备动作、加速和停顿如何让运动更清晰？ |
| 21 | [Promonews](https://www.promonews.tv/) | 找 MV 与广告的风格化视听参考 | 调色、剪辑或镜头运动怎样呼应音乐和叙事？ |
| 22 | [BUCK](https://buck.co/) | 研究品牌跨 2D、3D 和实拍的表达 | 哪些形状和颜色让不同媒介保持一致？ |
| 23 | [ManvsMachine](https://mvsm.com/) | 找三维产品视觉和材质表现 | 反射、边缘光和相机运动怎样突出产品质感？ |
| 24 | [Oddfellows](https://oddfellows.tv/) | 找插画风和二维角色动作 | 动作惯性与镜头衔接怎样引导视线？ |
| 25 | [Golden Wolf](https://www.goldenwolf.tv/) | 探索高强度动作和风格化剪辑 | 快节奏画面依靠哪些构图线索维持主体可辨？ |
| 26 | [Ordinary Folk](https://www.ordinaryfolk.co/) | 找几何图形的变形与缓动 | 同一组基础形状怎样在多个镜头间继承关系？ |

## 三、3D 与渲染（9 项）

[飞书章节](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcnIKzScTleYnVQuFLUwlTa4d)

| 编号 | 资源 | 探索用途 | 到站后要观察的问题 |
|---:|---|---|---|
| 27 | [ArtStation](https://www.artstation.com/) | 搜同题材概念设计、角色和场景 | 轮廓、色彩与细节密度怎样强化主题？ |
| 28 | [The Rookies](https://www.therookies.co/) | 找入行作品集和制作叙述参考 | 创作者如何展示从目标、过程到成品的证据？ |
| 29 | [80 Level](https://80.lv/) | 阅读面向制作的三维场景拆解 | 建模、材质和灯光各在哪一步决定最终效果？ |
| 30 | [Sketchfab](https://sketchfab.com/) | 从不同视角研究模型结构 | 若有查看模式，线框、法线和粗糙度各解释了什么？ |
| 31 | [befores & afters](https://beforesandafters.com/) | 看视效前后对照和合成过程 | 原拍摄素材提供了哪些构图和光源基础？ |
| 32 | [fxguide](https://www.fxguide.com/) | 探索渲染、模拟与虚拟制片 | 哪个技术限制直接影响视觉设计和成本？ |
| 33 | [Blender Studio](https://studio.blender.org/) | 参考官方短片和制作文件 | 逐项查看灯光、绑定或场景组织。原文标注部分制作资料需订阅。 |
| 34 | [Poly Haven](https://polyhaven.com/) | 用环境光贴图、材质或模型做快速原型 | 替换光源或材质时，主体可读性如何变化？使用资产前查对应许可。 |
| 35 | [Beeple Everydays](https://beeple-crap.com/everydays) | 为持续练习选择对照案例 | 同类主题跨时期的构图、打光和完成度有哪些变化？ |

## 四、电影画面与镜头参考（7 项）

[飞书章节](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcnYOs9TpZ5UNQEdTYacSO7af)

| 编号 | 资源 | 探索用途 | 到站后要观察的问题 |
|---:|---|---|---|
| 36 | [ShotDeck](https://shotdeck.com/) | 按场景、色调和光线找镜头 | 同一组筛选条件如何服务分镜？原文标注付费。 |
| 37 | [FILMGRAB](https://film-grab.com/) | 按整部电影研究连续关键帧 | 重复出现的景别、主色和构图如何建立视觉统一？ |
| 38 | [StillsLab](https://stillslab.com/) | 查画面特征或比较整部作品 | 同主题镜头在机位、景别与光质上如何变化？ |
| 39 | [Flim](https://flim.ai/) | 用画面描述搜索影视与广告参考 | 怎样把模糊概念写成主体、机位、光线和环境组合？ |
| 40 | [EyeCannndy](https://eyecannndy.com/) | 给运镜和转场找到术语及例子 | 匹配剪辑、甩镜头等手法靠什么建立连续性？ |
| 41 | [StudioBinder 镜头语言指南](https://www.studiobinder.com/blog/ultimate-guide-to-camera-shots/) | 系统查景别、角度与运动术语 | 对希望表达的空间或情绪，先选哪个镜头维度最有效？ |
| 42 | [American Cinematographer](https://theasc.com/) | 阅读摄影指导对选择的解释 | 镜头、用光和调色各自解决了什么叙事要求？ |

## 五、UI 设计（16 项）

[飞书章节](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcnblfMteN0EN8pYytG9mJJEf)

| 编号 | 资源 | 探索用途 | 到站后要观察的问题 |
|---:|---|---|---|
| 43 | [Mobbin](https://mobbin.com/) | 对照真实产品的同类界面和状态 | 空状态、订阅或设置页如何组织信息与主操作？原文标注部分内容付费。 |
| 44 | [Page Flows](https://pageflows.com/) | 看真实操作录屏，研究端到端路径 | 注册、购买和取消各在哪一步给反馈或允许返回？原文标注付费。 |
| 45 | [Refero](https://refero.design/) | 细查页面类型、面包屑和表格筛选等组件 | 同类组件在不同页面里如何表现展开、已选和重置？原文标注主图库付费。 |
| 46 | [Nicelydone](https://nicelydone.club/) | 找复杂后台、表单和看板参考 | 高密度信息如何分组，对齐和排序？原文标注付费。 |
| 47 | [SaaSFrame](https://www.saasframe.io/) | 跨营销页、注册和应用设置找 SaaS 参考 | 进入应用前后，产品如何延续视觉与操作习惯？原文标注付费。 |
| 48 | [Figma Community](https://www.figma.com/community) | 研究设计文件里的布局、变量和组件 | 同一组件怎样组织尺寸、变体和交互状态？复用前查模板许可。 |
| 49 | [Apple 人机界面指南（HIG）](https://developer.apple.com/design/human-interface-guidelines/) | 核对 Apple 平台的界面与交互习惯 | 原生导航、触控、警告或反馈的具体约束是什么？ |
| 50 | [Material Design 3](https://m3.material.io/) | 研究 Material 组件、语义色和主题 | 颜色、字号和状态角色怎样对应实际组件？ |
| 51 | [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines) | 审查 Web 表单、布局、交互和性能 | 当前页面能用哪些可执行检查覆盖键盘、动效和响应式？ |
| 52 | [Impeccable](https://impeccable.style/) | 排查生成式 UI 中的重复样式与层级问题 | 哪些装饰、排版或卡片结构削弱了任务重点？ |
| 53 | [The Component Gallery](https://component.gallery/) | 横向比较多个设计系统的同类组件 | 不同组件规范如何描述用途、状态及可访问性？ |
| 54 | [60fps](https://60fps.design/) | 找实机 UI 动效参考 | 卡片展开、列表变化或页面切换如何保持空间关系？ |
| 55 | [Spotted in Prod](https://www.spottedinprod.com/) | 看已上线 iOS 应用的微交互 | 触觉、视觉反馈和状态变化发生在什么时机？ |
| 56 | [Growth.Design](https://growth.design/) | 看注册、下单和引导路径的案例拆解 | 哪段文案、反馈或上下文降低了用户犹豫？ |
| 57 | [Laws of UX](https://lawsofux.com/) | 为操作难点查认知与交互原则 | 找到的原则如何对应当前页面中的一个可验证问题？ |
| 58 | [Game UI Database](https://www.gameuidatabase.com/) | 参考游戏中的高密度信息与多状态界面 | 装备、任务和结算界面如何区分主次与选择状态？ |

## 六、网页灵感（10 项）

[飞书章节](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcnMI2lYlWyp6rpKNh4yLrb5f)

| 编号 | 资源 | 探索用途 | 到站后要观察的问题 |
|---:|---|---|---|
| 59 | [Recent（原 Godly）](https://recent.design/) | 看网页滚动表现及相关品牌视觉 | 缩略录屏里，首屏和后续区块之间的节奏如何延续？原文记录了更名。 |
| 60 | [Siteinspire](https://www.siteinspire.com/) | 按行业、类型和风格找网页方向 | 同行业案例中，哪些结构共性可以保留，哪些风格可以变化？ |
| 61 | [Land-book](https://land-book.com/) | 找商业网页及定价页整体结构 | 关键卖点、证明信息与行动入口如何排序？ |
| 62 | [Landingfolio](https://www.landingfolio.com/) | 分区块找首屏、功能、评价或页脚 | 一个区块承担什么信息任务，在窄屏下如何重排？原文标注部分功能付费。 |
| 63 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 借助结构化设计描述探索品牌方向 | 哪些字体、颜色、间距或组件规则有据可查并适合项目？ |
| 64 | [One Page Love](https://onepagelove.com/) | 研究单页站的叙事和导航 | 没有多级页面时，怎样安排区块和行动入口？ |
| 65 | [Minimal Gallery](https://minimal.gallery/) | 找低装饰、强调排版的网页 | 字号关系、留白、分组和对齐怎样支撑页面层级？ |
| 66 | [Dark Mode Design](https://www.darkmodedesign.com/) | 看深色产品页和网页案例 | 正文、边框与背景如何区分层级并维持可读性？ |
| 67 | [Hoverstat.es](https://www.hoverstat.es/) | 探索实验性网站和艺术表达 | 哪个非常规交互有表达价值，哪些会增加操作成本？ |
| 68 | [Web Design Museum](https://www.webdesignmuseum.org/) | 找历史网页与怀旧视觉的原始参考 | 哪些导航、图形和字体细节能体现目标时期？ |

## 七、前端与交互（16 项）

[飞书章节](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcn46v7AlMKgLLWTQht62zhub)

| 编号 | 资源 | 探索用途 | 到站后要观察的问题 |
|---:|---|---|---|
| 69 | [Codrops](https://tympanus.net/codrops/) | 从演示与源码研究创意网页交互 | 能把效果拆成哪些交互、布局和渲染层？ |
| 70 | [CodePen Spark](https://codepen.io/spark) | 找小范围原型和可调实验 | 用一个变量能验证哪项视觉或交互假设？ |
| 71 | [GSAP 官方 Demo 库](https://demos.gsap.com/) | 找滚动、文字、悬停和时间线示例 | 触发和回退怎么处理？采用插件前查官方许可与版本。 |
| 72 | [Three.js 官方示例](https://threejs.org/examples/) | 核对 Web 3D 场景、材质和后期的实现 | 哪个示例能提供最小可行的实现，目标设备能否承载？ |
| 73 | [Shadertoy](https://www.shadertoy.com/) | 找实时着色器和程序化背景参考 | 视觉效果由哪些公式和输入构成，对帧率有什么影响？ |
| 74 | [The Book of Shaders](https://thebookofshaders.com/) | 学 Shader 基础并做可控实验 | 调整形状、噪声或速度时，能否独立控制各视觉变量？ |
| 75 | [Bruno Simon](https://bruno-simon.com/) | 研究把三维空间当导航的作品集 | 用户怎样发现操作、理解地图并找到项目？ |
| 76 | [Lusion](https://lusion.co/) | 找三维互动网页和转场案例 | 加载、滚动、场景切换与声音如何配合？ |
| 77 | [Active Theory](https://activetheory.net/) | 研究数字活动和互动品牌体验 | 沉浸感与信息导航如何在多个场景间协调？ |
| 78 | [Framer Gallery](https://www.framer.com/gallery/) | 找响应式网页和低代码交互动效成品 | 同一套布局在较窄断点如何调整组件顺序与密度？ |
| 79 | [Motion 官方示例](https://motion.dev/examples) | 找弹簧、布局变化和滚动动画示例 | 快速反向触发时如何中断和衔接？原文标注部分源码付费。 |
| 80 | [React Bits](https://reactbits.dev/) | 评估 React 视觉组件的实现成本 | 效果能否去掉多余依赖、支持降级并符合主题？ |
| 81 | [coss ui](https://coss.com/ui) | 查组件与模块的组合方式 | 现有项目能复用哪些状态和无障碍交互？引用代码前查许可。 |
| 82 | [Josh W. Comeau](https://www.joshwcomeau.com/) | 用交互讲解理解 CSS、SVG 与运动原理 | 调参时怎样解释曲线、布局或路径的行为变化？ |
| 83 | [Rauno Freiberg](https://rauno.me/) | 研究跟手反馈、防误触和交互细节 | 哪个细节会在鼠标、触摸和键盘输入中表现不同？ |
| 84 | [Emil Kowalski](https://emilkowal.ski/) | 查微动效、弹窗与抽屉的设计判断 | 动效怎样解释状态变化，是否适合频繁操作？ |

## 八、字体与配色（10 项）

[飞书章节](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcnr612flvHPpy8GoPtVx7h1b)

| 编号 | 资源 | 探索用途 | 到站后要观察的问题 |
|---:|---|---|---|
| 85 | [Typewolf](https://www.typewolf.com/) | 找真实网页字体搭配与候选字体 | 标题和正文各用什么字体，项目语言和字形覆盖是否匹配？ |
| 86 | [Fonts In Use](https://fontsinuse.com/) | 从实物和网页看字体的应用语境 | 同一字体在不同尺寸、密度和媒介里表现如何？ |
| 87 | [Google Fonts](https://fonts.google.com/) | 比较字体样张、字形覆盖和交付方式 | 中英文、数字、符号和权重能否覆盖业务内容？ |
| 88 | [Fontshare](https://www.fontshare.com/) | 试排适配品牌的英文字体 | 比较显示字体和正文字体的风格、可读性和许可。 |
| 89 | [Butterick's Practical Typography](https://practicaltypography.com/) | 为正文排版查行宽、行高及字间距 | 页面最常见的阅读长度和设备宽度需要怎样的尺度？ |
| 90 | [Utopia](https://utopia.fyi/) | 推导响应式字号和间距尺度 | 最窄和最宽视口中，标题换行与正文阅读是否都顺畅？ |
| 91 | [Coolors](https://coolors.co/) | 快速生成与比较候选配色 | 主色固定后，其余颜色能承担哪些信息角色？ |
| 92 | [Realtime Colors](https://www.realtimecolors.com/) | 在模拟页面里对照颜色角色 | 文字、背景、主按钮和强调状态在亮暗环境里是否易分辨？ |
| 93 | [Radix Colors](https://www.radix-ui.com/colors) | 研究色阶到界面职责的映射 | 背景、交互状态、边框和文本分别需要怎样的区别？ |
| 94 | [tweakcn](https://tweakcn.com/) | 可视化探索 shadcn 主题变体 | 修改颜色、圆角和阴影后，哪些组件状态需要一起复查？ |

## 九、日常收集灵感（6 项）

[飞书章节](https://waytoagi.feishu.cn/wiki/XGWswzvtZiax9JkVnxjcvNHfnxh#doxcn86Gh8VI1udpsgyZrT4FXih)

| 编号 | 资源 | 探索用途 | 到站后要观察的问题 |
|---:|---|---|---|
| 95 | [Pinterest](https://www.pinterest.com/) | 沿相似图像探索视觉方向 | 参考图有哪些共同形式特征，能否回溯创作者或作品？ |
| 96 | [Are.na](https://www.are.na/) | 为同一主题汇集图、文本和研究材料 | 哪些材料之间存在可描述的设计关系？ |
| 97 | [Cosmos](https://www.cosmos.so/) | 浏览和整理视觉主题收藏 | 哪些画面可支持项目的某一条具体方向？ |
| 98 | [Savee](https://savee.com/) | 浏览平面、摄影、包装和字体方向 | 同一方向的网格、材料或构图有哪些可迁移特征？ |
| 99 | [It's Nice That](https://www.itsnicethat.com/) | 通过创意报道了解作品背景 | 印刷、媒介或制作条件怎样影响成品？ |
| 100 | [Brand New](https://www.underconsideration.com/brandnew/) | 对照品牌升级前后与多触点延展 | 变化在字标、图形还是落地系统？原文标注完整点评有付费内容。 |

## 案例笔记的记录示例

以「后台订单列表难扫读」为例，可以从 #46 找高密度后台案例、从 #53 查表格及选择状态，再用 #51 核对应当检查的 Web 交互。对于每个参考，记下所看页面与位置、筛选结果反馈、已选项能否分别移除、清空后焦点落在哪里。设计时结合项目的订单量和批量任务决定布局。验收时打开目标页面，依次选择两个条件、移除一个、清空条件，检查结果和焦点是否符合预期。这是记录与验收的格式示例，实际结论下一次探索后补入。
