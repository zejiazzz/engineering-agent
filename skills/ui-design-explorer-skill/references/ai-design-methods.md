# 用 AI 做设计的方法

Matt Dailey 在《How I Design with AI.》里总结了在 Ref 做产品时的七种做法。WaytoAGI 的飞书转载包含七节正文与配图，涉及拥挤的侧栏、对话框简化、Figma 变体、组件展示、预览部署和案例截图板。以下是基于转载内容整理的做法，结合 UI 设计探索 Agent 的任务范围使用。[飞书转载](https://waytoagi.feishu.cn/wiki/D3jewnaqRiFOzVkuAFRcCDwVnGg) · [转载所列作者原帖](https://x.com/reactiverobot/status/2092638003789439075)

| 文章内容 | Agent 如何使用 |
|---|---|
| [从整体和约束入手](https://waytoagi.feishu.cn/wiki/D3jewnaqRiFOzVkuAFRcCDwVnGg#doxcnut4G9fcfG160y4xjIt3lrg)。作者用空间紧张的侧栏说明局部修补会让信息优先级互相冲突。 | 先走主要用户路径，写清必须支持的动作、状态和信息。新反馈改变这些约束时重看整体。多条相关的小问题可合并为一次结构调整，明确的缺陷可以直接修。 |
| [删除多余元素](https://waytoagi.feishu.cn/wiki/D3jewnaqRiFOzVkuAFRcCDwVnGg#doxcnKVx9SLF9Xiw4DxC7Ms9XHd)。图中对话框通过减少额外说明，让下一步容易辨认。 | 对文案、边框、图标和容器逐项判断用途。合并重复提示，检查简化后仍能读懂关键状态、风险、主操作和返回路径。 |
| [在设计工具中比较](https://waytoagi.feishu.cn/wiki/D3jewnaqRiFOzVkuAFRcCDwVnGg#doxcnBvEkYYkWUppzYcbS4Hk7Ng)。配图展示了 Figma 里的侧栏变体；作者建议先探索 3–4 个变体。 | 为结构性任务用设计稿或独立 HTML 原型并排试几种组织方式。用相同任务和数据比较，避免第一版实现的便利性替设计做决定。 |
| [复用组件并分离视图与逻辑](https://waytoagi.feishu.cn/wiki/D3jewnaqRiFOzVkuAFRcCDwVnGg#doxcn0zy2LrG7wBAfPspv0Tu95b)。Ref 的组件展示图用按钮和状态标签呈现变体。 | 先找已有组件和主题变量。新增组件有多种状态时，在现成组件预览或临时预览验证交互，再接到真实业务逻辑。复用判断以项目的实际使用场景为准。 |
| [用真实数据做预览验收](https://waytoagi.feishu.cn/wiki/D3jewnaqRiFOzVkuAFRcCDwVnGg#doxcnEh1Ksigr20IETMtJnsxSIh)。作者展示了带构建信息与链接的 PR 预览，用它做人眼检查。 | 在本地运行页、项目已有预览或任务授权的预览中，用真实样本检查长文本、数据密度和关键状态。夹具补齐缺失状态并注明。项目采用独立前后端交付时，按现有流程分别验证。 |
| [收集解决同类问题的例子](https://waytoagi.feishu.cn/wiki/D3jewnaqRiFOzVkuAFRcCDwVnGg#doxcnjZPRTjUu3A0lQ3lCXIkvgc)。文章用带标注的落地页截图板示范收集方式。 | 标注借鉴对象的页面、状态和具体手法，例如筛选器收起后如何保留已选条件。用截图或其他可回看的证据支持决定，结合当前产品重新组织。 |
| [试验、回顾并积累审美判断](https://waytoagi.feishu.cn/wiki/D3jewnaqRiFOzVkuAFRcCDwVnGg#doxcn5lRvtf8Gi2BzVPW1Dp0cnc)。作者把品味与对体验的反思和团队反复打磨联系起来。 | 对比后记下哪种手法改善了什么、何时适用、哪些方案因任务约束被放弃。公共案例发现可复用，具体项目反馈和已确认的偏好留在适当的项目记录里。 |

## 在实际任务中怎么做

- **明确的小改。** 修改某处日期标签、对齐或键盘焦点时，用同一数据对照现状和修改后，检查受影响的状态和窄屏。调整标题之前可先核对它是否改变用户对状态的理解。
- **结构性设计。** 例如重新组织有多种状态的计划页，先确定范围切换、当前计划、历史时点分别要帮助用户做什么。可比较状态在前、任务分区、左右并列等真实不同的结构。每个方案检查相同的项目数据、状态和屏宽。记下选择理由，确定方向后再修改正式页面。
- **落地与复盘。** 用正常入口检查关键操作及代表性状态。记录预览暴露的问题、最终修改和仍待验证的部分。把有公共来源和适用条件的发现按[案例记录格式](learning.md)存回知识库，已有案例直接复用。

方案数量和工具取决于改动范围、用户已有的设计决定和可用环境。本地预览能完成大部分比较和验收。对外部署与访问真实后台沿用项目现有权限和任务范围。
