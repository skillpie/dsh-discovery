# 贡献指南

欢迎提交 PR 增加或更新 DSH 插件。本仓库只维护插件的关键信息，版本号、下载量、Star 数由发布流程自动补全。

## 新增插件

1. 在仓库根目录的 `index.json` 的 `plugins` 数组末尾添加一个插件对象。
2. 尽量复用 `metadata.categories` 中已有分类；只有确实需要时才新增分类，并在 PR 描述里说明。
3. `name` 必须是 npm 包名或唯一插件标识，不能与其他条目重复。
4. 填写 `title`、`description`、`author`、`repository.url`、`metadata.category`、`metadata.keywords`；有图标时填写可公开访问的 http(s) 图片地址。
5. 不要添加 `versions`、`metadata.sortKeys`（下载量、Stars）等由发布流程生成的字段。

## 更新插件

- 修改对应插件的关键信息字段，不要删除无关条目。
- 例如更新 `title`、`description`、`icon`、`repository.url`、分类或关键词。
- 版本号、下载量、Star 数不在这里更新，发布脚本每天会从 npm / GitHub 拉取最新数据。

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
