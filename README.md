# dsh-discovery


> [!WARNING]
> **本项目已废弃（2026-12-28）**
>
> 不再接收收录、更新 PR 或 Issue，也不再发布新的索引。社区精选内容已迁移至 SkillPie 平台及其数据库，由「社区精选」插件 `dsh-featured` 维护和展示。
> 旧接口 `https://skillpie.cn/api/plugins/index.json` 仅保留历史快照，随时可能下线，请勿在新项目或新版本中继续引用。

SkillPie 维护的 DSH 插件精选源数据仓库。

本仓库保存插件的**收录信息**：名称、标题、描述、作者、图标、主页、仓库地址、分类、标签和关键词。标题与描述支持按语言组织；版本号、下载量、Star 数不在仓库中维护，由维护者的本地 `deploy.sh` 在发布时从 npm 与 GitHub 自动补齐，并生成最终的 DSH 插件市场索引（`format: 1`）发布到：

```text
https://skillpie.cn/api/plugins/index.json
```

> 仓库根目录的 [`index.json`](index.json) 是收录源数据，经过本地发布流程补全数据后才是可被 DSH 消费的最终索引。

## 参与维护

`index.json` 支持通过 Pull Request 更新。提交 PR 时只需要提供/修改收录信息，不需要填写版本号、下载量、Star 数：

1. Fork 本仓库并创建分支；
2. 修改根目录 `index.json`；
3. 运行 `node scripts/validate-index.mjs` 校验；
4. 提交 PR，等待 CI 校验和人工审核。

详细规则见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 索引字段

- 顶层：`format`、`title`、`description`、`metadata`（`categories`、`labels`）、`plugins`。
- 每个插件：`name`、`title`、`description`、`author`、`icon`（可选）、`homepage`（可选）、`metadata`、`repository`。
- `title`、`description` 以及分类/标签的 `title` 支持本地化：可以写普通字符串，也可以写带语言键的对象，例如 `{ "en": "Featured", "zh": "社区精选" }`。对象必须包含 `en`，每个值都必须是非空字符串。
- `metadata.category` 引用顶层 `metadata.categories` 中的分类 ID。
- `metadata.keywords` 是字符串数组。
- `metadata.labels` 引用顶层 `metadata.labels` 中声明的标签 ID，不能重复；每个标签在顶层用 `title` 声明显示名称。
- `repository.url` 是 GitHub 仓库地址；`repository.directory` 可选，是相对于仓库根目录的 POSIX 路径，只在包位于 monorepo 子目录时填写。
- 不要提交 `versions`、`metadata.sortKeys` 或任何下载量/Star 快照数据，它们由本地发布流程根据最新 npm/GitHub 数据生成。发布流程还会从 npm 最新版本补齐缺失的 `homepage`、`repository.directory` 和 `versions[].engines.dsh`。
- 发布后的 `metadata.sortKeys` 使用 `npm_weekly_downloads`（npm 近一周下载量）与 `github_stars`（GitHub Stars）；每个插件保留一条最新 npm 版本记录。

## 本地校验

```bash
node scripts/validate-index.mjs
# 或
npm test
```

## 许可

项目采用 [MIT License](LICENSE) 授权。
