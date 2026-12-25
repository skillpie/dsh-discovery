# dsh-discovery

SkillPie 维护的 DSH 插件精选源数据仓库。

本仓库只保存插件的**关键信息**：名称、标题、描述、作者、图标、仓库地址、分类和关键词。版本号、下载量、Star 数不在仓库中维护，由维护者的本地 `deploy.sh` 在发布时自动补齐 npm 版本/下载量与 GitHub Stars，按排序规则生成最终的 DSH 插件市场索引（`format: 1`）并发布到：

```text
https://skillpie.cn/api/plugins/index.json
```

> 仓库根目录的 [`index.json`](index.json) 是收录源数据，经过本地发布流程补全数据后才是可被 DSH 消费的最终索引。

当前收录 10000 个插件：包含原有 13 个 SkillPie/合作插件、dsh-m 与 dshmarket 目录中的插件，以及 npm 关键词搜索补充的插件（不收录插件市场类竞品）。

## 参与维护

`index.json` 支持通过 Pull Request 更新。提交 PR 时只需要提供/修改关键信息，不需要填写版本号、下载量、Star 数：

1. Fork 本仓库并创建分支；
2. 修改根目录 `index.json`；
3. 运行 `node scripts/validate-index.mjs` 校验；
4. 提交 PR，等待 CI 校验和人工审核。

详细规则见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 索引字段

- 顶层：`format`、`title`、`description`、`metadata`（分类、标签）、`plugins`。
- 每个插件：`name`、`title`、`description`、`author`、`icon`（可选）、`metadata`、`repository`。
- `metadata.category` 引用顶层 `metadata.categories` 中的分类 ID。
- `metadata.keywords` 是字符串数组。
- 不要提交 `versions`、`metadata.sortKeys` 或任何下载量/Star 快照数据，它们由本地发布流程根据最新 npm/GitHub 数据生成。

## 本地校验

```bash
node scripts/validate-index.mjs
# 或
npm test
```

## 许可

项目采用 [MIT License](LICENSE) 授权。
