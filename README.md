# dsh-plugin-index

SkillPie 维护的 DSH 插件精选索引源。仓库根目录的 [`index.json`](index.json) 采用 DSH 官方自定义插件市场索引格式（`format: 1`），可以直接作为插件市场的索引源读取。

当前收录 1000 个插件：保留原有 13 个 SkillPie/合作插件，并精选收录 dsh-m 与 dshmarket 目录中的热门插件（数据快照 2026-12-24）。新收录条目的排序依据为下载量与 Stars 综合分，dsh-m 的人工精选条目优先放在前面。

## 使用方式

把官方 DSH 插件市场的自定义索引源指向本仓库原始文件：

```text
https://raw.githubusercontent.com/skillpie/dsh-plugin-index/main/index.json
```

也可以由 SkillPie 服务端读取仓库中的 `index.json`，再通过自己的 CDN 地址提供。

## 参与维护

`index.json` 支持通过 Pull Request 更新：

1. Fork 本仓库并创建分支；
2. 修改根目录 `index.json`；
3. 运行 `node scripts/validate-index.mjs` 校验；
4. 提交 PR，等待 CI 校验和人工审核。

详细规则见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 索引字段

- 顶层：`format`、`title`、`description`、`metadata`（分类、标签、排序键）、`plugins`。
- 每个插件：`name`、`title`、`description`、`author`、`icon`、`metadata`、`versions`、`repository`。
- `metadata.category` 引用顶层 `metadata.categories` 中的分类 ID。
- `metadata.sortKeys` 中的 downloads/stars 是快照数据；如果服务端直接读取本仓库，需要另行定时刷新，或由服务端补齐实时数据。

## 本地校验

```bash
node scripts/validate-index.mjs
# 或
npm test
```
