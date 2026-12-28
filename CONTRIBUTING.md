# 贡献指南


> **本项目已废弃（2026-12-28）**：不再受理新增或更新插件的 PR / Issue。社区精选内容请通过 SkillPie 平台维护，展示端使用 `dsh-featured` 插件。以下文档仅作为历史记录保留。

欢迎提交 PR 增加或更新 DSH 插件。本仓库只维护插件的收录信息，版本号、下载量、Star 数及 npm 中的主页、子目录与 DSH 兼容范围由发布流程自动补全。

## 新增插件

1. 在仓库根目录的 `index.json` 的 `plugins` 数组末尾添加一个插件对象。
2. 尽量复用 `metadata.categories` 中已有分类；只有确实需要时才新增分类，并在 PR 描述里说明。
3. `name` 必须是 npm 包名或唯一插件标识，不能与其他条目重复。
4. 填写 `title`、`description`、`author`、`repository.url`、`metadata.category`、`metadata.keywords`；有图标时填写可公开访问的 http(s) 图片地址。
5. `title` 和 `description` 可以写普通字符串，也可以写本地化对象，例如 `{ "en": "Terminal Bar", "zh": "终端栏" }`；对象必须包含 `en`，每个语言的值都必须非空。`title` 的本地化格式、`metadata.labels` 的声明与引用写法可参考现有 `index.json`。
6. 有公开主页时填写 `homepage`；插件位于 monorepo 子目录时填写 `repository.directory`（安全、相对仓库根目录的 POSIX 路径）。缺少时发布流程会尝试从 npm 最新版本补齐。
7. 不要添加 `versions`、`metadata.sortKeys`（下载量、Stars）等由发布流程生成的字段。

## 更新插件

- 修改对应插件的关键信息字段，不要删除无关条目。
- 例如更新 `title`、`description`、`icon`、`homepage`、`repository`、分类、标签或关键词。
- `metadata.labels` 只能引用顶层 `metadata.labels` 中已有的标签 ID；确实需要新标签时，在顶层声明其本地化 `title` 并在 PR 中说明。
- 版本号、下载量、Star 数、`versions[].engines.dsh` 不在这里更新，发布脚本每天会从 npm / GitHub 拉取最新数据。

## 校验

提交 PR 前请在仓库根目录运行：

```bash
node scripts/validate-index.mjs
```

CI 会运行同一份校验脚本。也可以运行 `npm test`。

## 收录要求

- 插件必须真实可安装，并遵守其依赖的开源许可证。
- 不要提交恶意代码、硬编码密钥、token 或无法公开访问的地址。
- 描述和截图应准确，不夸大功能或冒充其他项目。
- 不收录插件市场/插件商店/插件索引类竞品插件。
- 维护者有权拒绝、下架或修改不符合要求的条目。
